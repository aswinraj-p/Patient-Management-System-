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
exports.JwtStrategy = void 0;
const common_1 = require("@nestjs/common");
const passport_1 = require("@nestjs/passport");
const passport_jwt_1 = require("passport-jwt");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const entities_1 = require("../database/entities");
function extractCookieOrBearer(req) {
    if (req?.cookies?.pms_access_token) {
        return req.cookies.pms_access_token;
    }
    return passport_jwt_1.ExtractJwt.fromAuthHeaderAsBearerToken()(req);
}
let JwtStrategy = class JwtStrategy extends (0, passport_1.PassportStrategy)(passport_jwt_1.Strategy) {
    constructor(userRepo, rpRepo, doctorRepo) {
        super({
            jwtFromRequest: extractCookieOrBearer,
            ignoreExpiration: false,
            secretOrKey: process.env.JWT_SECRET || 'patientcare_super_secret_jwt_key',
        });
        this.userRepo = userRepo;
        this.rpRepo = rpRepo;
        this.doctorRepo = doctorRepo;
    }
    async validate(payload) {
        const user = await this.userRepo.findOne({ where: { id: payload.sub } });
        if (!user || user.status !== 'Active') {
            throw new common_1.UnauthorizedException('User account is inactive or does not exist');
        }
        const rps = user.roleId
            ? await this.rpRepo.find({ where: { roleId: user.roleId } })
            : [];
        const permissions = rps.map((rp) => rp.permission?.permissionName).filter(Boolean);
        const doctor = await this.doctorRepo.findOne({ where: { userId: user.id } });
        return {
            id: user.id,
            fullName: user.fullName,
            name: user.fullName,
            email: user.email,
            phone: user.phone,
            role: user.role,
            status: user.status,
            permissions,
            doctorId: doctor?.id || null,
        };
    }
};
exports.JwtStrategy = JwtStrategy;
exports.JwtStrategy = JwtStrategy = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(entities_1.User)),
    __param(1, (0, typeorm_1.InjectRepository)(entities_1.RolePermission)),
    __param(2, (0, typeorm_1.InjectRepository)(entities_1.Doctor)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository])
], JwtStrategy);
//# sourceMappingURL=jwt.strategy.js.map