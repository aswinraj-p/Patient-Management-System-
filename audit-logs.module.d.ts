import { Repository } from 'typeorm';
import { AuditLog } from '../database/entities';
export declare class AuditLogsService {
    private readonly repo;
    constructor(repo: Repository<AuditLog>);
    log(userId: number | null, action: string, module: string, recordId?: string | number, details?: string): Promise<void>;
    findAll(module?: string, limit?: number): Promise<{
        id: number;
        userId: number;
        userName: string;
        userRole: string;
        action: string;
        module: string;
        recordId: string;
        details: string;
        createdAt: Date;
    }[]>;
}
export declare class AuditLogsController {
    private readonly service;
    constructor(service: AuditLogsService);
    findAll(module?: string, limit?: number): Promise<{
        id: number;
        userId: number;
        userName: string;
        userRole: string;
        action: string;
        module: string;
        recordId: string;
        details: string;
        createdAt: Date;
    }[]>;
}
export declare class AuditLogsModule {
}
