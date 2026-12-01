import { Repository } from 'typeorm';
import { Doctor, Appointment } from '../database/entities';
import { AuditLogsService } from '../audit-logs/audit-logs.module';
export declare class CreateDoctorDto {
    name: string;
    departmentId?: number;
    specialization: string;
    qualification: string;
    experience?: number;
    phone: string;
    email: string;
    consultationFee?: number;
    availableDays?: string;
    availableTime?: string;
    status?: string;
}
export declare class UpdateDoctorDto {
    name?: string;
    departmentId?: number;
    specialization?: string;
    qualification?: string;
    experience?: number;
    phone?: string;
    email?: string;
    consultationFee?: number;
    availableDays?: string;
    availableTime?: string;
    status?: string;
}
export declare class DoctorsService {
    private readonly doctorRepo;
    private readonly aptRepo;
    private readonly auditLogs;
    constructor(doctorRepo: Repository<Doctor>, aptRepo: Repository<Appointment>, auditLogs: AuditLogsService);
    findAll(search?: string, departmentId?: string, status?: string): Promise<Doctor[]>;
    findOne(id: number): Promise<{
        appointments: Appointment[];
        assignedPatients: any[];
        id: number;
        userId: number;
        user: import("../database/entities").User;
        doctorCode: string;
        name: string;
        profileImage: string;
        departmentId: number;
        department: import("../database/entities").Department;
        specialization: string;
        qualification: string;
        experience: number;
        phone: string;
        email: string;
        consultationFee: number;
        availableDays: string;
        availableTime: string;
        status: string;
        createdAt: Date;
        updatedAt: Date;
    }>;
    create(dto: CreateDoctorDto, actorId: number): Promise<Doctor>;
    update(id: number, dto: UpdateDoctorDto, actorId: number): Promise<Doctor>;
    remove(id: number, actorId: number): Promise<{
        message: string;
    }>;
}
export declare class DoctorsController {
    private readonly service;
    constructor(service: DoctorsService);
    findAll(search?: string, departmentId?: string, status?: string): Promise<Doctor[]>;
    findOne(id: number): Promise<{
        appointments: Appointment[];
        assignedPatients: any[];
        id: number;
        userId: number;
        user: import("../database/entities").User;
        doctorCode: string;
        name: string;
        profileImage: string;
        departmentId: number;
        department: import("../database/entities").Department;
        specialization: string;
        qualification: string;
        experience: number;
        phone: string;
        email: string;
        consultationFee: number;
        availableDays: string;
        availableTime: string;
        status: string;
        createdAt: Date;
        updatedAt: Date;
    }>;
    create(dto: CreateDoctorDto, user: any): Promise<Doctor>;
    update(id: number, dto: UpdateDoctorDto, user: any): Promise<Doctor>;
    remove(id: number, user: any): Promise<{
        message: string;
    }>;
}
export declare class DoctorsModule {
}
