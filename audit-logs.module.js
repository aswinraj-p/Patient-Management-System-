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
exports.AuditLogsModule = exports.AuditLogsController = exports.AuditLogsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const swagger_1 = require("@nestjs/swagger");
const entities_1 = require("../database/entities");
const jwt_auth_guard_1 = require("../common/guards/jwt-auth.guard");
const roles_guard_1 = require("../common/guards/roles.guard");
const roles_decorator_1 = require("../common/decorators/roles.decorator");
let AuditLogsService = class AuditLogsService {
    constructor(repo) {
        this.repo = repo;
    }
    async log(userId, action, module, recordId, details) {
        try {
            const entry = this.repo.create({
                userId: userId || null,
                action,
                module,
                recordId: recordId !== undefined && recordId !== null ? String(recordId) : null,
                details: details || null,
            });
            await this.repo.save(entry);
        }
        catch {
        }
    }
    async findAll(module, limit = 100) {
        const qb = this.repo
            .createQueryBuilder('a')
            .leftJoinAndSelect('a.user', 'u')
            .orderBy('a.id', 'DESC')
            .take(Math.min(Number(limit) || 100, 300));
        if (module)
            qb.andWhere('a.module = :module', { module });
        const rows = await qb.getMany();
        return rows.map((r) => ({
            id: r.id,
            userId: r.userId,
            userName: r.user?.fullName || 'System',
            userRole: r.user?.role || null,
            action: r.action,
            module: r.module,
            recordId: r.recordId,
            details: r.details,
            createdAt: r.createdAt,
        }));
    }
};
exports.AuditLogsService = AuditLogsService;
exports.AuditLogsService = AuditLogsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(entities_1.AuditLog)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], AuditLogsService);
let AuditLogsController = class AuditLogsController {
    constructor(service) {
        this.service = service;
    }
    findAll(module, limit) {
        return this.service.findAll(module, limit);
    }
};
exports.AuditLogsController = AuditLogsController;
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)('module')),
    __param(1, (0, common_1.Query)('limit')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Number]),
    __metadata("design:returntype", void 0)
], AuditLogsController.prototype, "findAll", null);
exports.AuditLogsController = AuditLogsController = __decorate([
    (0, swagger_1.ApiTags)('Audit Logs'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('SUPER_ADMIN', 'ADMIN'),
    (0, common_1.Controller)('audit-logs'),
    __metadata("design:paramtypes", [AuditLogsService])
], AuditLogsController);
let AuditLogsModule = class AuditLogsModule {
};
exports.AuditLogsModule = AuditLogsModule;
exports.AuditLogsModule = AuditLogsModule = __decorate([
    (0, common_1.Global)(),
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([entities_1.AuditLog])],
        providers: [AuditLogsService],
        controllers: [AuditLogsController],
        exports: [AuditLogsService],
    })
], AuditLogsModule);
//# sourceMappingURL=audit-logs.module.js.map