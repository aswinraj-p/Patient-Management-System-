import { Repository } from 'typeorm';
import { Department, Doctor } from '../database/entities';
import { AuditLogsService } from '../audit-logs/audit-logs.module';
export declare class CreateDepartmentDto {
    name: string;
    description?: string;
    status?: string;
}
export declare class UpdateDepartmentDto {
    name?: string;
    description?: string;
    status?: string;
}
export declare class DepartmentsService {
    private readonly deptRepo;
    private readonly doctorRepo;
    private readonly auditLogs;
    constructor(deptRepo: Repository<Department>, doctorRepo: Repository<Doctor>, auditLogs: AuditLogsService);
    findAll(search?: string, status?: string): Promise<{
        id: number;
        name: string;
        description: string;
        status: string;
        doctorCount: number;
        doctors: {
            id: number;
            doctorCode: string;
            name: string;
            specialization: string;
            status: string;
        }[];
        createdAt: Date;
    }[]>;
    findOne(id: number): Promise<{
        doctorCount: number;
        id: number;
        name: string;
        description: string;
        status: string;
        doctors: Doctor[];
        createdAt: Date;
        updatedAt: Date;
    }>;
    create(dto: CreateDepartmentDto, actorId: number): Promise<{
        doctorCount: number;
        id: number;
        name: string;
        description: string;
        status: string;
        doctors: Doctor[];
        createdAt: Date;
        updatedAt: Date;
    }>;
    update(id: number, dto: UpdateDepartmentDto, actorId: number): Promise<{
        doctorCount: number;
        id: number;
        name: string;
        description: string;
        status: string;
        doctors: Doctor[];
        createdAt: Date;
        updatedAt: Date;
    }>;
    assignDoctor(departmentId: number, doctorId: number, actorId: number): Promise<{
        doctorCount: number;
        id: number;
        name: string;
        description: string;
        status: string;
        doctors: Doctor[];
        createdAt: Date;
        updatedAt: Date;
    }>;
    remove(id: number, actorId: number): Promise<{
        message: string;
    }>;
}
export declare class DepartmentsController {
    private readonly service;
    constructor(service: DepartmentsService);
    findAll(search?: string, status?: string): Promise<{
        id: number;
        name: string;
        description: string;
        status: string;
        doctorCount: number;
        doctors: {
            id: number;
            doctorCode: string;
            name: string;
            specialization: string;
            status: string;
        }[];
        createdAt: Date;
    }[]>;
    findOne(id: number): Promise<{
        doctorCount: number;
        id: number;
        name: string;
        description: string;
        status: string;
        doctors: Doctor[];
        createdAt: Date;
        updatedAt: Date;
    }>;
    create(dto: CreateDepartmentDto, user: any): Promise<{
        doctorCount: number;
        id: number;
        name: string;
        description: string;
        status: string;
        doctors: Doctor[];
        createdAt: Date;
        updatedAt: Date;
    }>;
    update(id: number, dto: UpdateDepartmentDto, user: any): Promise<{
        doctorCount: number;
        id: number;
        name: string;
        description: string;
        status: string;
        doctors: Doctor[];
        createdAt: Date;
        updatedAt: Date;
    }>;
    assignDoctor(id: number, doctorId: number, user: any): Promise<{
        doctorCount: number;
        id: number;
        name: string;
        description: string;
        status: string;
        doctors: Doctor[];
        createdAt: Date;
        updatedAt: Date;
    }>;
    remove(id: number, user: any): Promise<{
        message: string;
    }>;
}
export declare class DepartmentsModule {
}
