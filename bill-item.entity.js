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
Object.defineProperty(exports, "__esModule", { value: true });
exports.BillItem = void 0;
const typeorm_1 = require("typeorm");
const bill_entity_1 = require("./bill.entity");
let BillItem = class BillItem {
};
exports.BillItem = BillItem;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], BillItem.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'bill_id' }),
    __metadata("design:type", Number)
], BillItem.prototype, "billId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => bill_entity_1.Bill, (b) => b.items, { onDelete: 'CASCADE' }),
    (0, typeorm_1.JoinColumn)({ name: 'bill_id' }),
    __metadata("design:type", bill_entity_1.Bill)
], BillItem.prototype, "bill", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text' }),
    __metadata("design:type", String)
], BillItem.prototype, "description", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', default: 1 }),
    __metadata("design:type", Number)
], BillItem.prototype, "quantity", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'unit_price', type: 'numeric', precision: 12, scale: 2 }),
    __metadata("design:type", Number)
], BillItem.prototype, "unitPrice", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'tax_percentage', type: 'numeric', precision: 5, scale: 2, default: 0 }),
    __metadata("design:type", Number)
], BillItem.prototype, "taxPercentage", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'item_total', type: 'numeric', precision: 12, scale: 2 }),
    __metadata("design:type", Number)
], BillItem.prototype, "itemTotal", void 0);
exports.BillItem = BillItem = __decorate([
    (0, typeorm_1.Entity)('bill_items')
], BillItem);
//# sourceMappingURL=bill-item.entity.js.map