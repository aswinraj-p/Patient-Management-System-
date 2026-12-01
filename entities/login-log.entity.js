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
exports.LoginLog = void 0;
const typeorm_1 = require("typeorm");
const user_entity_1 = require("./user.entity");
let LoginLog = class LoginLog {
};
exports.LoginLog = LoginLog;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], LoginLog.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'user_id', nullable: true }),
    __metadata("design:type", Number)
], LoginLog.prototype, "userId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => user_entity_1.User, { eager: true, nullable: true, onDelete: 'CASCADE' }),
    (0, typeorm_1.JoinColumn)({ name: 'user_id' }),
    __metadata("design:type", user_entity_1.User)
], LoginLog.prototype, "user", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: 'login_time' }),
    __metadata("design:type", Date)
], LoginLog.prototype, "loginTime", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'logout_time', type: 'timestamp', nullable: true }),
    __metadata("design:type", Date)
], LoginLog.prototype, "logoutTime", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'ip_address', length: 100, nullable: true }),
    __metadata("design:type", String)
], LoginLog.prototype, "ipAddress", void 0);
__decorate([
    (0, typeorm_1.Column)({ length: 30, default: 'SUCCESS' }),
    __metadata("design:type", String)
], LoginLog.prototype, "status", void 0);
exports.LoginLog = LoginLog = __decorate([
    (0, typeorm_1.Entity)('login_logs')
], LoginLog);
//# sourceMappingURL=login-log.entity.js.map