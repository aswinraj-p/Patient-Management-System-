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
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const jwt_1 = require("@nestjs/jwt");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const bcrypt = require("bcrypt");
const crypto = require("crypto");
const entities_1 = require("../database/entities");
const audit_logs_module_1 = require("../audit-logs/audit-logs.module");
let AuthService = class AuthService {
    constructor(userRepo, roleRepo, rpRepo, loginLogRepo, doctorRepo, jwtService, auditLogs) {
        this.userRepo = userRepo;
        this.roleRepo = roleRepo;
        this.rpRepo = rpRepo;
        this.loginLogRepo = loginLogRepo;
        this.doctorRepo = doctorRepo;
        this.jwtService = jwtService;
        this.auditLogs = auditLogs;
    }
    sanitizeUser(user, permissions = [], doctorId = null) {
        return {
            id: user.id,
            fullName: user.fullName,
            name: user.fullName,
            email: user.email,
            phone: user.phone || null,
            role: user.role,
            status: user.status,
            avatarUrl: user.avatarUrl || null,
            permissions,
            doctorId,
            createdAt: user.createdAt,
        };
    }
    async getUserPermissions(roleId) {
        if (!roleId)
            return [];
        const rps = await this.rpRepo.find({ where: { roleId } });
        return rps.map((rp) => rp.permission?.permissionName).filter(Boolean);
    }
    async buildAuthResponse(user, rememberMe = false) {
        const permissions = await this.getUserPermissions(user.roleId);
        const doctor = await this.doctorRepo.findOne({ where: { userId: user.id } });
        const payload = { sub: user.id, email: user.email, role: user.role };
        const accessToken = this.jwtService.sign(payload, {
            secret: process.env.JWT_SECRET || 'patientcare_super_secret_jwt_key',
            expiresIn: rememberMe ? '7d' : (process.env.JWT_EXPIRES_IN || '1d'),
        });
        const refreshToken = this.jwtService.sign(payload, {
            secret: process.env.JWT_REFRESH_SECRET || 'patientcare_refresh_secret_key',
            expiresIn: process.env.JWT_REFRESH_EXPIRES_IN || '7d',
        });
        const refreshTokenHash = await bcrypt.hash(refreshToken, 10);
        await this.userRepo.update(user.id, { refreshTokenHash });
        const redirectTo = ['SUPER_ADMIN', 'ADMIN', 'STAFF'].includes(user.role)
            ? '/dashboard'
            : '/user-portal';
        return {
            access_token: accessToken,
            refresh_token: refreshToken,
            redirectTo,
            user: this.sanitizeUser(user, permissions, doctor?.id || null),
        };
    }
    async register(dto, ipAddress) {
        if (dto.password !== dto.confirmPassword) {
            throw new common_1.BadRequestException('Password and Confirm Password do not match');
        }
        const existing = await this.userRepo
            .createQueryBuilder('u')
            .where('LOWER(u.email) = LOWER(:email)', { email: dto.email.trim() })
            .getOne();
        if (existing) {
            throw new common_1.ConflictException('An account with this email address already exists');
        }
        const userRole = await this.roleRepo.findOne({ where: { roleName: 'USER' } });
        if (!userRole) {
            throw new common_1.NotFoundException('Default USER role is not configured');
        }
        const passwordHash = await bcrypt.hash(dto.password, 10);
        const saved = await this.userRepo.save(this.userRepo.create({
            fullName: dto.fullName.trim(),
            email: dto.email.trim().toLowerCase(),
            passwordHash,
            phone: dto.phone?.trim() || null,
            role: 'USER',
            roleId: userRole.id,
            status: 'Active',
        }));
        await this.loginLogRepo.save(this.loginLogRepo.create({
            userId: saved.id,
            ipAddress: ipAddress || null,
            status: 'SUCCESS',
        }));
        await this.auditLogs.log(saved.id, 'USER_REGISTERED', 'Auth', saved.id, `Public user registered (${saved.email})`);
        return this.buildAuthResponse(saved, false);
    }
    async authenticate(dto, ipAddress, requireAdmin = false) {
        const user = await this.userRepo
            .createQueryBuilder('u')
            .leftJoinAndSelect('u.roleRef', 'r')
            .where('LOWER(u.email) = LOWER(:email)', { email: dto.email.trim() })
            .getOne();
        if (!user) {
            await this.loginLogRepo.save(this.loginLogRepo.create({ userId: null, ipAddress: ipAddress || null, status: 'FAILED' }));
            throw new common_1.UnauthorizedException('Invalid email or password');
        }
        if (user.status !== 'Active') {
            await this.loginLogRepo.save(this.loginLogRepo.create({ userId: user.id, ipAddress: ipAddress || null, status: 'BLOCKED' }));
            throw new common_1.ForbiddenException('Your account is inactive. Please contact an administrator.');
        }
        const match = await bcrypt.compare(dto.password, user.passwordHash);
        if (!match) {
            await this.loginLogRepo.save(this.loginLogRepo.create({ userId: user.id, ipAddress: ipAddress || null, status: 'FAILED' }));
            throw new common_1.UnauthorizedException('Invalid email or password');
        }
        if (requireAdmin && !['SUPER_ADMIN', 'ADMIN'].includes(user.role)) {
            await this.loginLogRepo.save(this.loginLogRepo.create({ userId: user.id, ipAddress: ipAddress || null, status: 'UNAUTHORIZED_ADMIN' }));
            throw new common_1.ForbiddenException('Administrator privileges required for Admin Login');
        }
        await this.loginLogRepo.save(this.loginLogRepo.create({
            userId: user.id,
            ipAddress: ipAddress || null,
            status: 'SUCCESS',
        }));
        await this.auditLogs.log(user.id, requireAdmin ? 'ADMIN_LOGIN' : 'USER_LOGIN', 'Auth', user.id, `Signed in with role ${user.role}`);
        return this.buildAuthResponse(user, !!dto.rememberMe);
    }
    async login(dto, ipAddress) {
        return this.authenticate(dto, ipAddress, false);
    }
    async adminLogin(dto, ipAddress) {
        return this.authenticate(dto, ipAddress, true);
    }
    async refresh(refreshToken) {
        try {
            const payload = this.jwtService.verify(refreshToken, {
                secret: process.env.JWT_REFRESH_SECRET || 'patientcare_refresh_secret_key',
            });
            const user = await this.userRepo.findOne({ where: { id: payload.sub } });
            if (!user || user.status !== 'Active' || !user.refreshTokenHash) {
                throw new common_1.UnauthorizedException('Invalid refresh token');
            }
            const valid = await bcrypt.compare(refreshToken, user.refreshTokenHash);
            if (!valid)
                throw new common_1.UnauthorizedException('Invalid refresh token');
            return this.buildAuthResponse(user, false);
        }
        catch {
            throw new common_1.UnauthorizedException('Expired or invalid refresh token');
        }
    }
    async logout(userId) {
        await this.userRepo.update(userId, { refreshTokenHash: null });
        const lastLog = await this.loginLogRepo.findOne({
            where: { userId, status: 'SUCCESS', logoutTime: null },
            order: { id: 'DESC' },
        });
        if (lastLog) {
            await this.loginLogRepo.update(lastLog.id, { logoutTime: new Date(), status: 'LOGGED_OUT' });
        }
        await this.auditLogs.log(userId, 'USER_LOGOUT', 'Auth', userId, 'User signed out');
        return { message: 'Logged out successfully' };
    }
    async getMe(userId) {
        const user = await this.userRepo.findOne({ where: { id: userId } });
        if (!user)
            throw new common_1.NotFoundException('User not found');
        const permissions = await this.getUserPermissions(user.roleId);
        const doctor = await this.doctorRepo.findOne({ where: { userId: user.id } });
        return { user: this.sanitizeUser(user, permissions, doctor?.id || null) };
    }
    async updateMe(userId, dto) {
        const normalizedEmail = dto.email.trim().toLowerCase();
        const existing = await this.userRepo
            .createQueryBuilder('u')
            .where('LOWER(u.email) = LOWER(:email) AND u.id != :userId', { email: normalizedEmail, userId })
            .getOne();
        if (existing)
            throw new common_1.ConflictException('Email is already in use');
        await this.userRepo.update(userId, {
            fullName: dto.fullName.trim(),
            email: normalizedEmail,
            phone: dto.phone !== undefined ? dto.phone.trim() : undefined,
        });
        await this.auditLogs.log(userId, 'PROFILE_UPDATED', 'Auth', userId, 'Updated profile settings');
        return this.getMe(userId);
    }
    async changePassword(userId, dto) {
        const user = await this.userRepo.findOne({ where: { id: userId } });
        if (!user)
            throw new common_1.NotFoundException('User not found');
        const match = await bcrypt.compare(dto.currentPassword, user.passwordHash);
        if (!match)
            throw new common_1.UnauthorizedException('Current password is incorrect');
        const passwordHash = await bcrypt.hash(dto.newPassword, 10);
        await this.userRepo.update(userId, { passwordHash });
        await this.auditLogs.log(userId, 'PASSWORD_CHANGED', 'Auth', userId, 'Changed account password');
        return { message: 'Password updated successfully' };
    }
    async forgotPassword(email) {
        const user = await this.userRepo
            .createQueryBuilder('u')
            .where('LOWER(u.email) = LOWER(:email)', { email: email.trim() })
            .getOne();
        if (user && user.status === 'Active') {
            const rawToken = crypto.randomBytes(24).toString('hex');
            const tokenHash = crypto.createHash('sha256').update(rawToken).digest('hex');
            const expires = new Date(Date.now() + 15 * 60 * 1000);
            await this.userRepo.update(user.id, {
                resetTokenHash: tokenHash,
                resetTokenExpires: expires,
            });
            await this.auditLogs.log(user.id, 'PASSWORD_RESET_REQUESTED', 'Auth', user.id, 'Password reset token generated');
        }
        return {
            message: `If an active account exists for ${email.trim()}, password reset instructions have been issued.`,
        };
    }
    async resetPassword(dto) {
        const tokenHash = crypto.createHash('sha256').update(dto.token.trim()).digest('hex');
        const user = await this.userRepo.findOne({ where: { resetTokenHash: tokenHash } });
        if (!user || !user.resetTokenExpires || user.resetTokenExpires.getTime() < Date.now()) {
            throw new common_1.BadRequestException('Invalid or expired password reset token');
        }
        const passwordHash = await bcrypt.hash(dto.newPassword, 10);
        await this.userRepo.update(user.id, {
            passwordHash,
            resetTokenHash: null,
            resetTokenExpires: null,
        });
        await this.auditLogs.log(user.id, 'PASSWORD_RESET_COMPLETED', 'Auth', user.id, 'Password reset via token');
        return { message: 'Password has been reset successfully. You can now sign in.' };
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(entities_1.User)),
    __param(1, (0, typeorm_1.InjectRepository)(entities_1.Role)),
    __param(2, (0, typeorm_1.InjectRepository)(entities_1.RolePermission)),
    __param(3, (0, typeorm_1.InjectRepository)(entities_1.LoginLog)),
    __param(4, (0, typeorm_1.InjectRepository)(entities_1.Doctor)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        jwt_1.JwtService,
        audit_logs_module_1.AuditLogsService])
], AuthService);
//# sourceMappingURL=auth.service.js.map