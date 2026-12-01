import { Request, Response } from 'express';
import { AuthService } from './auth.service';
import { LoginDto, RegisterDto, RefreshTokenDto, UpdateProfileDto, ChangePasswordDto, ForgotPasswordDto, ResetPasswordDto } from './auth.dto';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    private attachCookies;
    register(dto: RegisterDto, req: Request, res: Response): Promise<{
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
    login(dto: LoginDto, req: Request, res: Response): Promise<{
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
    adminLogin(dto: LoginDto, req: Request, res: Response): Promise<{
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
    refresh(dto: RefreshTokenDto, req: Request, res: Response): Promise<{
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
    forgotPassword(dto: ForgotPasswordDto): Promise<{
        message: string;
    }>;
    resetPassword(dto: ResetPasswordDto): Promise<{
        message: string;
    }>;
    logout(user: any, res: Response): Promise<{
        message: string;
    }>;
    getMe(user: any): Promise<{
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
    updateMe(user: any, dto: UpdateProfileDto): Promise<{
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
    changePassword(user: any, dto: ChangePasswordDto): Promise<{
        message: string;
    }>;
}
