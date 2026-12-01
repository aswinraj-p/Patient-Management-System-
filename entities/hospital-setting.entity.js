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
exports.HospitalSetting = void 0;
const typeorm_1 = require("typeorm");
let HospitalSetting = class HospitalSetting {
};
exports.HospitalSetting = HospitalSetting;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], HospitalSetting.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'hospital_name', length: 150, default: 'City Care Hospital' }),
    __metadata("design:type", String)
], HospitalSetting.prototype, "hospitalName", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'logo_url', length: 255, nullable: true }),
    __metadata("design:type", String)
], HospitalSetting.prototype, "logoUrl", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', default: '123 Healthcare Avenue, Chennai, Tamil Nadu' }),
    __metadata("design:type", String)
], HospitalSetting.prototype, "address", void 0);
__decorate([
    (0, typeorm_1.Column)({ length: 30, default: '+91 98765 43210' }),
    __metadata("design:type", String)
], HospitalSetting.prototype, "phone", void 0);
__decorate([
    (0, typeorm_1.Column)({ length: 150, default: 'contact@citycarehospital.com' }),
    __metadata("design:type", String)
], HospitalSetting.prototype, "email", void 0);
__decorate([
    (0, typeorm_1.Column)({ length: 40, default: '33AABCP1234F1Z5' }),
    __metadata("design:type", String)
], HospitalSetting.prototype, "gstin", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'invoice_prefix', length: 20, default: 'BILL' }),
    __metadata("design:type", String)
], HospitalSetting.prototype, "invoicePrefix", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'invoice_footer', type: 'text', default: 'Thank you for choosing City Care Hospital — Better Healthcare. A Healthier Tomorrow.' }),
    __metadata("design:type", String)
], HospitalSetting.prototype, "invoiceFooter", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'default_tax_percentage', type: 'numeric', precision: 5, scale: 2, default: 5 }),
    __metadata("design:type", Number)
], HospitalSetting.prototype, "defaultTaxPercentage", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ name: 'updated_at' }),
    __metadata("design:type", Date)
], HospitalSetting.prototype, "updatedAt", void 0);
exports.HospitalSetting = HospitalSetting = __decorate([
    (0, typeorm_1.Entity)('hospital_settings')
], HospitalSetting);
//# sourceMappingURL=hospital-setting.entity.js.map