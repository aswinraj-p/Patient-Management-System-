import { JwtService } from '@nestjs/jwt';
import { Repository } from 'typeorm';
import { User, Role, RolePermission, LoginLog, Doctor } from '../database/entities';
import { AuditLogsService } from '../audit-logs/audit-logs.module';
import { LoginDto, RegisterDto, UpdateProfileDto, ChangePasswordDto, ResetPasswordDto } from './auth.dto';
export declare class AuthService {
    private readonly userRepo;
    private readonly roleRepo;
    private readonly rpRepo;
    private readonly loginLogRepo;
    private readonly doctorRepo;
    private readonly jwtService;
    private readonly auditLogs;
    constructor(userRepo: Repository<User>, roleRepo: Repository<Role>, rpRepo: Repository<RolePermission>, loginLogRepo: Repository<LoginLog>, doctorRepo: Repository<Doctor>, jwtService: JwtService, auditLogs: AuditLogsService);
    private sanitizeUser;
    private getUserPermissions;
    private buildAuthResponse;
    register(dto: RegisterDto, ipAddress?: string): Promise<{
        access_token: string;
        refresh_token: string;
        redirectTo: string;
        user: {
            id: number;
            fullName: string;
            name: string;
            email: string;
            phone: string;
            role: string;
            status: string;
            avatarUrl: string;
            permissions: string[];
            doctorId: number;
            createdAt: Date;
        };
    }>;
    private authenticate;
    login(dto: LoginDto, ipAddress?: string): Promise<{
        access_token: string;
        refresh_token: string;
        redirectTo: string;
        user: {
            id: number;
            fullName: string;
            name: string;
            email: string;
            phone: string;
            role: string;
            status: string;
            avatarUrl: string;
            permissions: string[];
            doctorId: number;
            createdAt: Date;
        };
    }>;
    adminLogin(dto: LoginDto, ipAddress?: string): Promise<{
        access_token: string;
        refresh_token: string;
        redirectTo: string;
        user: {
            id: number;
            fullName: string;
            name: string;
            email: string;
            phone: string;
            role: string;
            status: string;
            avatarUrl: string;
            permissions: string[];
            doctorId: number;
            createdAt: Date;
        };
    }>;
    refresh(refreshToken: string): Promise<{
        access_token: string;
        refresh_token: string;
        redirectTo: string;
        user: {
            id: number;
            fullName: string;
            name: string;
            email: string;
            phone: string;
            role: string;
            status: string;
            avatarUrl: string;
            permissions: string[];
            doctorId: number;
            createdAt: Date;
        };
    }>;
    logout(userId: number): Promise<{
        message: string;
    }>;
    getMe(userId: number): Promise<{
        user: {
            id: number;
            fullName: string;
            name: string;
            email: string;
            phone: string;
            role: string;
            status: string;
            avatarUrl: string;
            permissions: string[];
            doctorId: number;
            createdAt: Date;
        };
    }>;
    updateMe(userId: number, dto: UpdateProfileDto): Promise<{
        user: {
            id: number;
            fullName: string;
            name: string;
            email: string;
            phone: string;
            role: string;
            status: string;
            avatarUrl: string;
            permissions: string[];
            doctorId: number;
            createdAt: Date;
        };
    }>;
    changePassword(userId: number, dto: ChangePasswordDto): Promise<{
        message: string;
    }>;
    forgotPassword(email: string): Promise<{
        message: string;
    }>;
    resetPassword(dto: ResetPasswordDto): Promise<{
        message: string;
    }>;
}
