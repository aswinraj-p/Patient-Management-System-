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
exports.DoctorsModule = exports.DoctorsController = exports.DoctorsService = exports.UpdateDoctorDto = exports.CreateDoctorDto = void 0;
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
const code_generator_1 = require("../common/utils/code-generator");
class CreateDoctorDto {
}
exports.CreateDoctorDto = CreateDoctorDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], CreateDoctorDto.prototype, "name", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], CreateDoctorDto.prototype, "departmentId", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], CreateDoctorDto.prototype, "specialization", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], CreateDoctorDto.prototype, "qualification", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], CreateDoctorDto.prototype, "experience", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], CreateDoctorDto.prototype, "phone", void 0);
__decorate([
    (0, class_validator_1.IsEmail)(),
    __metadata("design:type", String)
], CreateDoctorDto.prototype, "email", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], CreateDoctorDto.prototype, "consultationFee", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateDoctorDto.prototype, "availableDays", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateDoctorDto.prototype, "availableTime", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateDoctorDto.prototype, "status", void 0);
class UpdateDoctorDto {
}
exports.UpdateDoctorDto = UpdateDoctorDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], UpdateDoctorDto.prototype, "name", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateDoctorDto.prototype, "departmentId", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], UpdateDoctorDto.prototype, "specialization", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], UpdateDoctorDto.prototype, "qualification", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], UpdateDoctorDto.prototype, "experience", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], UpdateDoctorDto.prototype, "phone", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEmail)(),
    __metadata("design:type", String)
], UpdateDoctorDto.prototype, "email", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], UpdateDoctorDto.prototype, "consultationFee", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], UpdateDoctorDto.prototype, "availableDays", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], UpdateDoctorDto.prototype, "availableTime", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], UpdateDoctorDto.prototype, "status", void 0);
let DoctorsService = class DoctorsService {
    constructor(doctorRepo, aptRepo, auditLogs) {
        this.doctorRepo = doctorRepo;
        this.aptRepo = aptRepo;
        this.auditLogs = auditLogs;
    }
    async findAll(search, departmentId, status) {
        const qb = this.doctorRepo
            .createQueryBuilder('doc')
            .leftJoinAndSelect('doc.department', 'dept')
            .orderBy('doc.id', 'DESC');
        if (search?.trim()) {
            qb.andWhere('(doc.name ILIKE :q OR doc.doctorCode ILIKE :q OR doc.specialization ILIKE :q OR doc.email ILIKE :q)', { q: `%${search.trim()}%` });
        }
        if (departmentId && !Number.isNaN(Number(departmentId))) {
            qb.andWhere('doc.departmentId = :deptId', { deptId: Number(departmentId) });
        }
        if (status?.trim()) {
            qb.andWhere('doc.status = :status', { status: status.trim() });
        }
        return qb.getMany();
    }
    async findOne(id) {
        const doc = await this.doctorRepo.findOne({ where: { id } });
        if (!doc)
            throw new common_1.NotFoundException('Doctor not found');
        const appointments = await this.aptRepo.find({
            where: { doctorId: id },
            order: { appointmentDate: 'DESC', id: 'DESC' },
            take: 30,
        });
        const uniquePatientsMap = new Map();
        appointments.forEach((a) => {
            if (a.patient)
                uniquePatientsMap.set(a.patient.id, a.patient);
        });
        return {
            ...doc,
            appointments,
            assignedPatients: Array.from(uniquePatientsMap.values()),
        };
    }
    async create(dto, actorId) {
        const dup = await this.doctorRepo
            .createQueryBuilder('d')
            .where('LOWER(d.email) = LOWER(:email)', { email: dto.email.trim() })
            .getOne();
        if (dup)
            throw new common_1.ConflictException('A doctor with this email already exists');
        const saved = await this.doctorRepo.save(this.doctorRepo.create({
            doctorCode: (0, code_generator_1.generateCode)('DOC'),
            name: dto.name.trim(),
            departmentId: dto.departmentId || null,
            specialization: dto.specialization.trim(),
            qualification: dto.qualification.trim(),
            experience: dto.experience ?? 1,
            phone: dto.phone.trim(),
            email: dto.email.trim().toLowerCase(),
            consultationFee: dto.consultationFee ?? 500,
            availableDays: dto.availableDays || 'Mon - Sat',
            availableTime: dto.availableTime || '09:00 AM - 05:00 PM',
            status: dto.status || 'Active',
        }));
        await this.auditLogs.log(actorId, 'DOCTOR_CREATED', 'Doctors', saved.id, `Added doctor ${saved.name}`);
        return this.doctorRepo.findOne({ where: { id: saved.id } });
    }
    async update(id, dto, actorId) {
        const doc = await this.doctorRepo.findOne({ where: { id } });
        if (!doc)
            throw new common_1.NotFoundException('Doctor not found');
        Object.assign(doc, {
            ...dto,
            name: dto.name !== undefined ? dto.name.trim() : doc.name,
            email: dto.email !== undefined ? dto.email.trim().toLowerCase() : doc.email,
        });
        await this.doctorRepo.save(doc);
        await this.auditLogs.log(actorId, 'DOCTOR_UPDATED', 'Doctors', id, `Updated doctor ${doc.name}`);
        return this.doctorRepo.findOne({ where: { id } });
    }
    async remove(id, actorId) {
        const aptCount = await this.aptRepo.count({ where: { doctorId: id } });
        if (aptCount > 0) {
            throw new common_1.ConflictException('Cannot delete doctor with existing appointment history');
        }
        const res = await this.doctorRepo.delete(id);
        if (!res.affected)
            throw new common_1.NotFoundException('Doctor not found');
        await this.auditLogs.log(actorId, 'DOCTOR_DELETED', 'Doctors', id, `Deleted doctor #${id}`);
        return { message: 'Doctor deleted successfully' };
    }
};
exports.DoctorsService = DoctorsService;
exports.DoctorsService = DoctorsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(entities_1.Doctor)),
    __param(1, (0, typeorm_1.InjectRepository)(entities_1.Appointment)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        audit_logs_module_1.AuditLogsService])
], DoctorsService);
let DoctorsController = class DoctorsController {
    constructor(service) {
        this.service = service;
    }
    findAll(search, departmentId, status) {
        return this.service.findAll(search, departmentId, status);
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
exports.DoctorsController = DoctorsController;
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)('search')),
    __param(1, (0, common_1.Query)('departmentId')),
    __param(2, (0, common_1.Query)('status')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String]),
    __metadata("design:returntype", void 0)
], DoctorsController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], DoctorsController.prototype, "findOne", null);
__decorate([
    (0, roles_decorator_1.Roles)('SUPER_ADMIN', 'ADMIN'),
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [CreateDoctorDto, Object]),
    __metadata("design:returntype", void 0)
], DoctorsController.prototype, "create", null);
__decorate([
    (0, roles_decorator_1.Roles)('SUPER_ADMIN', 'ADMIN'),
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, UpdateDoctorDto, Object]),
    __metadata("design:returntype", void 0)
], DoctorsController.prototype, "update", null);
__decorate([
    (0, roles_decorator_1.Roles)('SUPER_ADMIN', 'ADMIN'),
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object]),
    __metadata("design:returntype", void 0)
], DoctorsController.prototype, "remove", null);
exports.DoctorsController = DoctorsController = __decorate([
    (0, swagger_1.ApiTags)('Doctors'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, common_1.Controller)('doctors'),
    __metadata("design:paramtypes", [DoctorsService])
], DoctorsController);
let DoctorsModule = class DoctorsModule {
};
exports.DoctorsModule = DoctorsModule;
exports.DoctorsModule = DoctorsModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([entities_1.Doctor, entities_1.Appointment])],
        providers: [DoctorsService],
        controllers: [DoctorsController],
        exports: [DoctorsService],
    })
], DoctorsModule);
//# sourceMappingURL=doctors.module.js.map