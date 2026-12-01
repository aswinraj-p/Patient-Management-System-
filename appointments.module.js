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
exports.AppointmentsModule = exports.AppointmentsController = exports.AppointmentsService = exports.UpdateAppointmentDto = exports.CreateAppointmentDto = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
const entities_1 = require("../database/entities");
const jwt_auth_guard_1 = require("../common/guards/jwt-auth.guard");
const roles_guard_1 = require("../common/guards/roles.guard");
const roles_decorator_1 = require("../common/decorators/roles.decorator");
const current_user_decorator_1 = require("../common/decorators/current-user.decorator");
const audit_logs_module_1 = require("../audit-logs/audit-logs.module");
const notifications_module_1 = require("../notifications/notifications.module");
const code_generator_1 = require("../common/utils/code-generator");
const ACTIVE_APT_STATUSES = [
    'Scheduled',
    'Confirmed',
    'Checked In',
    'In Consultation',
];
class CreateAppointmentDto {
}
exports.CreateAppointmentDto = CreateAppointmentDto;
__decorate([
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], CreateAppointmentDto.prototype, "patientId", void 0);
__decorate([
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], CreateAppointmentDto.prototype, "doctorId", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], CreateAppointmentDto.prototype, "departmentId", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], CreateAppointmentDto.prototype, "appointmentDate", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], CreateAppointmentDto.prototype, "appointmentTime", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateAppointmentDto.prototype, "appointmentType", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], CreateAppointmentDto.prototype, "reason", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateAppointmentDto.prototype, "notes", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateAppointmentDto.prototype, "status", void 0);
class UpdateAppointmentDto {
}
exports.UpdateAppointmentDto = UpdateAppointmentDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateAppointmentDto.prototype, "patientId", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateAppointmentDto.prototype, "doctorId", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateAppointmentDto.prototype, "departmentId", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], UpdateAppointmentDto.prototype, "appointmentDate", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], UpdateAppointmentDto.prototype, "appointmentTime", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], UpdateAppointmentDto.prototype, "appointmentType", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], UpdateAppointmentDto.prototype, "reason", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], UpdateAppointmentDto.prototype, "notes", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], UpdateAppointmentDto.prototype, "status", void 0);
let AppointmentsService = class AppointmentsService {
    constructor(aptRepo, doctorRepo, patientRepo, auditLogs, notifications) {
        this.aptRepo = aptRepo;
        this.doctorRepo = doctorRepo;
        this.patientRepo = patientRepo;
        this.auditLogs = auditLogs;
        this.notifications = notifications;
    }
    validateFutureDate(dateStr) {
        const todayStr = new Date().toISOString().slice(0, 10);
        if (dateStr < todayStr) {
            throw new common_1.BadRequestException('Appointment date cannot be in the past');
        }
    }
    async checkOverlap(doctorId, appointmentDate, appointmentTime, excludeId) {
        const qb = this.aptRepo
            .createQueryBuilder('a')
            .where('a.doctorId = :doctorId', { doctorId })
            .andWhere('a.appointmentDate = :appointmentDate', { appointmentDate })
            .andWhere('a.appointmentTime = :appointmentTime', { appointmentTime })
            .andWhere('a.status IN (:...statuses)', { statuses: ACTIVE_APT_STATUSES });
        if (excludeId)
            qb.andWhere('a.id != :excludeId', { excludeId });
        const conflict = await qb.getOne();
        if (conflict) {
            throw new common_1.ConflictException(`Doctor already has an appointment (${conflict.appointmentCode}) at ${appointmentDate} ${appointmentTime}`);
        }
    }
    async findAll(query) {
        const qb = this.aptRepo
            .createQueryBuilder('a')
            .leftJoinAndSelect('a.patient', 'p')
            .leftJoinAndSelect('a.doctor', 'doc')
            .leftJoinAndSelect('a.department', 'dept')
            .orderBy('a.appointmentDate', 'DESC')
            .addOrderBy('a.id', 'DESC');
        if (query.search?.trim()) {
            qb.andWhere('(p.name ILIKE :q OR a.appointmentCode ILIKE :q OR doc.name ILIKE :q)', { q: `%${query.search.trim()}%` });
        }
        if (query.doctorId && !Number.isNaN(Number(query.doctorId))) {
            qb.andWhere('a.doctorId = :doctorId', { doctorId: Number(query.doctorId) });
        }
        if (query.departmentId && !Number.isNaN(Number(query.departmentId))) {
            qb.andWhere('a.departmentId = :departmentId', { departmentId: Number(query.departmentId) });
        }
        if (query.patientId && !Number.isNaN(Number(query.patientId))) {
            qb.andWhere('a.patientId = :patientId', { patientId: Number(query.patientId) });
        }
        if (query.date?.trim()) {
            qb.andWhere('a.appointmentDate = :date', { date: query.date.trim() });
        }
        if (query.status?.trim()) {
            qb.andWhere('a.status = :status', { status: query.status.trim() });
        }
        return qb.getMany();
    }
    async findOne(id) {
        const apt = await this.aptRepo.findOne({ where: { id } });
        if (!apt)
            throw new common_1.NotFoundException('Appointment not found');
        return apt;
    }
    async create(dto, actorId) {
        this.validateFutureDate(dto.appointmentDate);
        const patient = await this.patientRepo.findOne({ where: { id: dto.patientId } });
        if (!patient)
            throw new common_1.NotFoundException('Patient not found');
        const doctor = await this.doctorRepo.findOne({ where: { id: dto.doctorId } });
        if (!doctor)
            throw new common_1.NotFoundException('Doctor not found');
        if (doctor.status !== 'Active') {
            throw new common_1.BadRequestException('Selected doctor is currently inactive');
        }
        await this.checkOverlap(dto.doctorId, dto.appointmentDate, dto.appointmentTime);
        const saved = await this.aptRepo.save(this.aptRepo.create({
            appointmentCode: (0, code_generator_1.generateCode)('APT'),
            patientId: dto.patientId,
            doctorId: dto.doctorId,
            departmentId: dto.departmentId || doctor.departmentId || null,
            appointmentDate: dto.appointmentDate,
            appointmentTime: dto.appointmentTime,
            appointmentType: dto.appointmentType || 'Consultation',
            reason: dto.reason,
            notes: dto.notes || null,
            status: dto.status || 'Scheduled',
        }));
        await this.auditLogs.log(actorId, 'APPOINTMENT_CREATED', 'Appointments', saved.id, `Booked ${saved.appointmentCode} for ${patient.name} with ${doctor.name}`);
        await this.notifications.notify('Appointment Created', `${patient.name} scheduled with ${doctor.name} on ${dto.appointmentDate} at ${dto.appointmentTime}.`, 'appointment');
        return this.findOne(saved.id);
    }
    async update(id, dto, actorId) {
        const apt = await this.findOne(id);
        const nextDate = dto.appointmentDate || apt.appointmentDate;
        const nextTime = dto.appointmentTime || apt.appointmentTime;
        const nextDoctor = dto.doctorId || apt.doctorId;
        const nextStatus = dto.status || apt.status;
        if (dto.appointmentDate && dto.appointmentDate !== apt.appointmentDate) {
            this.validateFutureDate(dto.appointmentDate);
        }
        if (ACTIVE_APT_STATUSES.includes(nextStatus) &&
            (dto.doctorId || dto.appointmentDate || dto.appointmentTime)) {
            await this.checkOverlap(nextDoctor, nextDate, nextTime, id);
        }
        Object.assign(apt, {
            ...dto,
            appointmentDate: nextDate,
            appointmentTime: nextTime,
            doctorId: nextDoctor,
            status: nextStatus,
        });
        await this.aptRepo.save(apt);
        await this.auditLogs.log(actorId, dto.status === 'Cancelled' ? 'APPOINTMENT_CANCELLED' : 'APPOINTMENT_UPDATED', 'Appointments', id, `Appointment ${apt.appointmentCode} status=${apt.status}`);
        if (dto.status && dto.status !== 'Scheduled') {
            await this.notifications.notify(`Appointment ${dto.status}`, `Appointment ${apt.appointmentCode} is now ${dto.status}.`, 'appointment');
        }
        return this.findOne(id);
    }
    async remove(id, actorId) {
        const res = await this.aptRepo.delete(id);
        if (!res.affected)
            throw new common_1.NotFoundException('Appointment not found');
        await this.auditLogs.log(actorId, 'APPOINTMENT_DELETED', 'Appointments', id, `Deleted appointment #${id}`);
        return { message: 'Appointment deleted successfully' };
    }
};
exports.AppointmentsService = AppointmentsService;
exports.AppointmentsService = AppointmentsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(entities_1.Appointment)),
    __param(1, (0, typeorm_1.InjectRepository)(entities_1.Doctor)),
    __param(2, (0, typeorm_1.InjectRepository)(entities_1.Patient)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        audit_logs_module_1.AuditLogsService,
        notifications_module_1.NotificationsService])
], AppointmentsService);
let AppointmentsController = class AppointmentsController {
    constructor(service) {
        this.service = service;
    }
    findAll(search, doctorId, departmentId, patientId, date, status) {
        return this.service.findAll({ search, doctorId, departmentId, patientId, date, status });
    }
    findOne(id) {
        return this.service.findOne(id);
    }
    create(dto, user) {
        return this.service.create(dto, user.id);
    }
    update(id, dto, user) {
        return this.service.update(id, dto, user.id);
    }
    remove(id, user) {
        return this.service.remove(id, user.id);
    }
};
exports.AppointmentsController = AppointmentsController;
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)('search')),
    __param(1, (0, common_1.Query)('doctorId')),
    __param(2, (0, common_1.Query)('departmentId')),
    __param(3, (0, common_1.Query)('patientId')),
    __param(4, (0, common_1.Query)('date')),
    __param(5, (0, common_1.Query)('status')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String, String, String, String]),
    __metadata("design:returntype", void 0)
], AppointmentsController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], AppointmentsController.prototype, "findOne", null);
__decorate([
    (0, roles_decorator_1.Roles)('SUPER_ADMIN', 'ADMIN', 'STAFF'),
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [CreateAppointmentDto, Object]),
    __metadata("design:returntype", void 0)
], AppointmentsController.prototype, "create", null);
__decorate([
    (0, roles_decorator_1.Roles)('SUPER_ADMIN', 'ADMIN', 'STAFF'),
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, UpdateAppointmentDto, Object]),
    __metadata("design:returntype", void 0)
], AppointmentsController.prototype, "update", null);
__decorate([
    (0, roles_decorator_1.Roles)('SUPER_ADMIN', 'ADMIN'),
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object]),
    __metadata("design:returntype", void 0)
], AppointmentsController.prototype, "remove", null);
exports.AppointmentsController = AppointmentsController = __decorate([
    (0, swagger_1.ApiTags)('Appointments'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('SUPER_ADMIN', 'ADMIN', 'STAFF'),
    (0, common_1.Controller)('appointments'),
    __metadata("design:paramtypes", [AppointmentsService])
], AppointmentsController);
let AppointmentsModule = class AppointmentsModule {
};
exports.AppointmentsModule = AppointmentsModule;
exports.AppointmentsModule = AppointmentsModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([entities_1.Appointment, entities_1.Doctor, entities_1.Patient])],
        providers: [AppointmentsService],
        controllers: [AppointmentsController],
        exports: [AppointmentsService],
    })
], AppointmentsModule);
//# sourceMappingURL=appointments.module.js.map