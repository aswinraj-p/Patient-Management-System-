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
exports.DocumentsModule = exports.DocumentsController = exports.DocumentsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const platform_express_1 = require("@nestjs/platform-express");
const swagger_1 = require("@nestjs/swagger");
const multer_1 = require("multer");
const path = require("path");
const fs = require("fs");
const entities_1 = require("../database/entities");
const jwt_auth_guard_1 = require("../common/guards/jwt-auth.guard");
const roles_guard_1 = require("../common/guards/roles.guard");
const roles_decorator_1 = require("../common/decorators/roles.decorator");
const current_user_decorator_1 = require("../common/decorators/current-user.decorator");
const audit_logs_module_1 = require("../audit-logs/audit-logs.module");
const UPLOAD_DIR = path.join(process.cwd(), 'uploads');
fs.mkdirSync(UPLOAD_DIR, { recursive: true });
const ALLOWED_MIMES = [
    'application/pdf',
    'image/jpeg',
    'image/jpg',
    'image/png',
];
let DocumentsService = class DocumentsService {
    constructor(repo, patientRepo, auditLogs) {
        this.repo = repo;
        this.patientRepo = patientRepo;
        this.auditLogs = auditLogs;
    }
    async findByPatient(patientId) {
        return this.repo.find({ where: { patientId }, order: { id: 'DESC' } });
    }
    async upload(patientId, file, category, actorId) {
        if (!file)
            throw new common_1.BadRequestException('No file uploaded');
        const patient = await this.patientRepo.findOne({ where: { id: patientId } });
        if (!patient)
            throw new common_1.NotFoundException('Patient not found');
        const saved = await this.repo.save(this.repo.create({
            patientId,
            fileName: file.filename,
            originalName: file.originalname,
            filePath: file.path,
            fileType: file.mimetype,
            fileSize: file.size,
            category: category || 'Medical Report',
            uploadedBy: actorId,
        }));
        await this.auditLogs.log(actorId, 'DOCUMENT_UPLOADED', 'Documents', saved.id, `Uploaded ${file.originalname} for patient #${patientId}`);
        return saved;
    }
    async findOne(id) {
        const doc = await this.repo.findOne({ where: { id } });
        if (!doc)
            throw new common_1.NotFoundException('Document not found');
        return doc;
    }
    async remove(id, actorId) {
        const doc = await this.findOne(id);
        if (fs.existsSync(doc.filePath)) {
            fs.unlinkSync(doc.filePath);
        }
        await this.repo.delete(id);
        await this.auditLogs.log(actorId, 'DOCUMENT_DELETED', 'Documents', id, `Deleted ${doc.originalName}`);
        return { message: 'Document deleted successfully' };
    }
};
exports.DocumentsService = DocumentsService;
exports.DocumentsService = DocumentsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(entities_1.PatientDocument)),
    __param(1, (0, typeorm_1.InjectRepository)(entities_1.Patient)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        audit_logs_module_1.AuditLogsService])
], DocumentsService);
let DocumentsController = class DocumentsController {
    constructor(service) {
        this.service = service;
    }
    findByPatient(patientId) {
        return this.service.findByPatient(patientId);
    }
    upload(patientId, file, category, user) {
        return this.service.upload(patientId, file, category, user.id);
    }
    async download(id, res) {
        const doc = await this.service.findOne(id);
        if (!fs.existsSync(doc.filePath)) {
            throw new common_1.NotFoundException('File no longer exists on server');
        }
        return res.download(doc.filePath, doc.originalName);
    }
    remove(id, user) {
        return this.service.remove(id, user.id);
    }
};
exports.DocumentsController = DocumentsController;
__decorate([
    (0, common_1.Get)('patient/:patientId'),
    __param(0, (0, common_1.Param)('patientId', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], DocumentsController.prototype, "findByPatient", null);
__decorate([
    (0, roles_decorator_1.Roles)('SUPER_ADMIN', 'ADMIN', 'STAFF'),
    (0, common_1.Post)('patient/:patientId'),
    (0, swagger_1.ApiConsumes)('multipart/form-data'),
    (0, common_1.UseInterceptors)((0, platform_express_1.FileInterceptor)('file', {
        storage: (0, multer_1.diskStorage)({
            destination: UPLOAD_DIR,
            filename: (_req, file, cb) => {
                const unique = `${Date.now()}-${Math.round(Math.random() * 1e6)}`;
                cb(null, `${unique}${path.extname(file.originalname)}`);
            },
        }),
        limits: { fileSize: 5 * 1024 * 1024 },
        fileFilter: (_req, file, cb) => {
            if (!ALLOWED_MIMES.includes(file.mimetype)) {
                return cb(new common_1.BadRequestException('Only PDF, JPG, JPEG, and PNG files are allowed'), false);
            }
            cb(null, true);
        },
    })),
    __param(0, (0, common_1.Param)('patientId', common_1.ParseIntPipe)),
    __param(1, (0, common_1.UploadedFile)()),
    __param(2, (0, common_1.Body)('category')),
    __param(3, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object, String, Object]),
    __metadata("design:returntype", void 0)
], DocumentsController.prototype, "upload", null);
__decorate([
    (0, common_1.Get)(':id/download'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object]),
    __metadata("design:returntype", Promise)
], DocumentsController.prototype, "download", null);
__decorate([
    (0, roles_decorator_1.Roles)('SUPER_ADMIN', 'ADMIN'),
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object]),
    __metadata("design:returntype", void 0)
], DocumentsController.prototype, "remove", null);
exports.DocumentsController = DocumentsController = __decorate([
    (0, swagger_1.ApiTags)('Documents'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('SUPER_ADMIN', 'ADMIN', 'STAFF'),
    (0, common_1.Controller)('documents'),
    __metadata("design:paramtypes", [DocumentsService])
], DocumentsController);
let DocumentsModule = class DocumentsModule {
};
exports.DocumentsModule = DocumentsModule;
exports.DocumentsModule = DocumentsModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([entities_1.PatientDocument, entities_1.Patient])],
        providers: [DocumentsService],
        controllers: [DocumentsController],
    })
], DocumentsModule);
//# sourceMappingURL=documents.module.js.map