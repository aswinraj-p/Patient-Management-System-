import { User } from './user.entity';
export declare class AuditLog {
    id: number;
    userId: number;
    user: User;
    action: string;
    module: string;
    recordId: string;
    details: string;
    createdAt: Date;
}
