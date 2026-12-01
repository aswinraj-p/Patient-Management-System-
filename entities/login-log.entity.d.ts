import { User } from './user.entity';
export declare class LoginLog {
    id: number;
    userId: number;
    user: User;
    loginTime: Date;
    logoutTime: Date;
    ipAddress: string;
    status: string;
}
