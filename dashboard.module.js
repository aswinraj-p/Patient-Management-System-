"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DashboardModule = exports.DashboardController = exports.DashboardService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const swagger_1 = require("@nestjs/swagger");
const entities_1 = require("../database/entities");
const jwt_auth_guard_1 = require("../common/guards/jwt-auth.guard");
const roles_guard_1 = require("../common/guards/roles.guard");
const roles_decorator_1 = require("../common/decorators/roles.decorator");
const current_user_decorator_1 = require("../common/decorators/current-user.decorator");
let DashboardService = class DashboardService {
    constructor(patientRepo, doctorRepo, aptRepo, billRepo, paymentRepo, rxRepo) {
        this.patientRepo = patientRepo;
        this.doctorRepo = doctorRepo;
        this.aptRepo = aptRepo;
        this.billRepo = billRepo;
        this.paymentRepo = paymentRepo;
        this.rxRepo = rxRepo;
    }
    async getUserPortal(email) {
        const patient = await this.patientRepo
            .createQueryBuilder('p')
            .where('LOWER(p.email) = LOWER(:email)', { email })
            .getOne();
        if (!patient) {
            return { patient: null, appointments: [], bills: [], prescriptions: [] };
        }
        const [appointments, bills, prescriptions] = await Promise.all([
            this.aptRepo.find({ where: { patientId: patient.id }, order: { appointmentDate: 'DESC', id: 'DESC' } }),
            this.billRepo.find({
                where: { patientId: patient.id },
                relations: ['patient', 'items', 'payments'],
                order: { billDate: 'DESC', id: 'DESC' },
            }),
            this.rxRepo.find({ where: { patientId: patient.id }, order: { prescriptionDate: 'DESC', id: 'DESC' } }),
        ]);
        return { patient, appointments, bills, prescriptions };
    }
    async getSummary() {
        const todayStr = new Date().toISOString().slice(0, 10);
        const [totalPatients, totalDoctors, todayAppointmentsCount, pendingAppointmentsCount, completedAppointmentsCount, totalBills, bills, recentPatients, todayAppointmentsList, recentTransactions, aptStatuses, genderDist, monthlyRegs, monthlyRevenue,] = await Promise.all([
            this.patientRepo.count(),
            this.doctorRepo.count({ where: { status: 'Active' } }),
            this.aptRepo.count({ where: { appointmentDate: todayStr } }),
            this.aptRepo
                .createQueryBuilder('a')
                .where("a.status IN ('Scheduled', 'Confirmed', 'Checked In')")
                .getCount(),
            this.aptRepo.count({ where: { status: 'Completed' } }),
            this.billRepo.count(),
            this.billRepo.find(),
            this.patientRepo.find({ order: { id: 'DESC' }, take: 5 }),
            this.aptRepo.find({
                where: { appointmentDate: todayStr },
                order: { id: 'DESC' },
                take: 6,
            }),
            this.paymentRepo.find({
                relations: ['bill', 'bill.patient'],
                order: { id: 'DESC' },
                take: 5,
            }),
            this.aptRepo
                .createQueryBuilder('a')
                .select('a.status', 'name')
                .addSelect('COUNT(*)::int', 'value')
                .groupBy('a.status')
                .getRawMany(),
            this.patientRepo
                .createQueryBuilder('p')
                .select('p.gender', 'name')
                .addSelect('COUNT(*)::int', 'value')
                .groupBy('p.gender')
                .getRawMany(),
            this.patientRepo
                .createQueryBuilder('p')
                .select("TO_CHAR(DATE_TRUNC('month', p.created_at), 'Mon')", 'month')
                .addSelect('COUNT(*)::int', 'patients')
                .groupBy("DATE_TRUNC('month', p.created_at)")
                .orderBy("DATE_TRUNC('month', p.created_at)", 'ASC')
                .limit(6)
                .getRawMany(),
            this.billRepo
                .createQueryBuilder('b')
                .select("TO_CHAR(DATE_TRUNC('month', b.bill_date), 'Mon')", 'month')
                .addSelect('COALESCE(SUM(b.paid_amount), 0)::numeric', 'revenue')
                .groupBy("DATE_TRUNC('month', b.bill_date)")
                .orderBy("DATE_TRUNC('month', b.bill_date)", 'ASC')
                .limit(6)
                .getRawMany(),
        ]);
        const totalRevenue = bills.reduce((sum, b) => sum + Number(b.paidAmount || 0), 0);
        const pendingPayments = bills.reduce((sum, b) => sum + (b.paymentStatus === 'Cancelled' ? 0 : Number(b.balanceAmount || 0)), 0);
        return {
            kpis: {
                totalPatients,
                totalDoctors,
                todayAppointments: todayAppointmentsCount,
                pendingAppointments: pendingAppointmentsCount,
                completedAppointments: completedAppointmentsCount,
                totalBills,
                totalRevenue: Number(totalRevenue.toFixed(2)),
                pendingPayments: Number(pendingPayments.toFixed(2)),
            },
            patientRegistrationTrend: monthlyRegs.map((r) => ({
                month: r.month,
                patients: Number(r.patients || 0),
            })),
            monthlyRevenue: monthlyRevenue.map((r) => ({
                month: r.month,
                revenue: Number(r.revenue || 0),
            })),
            appointmentStatusDistribution: aptStatuses,
            genderDistribution: genderDist,
            paidVsPending: [
                { name: 'Paid', value: Number(totalRevenue.toFixed(2)) },
                { name: 'Pending', value: Number(pendingPayments.toFixed(2)) },
            ],
            recentPatients,
            todayAppointmentsList,
            recentTransactions,
        };
    }
    async globalSearch(q) {
        const term = `%${(q || '').trim()}%`;
        if (!q?.trim())
            return { patients: [], doctors: [], appointments: [], bills: [] };
        const [patients, doctors, appointments, bills] = await Promise.all([
            this.patientRepo
                .createQueryBuilder('p')
                .where('p.name ILIKE :term OR p.patientCode ILIKE :term OR p.phone ILIKE :term', { term })
                .take(5)
                .getMany(),
            this.doctorRepo
                .createQueryBuilder('d')
                .where('d.name ILIKE :term OR d.doctorCode ILIKE :term OR d.specialization ILIKE :term', { term })
                .take(5)
                .getMany(),
            this.aptRepo
                .createQueryBuilder('a')
                .leftJoinAndSelect('a.patient', 'p')
                .leftJoinAndSelect('a.doctor', 'doc')
                .where('a.appointmentCode ILIKE :term OR p.name ILIKE :term OR doc.name ILIKE :term', { term })
                .take(5)
                .getMany(),
            this.billRepo
                .createQueryBuilder('b')
                .leftJoinAndSelect('b.patient', 'p')
                .where('b.billNumber ILIKE :term OR p.name ILIKE :term', { term })
                .take(5)
                .getMany(),
        ]);
        return { patients, doctors, appointments, bills };
    }
};
exports.DashboardService = DashboardService;
exports.DashboardService = DashboardService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(entities_1.Patient)),
    __param(1, (0, typeorm_1.InjectRepository)(entities_1.Doctor)),
    __param(2, (0, typeorm_1.InjectRepository)(entities_1.Appointment)),
    __param(3, (0, typeorm_1.InjectRepository)(entities_1.Bill)),
    __param(4, (0, typeorm_1.InjectRepository)(entities_1.Payment)),
    __param(5, (0, typeorm_1.InjectRepository)(entities_1.Prescription)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository])
], DashboardService);
let DashboardController = class DashboardController {
    constructor(service) {
        this.service = service;
    }
    getSummary() {
        return this.service.getSummary();
    }
    search(q) {
        return this.service.globalSearch(q);
    }
    getMyPortal(user) {
        return this.service.getUserPortal(user.email);
    }
};
exports.DashboardController = DashboardController;
__decorate([
    (0, roles_decorator_1.Roles)('SUPER_ADMIN', 'ADMIN', 'STAFF'),
    (0, common_1.Get)('summary'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], DashboardController.prototype, "getSummary", null);
__decorate([
    (0, roles_decorator_1.Roles)('SUPER_ADMIN', 'ADMIN', 'STAFF'),
    (0, common_1.Get)('search'),
    __param(0, (0, common_1.Query)('q')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], DashboardController.prototype, "search", null);
__decorate([
    (0, common_1.Get)('my-portal'),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], DashboardController.prototype, "getMyPortal", null);
exports.DashboardController = DashboardController = __decorate([
    (0, swagger_1.ApiTags)('Dashboard'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, common_1.Controller)('dashboard'),
    __metadata("design:paramtypes", [DashboardService])
], DashboardController);
let DashboardModule = class DashboardModule {
};
exports.DashboardModule = DashboardModule;
exports.DashboardModule = DashboardModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([entities_1.Patient, entities_1.Doctor, entities_1.Appointment, entities_1.Bill, entities_1.Payment, entities_1.Prescription])],
        providers: [DashboardService],
        controllers: [DashboardController],
    })
], DashboardModule);
//# sourceMappingURL=dashboard.module.js.map