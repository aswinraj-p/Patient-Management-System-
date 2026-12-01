export declare class RegisterDto {
    fullName: string;
    email: string;
    password: string;
    confirmPassword: string;
    phone?: string;
}
export declare class LoginDto {
    email: string;
    password: string;
    rememberMe?: boolean;
}
export declare class RefreshTokenDto {
    refreshToken: string;
}
export declare class UpdateProfileDto {
    fullName: string;
    email: string;
    phone?: string;
}
export declare class ChangePasswordDto {
    currentPassword: string;
    newPassword: string;
}
export declare class ForgotPasswordDto {
    email: string;
}
export declare class ResetPasswordDto {
    token: string;
    newPassword: string;
}
