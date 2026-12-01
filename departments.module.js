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
exports.DepartmentsModule = exports.DepartmentsController = exports.DepartmentsService = exports.UpdateDepartmentDto = exports.CreateDepartmentDto = void 0;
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
class CreateDepartmentDto {
}
exports.CreateDepartmentDto = CreateDepartmentDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], CreateDepartmentDto.prototype, "name", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateDepartmentDto.prototype, "description", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateDepartmentDto.prototype, "status", void 0);
class UpdateDepartmentDto {
}
exports.UpdateDepartmentDto = UpdateDepartmentDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], UpdateDepartmentDto.prototype, "name", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], UpdateDepartmentDto.prototype, "description", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], UpdateDepartmentDto.prototype, "status", void 0);
let DepartmentsService = class DepartmentsService {
    constructor(deptRepo, doctorRepo, auditLogs) {
        this.deptRepo = deptRepo;
        this.doctorRepo = doctorRepo;
        this.auditLogs = auditLogs;
    }
    async findAll(search, status) {
        const qb = this.deptRepo
            .createQueryBuilder('d')
            .leftJoinAndSelect('d.doctors', 'doc')
            .orderBy('d.name', 'ASC');
        if (search?.trim()) {
            qb.andWhere('(d.name ILIKE :q OR COALESCE(d.description, \'\') ILIKE :q)', {
                q: `%${search.trim()}%`,
            });
        }
        if (status?.trim()) {
            qb.andWhere('d.status = :status', { status: status.trim() });
        }
        const list = await qb.getMany();
        return list.map((d) => ({
            id: d.id,
            name: d.name,
            description: d.description,
            status: d.status,
            doctorCount: d.doctors?.filter((doc) => doc.status === 'Active').length || 0,
            doctors: (d.doctors || []).map((doc) => ({
                id: doc.id,
                doctorCode: doc.doctorCode,
                name: doc.name,
                specialization: doc.specialization,
                status: doc.status,
            })),
            createdAt: d.createdAt,
        }));
    }
    async findOne(id) {
        const d = await this.deptRepo.findOne({
            where: { id },
            relations: ['doctors'],
        });
        if (!d)
            throw new common_1.NotFoundException('Department not found');
        return {
            ...d,
            doctorCount: d.doctors?.filter((doc) => doc.status === 'Active').length || 0,
        };
    }
    async create(dto, actorId) {
        const dup = await this.deptRepo
            .createQueryBuilder('d')
            .where('LOWER(d.name) = LOWER(:name)', { name: dto.name.trim() })
            .getOne();
        if (dup)
            throw new common_1.ConflictException('Department with this name already exists');
        const saved = await this.deptRepo.save(this.deptRepo.create({
            name: dto.name.trim(),
            description: dto.description || '',
            status: dto.status || 'Active',
        }));
        await this.auditLogs.log(actorId, 'DEPARTMENT_CREATED', 'Departments', saved.id, `Created department ${saved.name}`);
        return this.findOne(saved.id);
    }
    async update(id, dto, actorId) {
        const dept = await this.deptRepo.findOne({ where: { id } });
        if (!dept)
            throw new common_1.NotFoundException('Department not found');
        Object.assign(dept, {
            name: dto.name !== undefined ? dto.name.trim() : dept.name,
            description: dto.description !== undefined ? dto.description : dept.description,
            status: dto.status !== undefined ? dto.status : dept.status,
        });
        await this.deptRepo.save(dept);
        await this.auditLogs.log(actorId, 'DEPARTMENT_UPDATED', 'Departments', id, `Updated department ${dept.name}`);
        return this.findOne(id);
    }
    async assignDoctor(departmentId, doctorId, actorId) {
        const dept = await this.deptRepo.findOne({ where: { id: departmentId } });
        if (!dept)
            throw new common_1.NotFoundException('Department not found');
        const doc = await this.doctorRepo.findOne({ where: { id: doctorId } });
        if (!doc)
            throw new common_1.NotFoundException('Doctor not found');
        await this.doctorRepo.update(doctorId, { departmentId });
        await this.auditLogs.log(actorId, 'DOCTOR_ASSIGNED_TO_DEPT', 'Departments', departmentId, `Assigned ${doc.name} to ${dept.name}`);
        return this.findOne(departmentId);
    }
    async remove(id, actorId) {
        const activeDoctors = await this.doctorRepo.count({
            where: { departmentId: id, status: 'Active' },
        });
        if (activeDoctors > 0) {
            throw new common_1.ConflictException(`Cannot delete department while ${activeDoctors} active doctor(s) are assigned to it`);
        }
        const anyDoctors = await this.doctorRepo.count({ where: { departmentId: id } });
        if (anyDoctors > 0) {
            throw new common_1.ConflictException('Cannot delete department with assigned doctors. Reassign them first.');
        }
        const res = await this.deptRepo.delete(id);
        if (!res.affected)
            throw new common_1.NotFoundException('Department not found');
        await this.auditLogs.log(actorId, 'DEPARTMENT_DELETED', 'Departments', id, `Deleted department #${id}`);
        return { message: 'Department deleted successfully' };
    }
};
exports.DepartmentsService = DepartmentsService;
exports.DepartmentsService = DepartmentsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(entities_1.Department)),
    __param(1, (0, typeorm_1.InjectRepository)(entities_1.Doctor)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        audit_logs_module_1.AuditLogsService])
], DepartmentsService);
let DepartmentsController = class DepartmentsController {
    constructor(service) {
        this.service = service;
    }
    findAll(search, status) {
        return this.service.findAll(search, status);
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
    assignDoctor(id, doctorId, user) {
        return this.service.assignDoctor(id, doctorId, user.id);
    }
    remove(id, user) {
        return this.service.remove(id, user.id);
    }
};
exports.DepartmentsController = DepartmentsController;
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)('search')),
    __param(1, (0, common_1.Query)('status')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", void 0)
], DepartmentsController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], DepartmentsController.prototype, "findOne", null);
__decorate([
    (0, roles_decorator_1.Roles)('SUPER_ADMIN', 'ADMIN'),
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [CreateDepartmentDto, Object]),
    __metadata("design:returntype", void 0)
], DepartmentsController.prototype, "create", null);
__decorate([
    (0, roles_decorator_1.Roles)('SUPER_ADMIN', 'ADMIN'),
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, UpdateDepartmentDto, Object]),
    __metadata("design:returntype", void 0)
], DepartmentsController.prototype, "update", null);
__decorate([
    (0, roles_decorator_1.Roles)('SUPER_ADMIN', 'ADMIN'),
    (0, common_1.Post)(':id/assign-doctor/:doctorId'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Param)('doctorId', common_1.ParseIntPipe)),
    __param(2, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Number, Object]),
    __metadata("design:returntype", void 0)
], DepartmentsController.prototype, "assignDoctor", null);
__decorate([
    (0, roles_decorator_1.Roles)('SUPER_ADMIN', 'ADMIN'),
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object]),
    __metadata("design:returntype", void 0)
], DepartmentsController.prototype, "remove", null);
exports.DepartmentsController = DepartmentsController = __decorate([
    (0, swagger_1.ApiTags)('Departments'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, common_1.Controller)('departments'),
    __metadata("design:paramtypes", [DepartmentsService])
], DepartmentsController);
let DepartmentsModule = class DepartmentsModule {
};
exports.DepartmentsModule = DepartmentsModule;
exports.DepartmentsModule = DepartmentsModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([entities_1.Department, entities_1.Doctor])],
        providers: [DepartmentsService],
        controllers: [DepartmentsController],
        exports: [DepartmentsService],
    })
], DepartmentsModule);
//# sourceMappingURL=departments.module.js.map