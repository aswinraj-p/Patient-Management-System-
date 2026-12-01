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
exports.BillingModule = exports.BillingController = exports.BillingService = exports.UpdateBillDto = exports.CreateBillDto = exports.BillItemDto = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const swagger_1 = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const entities_1 = require("../database/entities");
const jwt_auth_guard_1 = require("../common/guards/jwt-auth.guard");
const roles_guard_1 = require("../common/guards/roles.guard");
const roles_decorator_1 = require("../common/decorators/roles.decorator");
const current_user_decorator_1 = require("../common/decorators/current-user.decorator");
const audit_logs_module_1 = require("../audit-logs/audit-logs.module");
const notifications_module_1 = require("../notifications/notifications.module");
const code_generator_1 = require("../common/utils/code-generator");
class BillItemDto {
}
exports.BillItemDto = BillItemDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], BillItemDto.prototype, "description", void 0);
__decorate([
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    __metadata("design:type", Number)
], BillItemDto.prototype, "quantity", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], BillItemDto.prototype, "unitPrice", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], BillItemDto.prototype, "taxPercentage", void 0);
class CreateBillDto {
}
exports.CreateBillDto = CreateBillDto;
__decorate([
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], CreateBillDto.prototype, "patientId", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], CreateBillDto.prototype, "appointmentId", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], CreateBillDto.prototype, "doctorId", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], CreateBillDto.prototype, "departmentId", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], CreateBillDto.prototype, "billDate", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], CreateBillDto.prototype, "discount", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateBillDto.prototype, "notes", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateBillDto.prototype, "paymentStatus", void 0);
__decorate([
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => BillItemDto),
    __metadata("design:type", Array)
], CreateBillDto.prototype, "items", void 0);
class UpdateBillDto {
}
exports.UpdateBillDto = UpdateBillDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateBillDto.prototype, "patientId", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateBillDto.prototype, "appointmentId", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateBillDto.prototype, "doctorId", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateBillDto.prototype, "departmentId", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], UpdateBillDto.prototype, "billDate", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], UpdateBillDto.prototype, "discount", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], UpdateBillDto.prototype, "notes", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], UpdateBillDto.prototype, "paymentStatus", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => BillItemDto),
    __metadata("design:type", Array)
], UpdateBillDto.prototype, "items", void 0);
function computeTotals(items, discount = 0, paidAmount = 0) {
    if (!items || items.length === 0) {
        throw new common_1.BadRequestException('Bill must include at least one line item');
    }
    let subtotal = 0;
    let taxAmount = 0;
    const normalizedItems = items.map((item) => {
        const qty = Number(item.quantity || 1);
        const price = Number(item.unitPrice || 0);
        const taxPct = Number(item.taxPercentage || 0);
        const lineBase = qty * price;
        const lineTax = (lineBase * taxPct) / 100;
        const itemTotal = Number((lineBase + lineTax).toFixed(2));
        subtotal += lineBase;
        taxAmount += lineTax;
        return {
            description: item.description.trim(),
            quantity: qty,
            unitPrice: price,
            taxPercentage: taxPct,
            itemTotal,
        };
    });
    subtotal = Number(subtotal.toFixed(2));
    taxAmount = Number(taxAmount.toFixed(2));
    const safeDiscount = Math.min(Number(discount || 0), subtotal + taxAmount);
    const totalAmount = Number(Math.max(0, subtotal - safeDiscount + taxAmount).toFixed(2));
    const safePaid = Math.min(Number(paidAmount || 0), totalAmount);
    const balanceAmount = Number(Math.max(0, totalAmount - safePaid).toFixed(2));
    return {
        normalizedItems,
        subtotal,
        discount: Number(safeDiscount.toFixed(2)),
        taxAmount,
        totalAmount,
        paidAmount: Number(safePaid.toFixed(2)),
        balanceAmount,
    };
}
let BillingService = class BillingService {
    constructor(billRepo, itemRepo, patientRepo, paymentRepo, settingRepo, auditLogs, notifications) {
        this.billRepo = billRepo;
        this.itemRepo = itemRepo;
        this.patientRepo = patientRepo;
        this.paymentRepo = paymentRepo;
        this.settingRepo = settingRepo;
        this.auditLogs = auditLogs;
        this.notifications = notifications;
    }
    async findAll(query) {
        const qb = this.billRepo
            .createQueryBuilder('b')
            .leftJoinAndSelect('b.patient', 'p')
            .leftJoinAndSelect('b.doctor', 'doc')
            .leftJoinAndSelect('b.department', 'dept')
            .leftJoinAndSelect('b.items', 'items')
            .orderBy('b.billDate', 'DESC')
            .addOrderBy('b.id', 'DESC');
        if (query.search?.trim()) {
            qb.andWhere('(b.billNumber ILIKE :q OR p.name ILIKE :q OR p.patientCode ILIKE :q)', {
                q: `%${query.search.trim()}%`,
            });
        }
        if (query.status?.trim()) {
            qb.andWhere('b.paymentStatus = :status', { status: query.status.trim() });
        }
        if (query.date?.trim()) {
            qb.andWhere('b.billDate = :date', { date: query.date.trim() });
        }
        if (query.patientId && !Number.isNaN(Number(query.patientId))) {
            qb.andWhere('b.patientId = :patientId', { patientId: Number(query.patientId) });
        }
        return qb.getMany();
    }
    async findOne(id) {
        const bill = await this.billRepo.findOne({
            where: { id },
            relations: ['payments', 'items', 'patient', 'doctor', 'department'],
        });
        if (!bill)
            throw new common_1.NotFoundException('Bill not found');
        return bill;
    }
    async create(dto, actorId) {
        const patient = await this.patientRepo.findOne({ where: { id: dto.patientId } });
        if (!patient)
            throw new common_1.NotFoundException('Patient not found');
        const settings = await this.settingRepo.findOne({ where: {}, order: { id: 'ASC' } });
        const prefix = settings?.invoicePrefix || 'BILL';
        const calc = computeTotals(dto.items, dto.discount || 0, 0);
        const status = dto.paymentStatus === 'Cancelled' ? 'Cancelled' : 'Pending';
        const saved = await this.billRepo.save(this.billRepo.create({
            billNumber: (0, code_generator_1.generateCode)(prefix),
            patientId: dto.patientId,
            appointmentId: dto.appointmentId || null,
            doctorId: dto.doctorId || null,
            departmentId: dto.departmentId || null,
            billDate: dto.billDate,
            subtotal: calc.subtotal,
            discount: calc.discount,
            taxAmount: calc.taxAmount,
            totalAmount: calc.totalAmount,
            paidAmount: 0,
            balanceAmount: status === 'Cancelled' ? 0 : calc.totalAmount,
            paymentStatus: status,
            notes: dto.notes || null,
            items: calc.normalizedItems.map((i) => this.itemRepo.create(i)),
        }));
        await this.auditLogs.log(actorId, 'BILL_CREATED', 'Billing', saved.id, `Generated ${saved.billNumber} for ${patient.name} (Total ₹${calc.totalAmount})`);
        await this.notifications.notify('New Bill Generated', `Invoice ${saved.billNumber} (₹${calc.totalAmount}) created for ${patient.name}.`, 'billing');
        return this.findOne(saved.id);
    }
    async update(id, dto, actorId) {
        const bill = await this.findOne(id);
        if (bill.paymentStatus === 'Paid' && dto.items) {
            throw new common_1.BadRequestException('Cannot modify line items of a fully paid bill');
        }
        let itemsToUse = (bill.items || []).map((i) => ({
            description: i.description,
            quantity: Number(i.quantity),
            unitPrice: Number(i.unitPrice),
            taxPercentage: Number(i.taxPercentage),
        }));
        if (dto.items) {
            itemsToUse = dto.items;
            await this.itemRepo.delete({ billId: id });
        }
        const discount = dto.discount !== undefined ? dto.discount : Number(bill.discount);
        const calc = computeTotals(itemsToUse, discount, Number(bill.paidAmount));
        let paymentStatus = dto.paymentStatus || bill.paymentStatus;
        if (paymentStatus !== 'Cancelled') {
            if (calc.balanceAmount <= 0 && calc.totalAmount > 0)
                paymentStatus = 'Paid';
            else if (calc.paidAmount > 0)
                paymentStatus = 'Partially Paid';
            else
                paymentStatus = 'Pending';
        }
        Object.assign(bill, {
            patientId: dto.patientId ?? bill.patientId,
            appointmentId: dto.appointmentId !== undefined ? dto.appointmentId : bill.appointmentId,
            doctorId: dto.doctorId !== undefined ? dto.doctorId : bill.doctorId,
            departmentId: dto.departmentId !== undefined ? dto.departmentId : bill.departmentId,
            billDate: dto.billDate ?? bill.billDate,
            notes: dto.notes !== undefined ? dto.notes : bill.notes,
            subtotal: calc.subtotal,
            discount: calc.discount,
            taxAmount: calc.taxAmount,
            totalAmount: calc.totalAmount,
            paidAmount: calc.paidAmount,
            balanceAmount: paymentStatus === 'Cancelled' ? 0 : calc.balanceAmount,
            paymentStatus,
            items: dto.items
                ? calc.normalizedItems.map((i) => this.itemRepo.create({ ...i, billId: id }))
                : bill.items,
        });
        await this.billRepo.save(bill);
        await this.auditLogs.log(actorId, 'BILL_UPDATED', 'Billing', id, `Updated ${bill.billNumber}`);
        return this.findOne(id);
    }
    async remove(id, actorId) {
        const payments = await this.paymentRepo.count({ where: { billId: id } });
        if (payments > 0) {
            throw new common_1.ConflictException('Cannot delete bill with existing payment transactions');
        }
        const res = await this.billRepo.delete(id);
        if (!res.affected)
            throw new common_1.NotFoundException('Bill not found');
        await this.auditLogs.log(actorId, 'BILL_DELETED', 'Billing', id, `Deleted bill #${id}`);
        return { message: 'Bill deleted successfully' };
    }
};
exports.BillingService = BillingService;
exports.BillingService = BillingService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(entities_1.Bill)),
    __param(1, (0, typeorm_1.InjectRepository)(entities_1.BillItem)),
    __param(2, (0, typeorm_1.InjectRepository)(entities_1.Patient)),
    __param(3, (0, typeorm_1.InjectRepository)(entities_1.Payment)),
    __param(4, (0, typeorm_1.InjectRepository)(entities_1.HospitalSetting)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        audit_logs_module_1.AuditLogsService,
        notifications_module_1.NotificationsService])
], BillingService);
let BillingController = class BillingController {
    constructor(service) {
        this.service = service;
    }
    findAll(search, status, date, patientId) {
        return this.service.findAll({ search, status, date, patientId });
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
exports.BillingController = BillingController;
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)('search')),
    __param(1, (0, common_1.Query)('status')),
    __param(2, (0, common_1.Query)('date')),
    __param(3, (0, common_1.Query)('patientId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String, String]),
    __metadata("design:returntype", void 0)
], BillingController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], BillingController.prototype, "findOne", null);
__decorate([
    (0, roles_decorator_1.Roles)('SUPER_ADMIN', 'ADMIN'),
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [CreateBillDto, Object]),
    __metadata("design:returntype", void 0)
], BillingController.prototype, "create", null);
__decorate([
    (0, roles_decorator_1.Roles)('SUPER_ADMIN', 'ADMIN'),
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, UpdateBillDto, Object]),
    __metadata("design:returntype", void 0)
], BillingController.prototype, "update", null);
__decorate([
    (0, roles_decorator_1.Roles)('SUPER_ADMIN', 'ADMIN'),
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object]),
    __metadata("design:returntype", void 0)
], BillingController.prototype, "remove", null);
exports.BillingController = BillingController = __decorate([
    (0, swagger_1.ApiTags)('Billing'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('SUPER_ADMIN', 'ADMIN'),
    (0, common_1.Controller)('bills'),
    __metadata("design:paramtypes", [BillingService])
], BillingController);
let BillingModule = class BillingModule {
};
exports.BillingModule = BillingModule;
exports.BillingModule = BillingModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([entities_1.Bill, entities_1.BillItem, entities_1.Patient, entities_1.Payment, entities_1.HospitalSetting])],
        providers: [BillingService],
        controllers: [BillingController],
        exports: [BillingService],
    })
], BillingModule);
//# sourceMappingURL=billing.module.js.map