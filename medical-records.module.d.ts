import { Repository } from 'typeorm';
import { MedicalRecord, Patient, Doctor } from '../database/entities';
import { AuditLogsService } from '../audit-logs/audit-logs.module';
export declare class CreateMedicalRecordDto {
    patientId: number;
    doctorId: number;
    appointmentId?: number;
    consultationDate: string;
    symptoms: string;
    diagnosis: string;
    treatmentPlan: string;
    doctorNotes?: string;
    followUpDate?: string;
}
export declare class UpdateMedicalRecordDto {
    consultationDate?: string;
    symptoms?: string;
    diagnosis?: string;
    treatmentPlan?: string;
    doctorNotes?: string;
    followUpDate?: string;
}
export declare class MedicalRecordsService {
    private readonly repo;
    private readonly patientRepo;
    private readonly doctorRepo;
    private readonly auditLogs;
    constructor(repo: Repository<MedicalRecord>, patientRepo: Repository<Patient>, doctorRepo: Repository<Doctor>, auditLogs: AuditLogsService);
    findAll(query: {
        search?: string;
        doctorId?: string;
        patientId?: string;
        date?: string;
    }): Promise<MedicalRecord[]>;
    findOne(id: number): Promise<MedicalRecord>;
    create(dto: CreateMedicalRecordDto, actorId: number): Promise<MedicalRecord>;
    update(id: number, dto: UpdateMedicalRecordDto, actorId: number): Promise<MedicalRecord>;
    remove(id: number, actorId: number): Promise<{
        message: string;
    }>;
}
export declare class MedicalRecordsController {
    private readonly service;
    constructor(service: MedicalRecordsService);
    findAll(search?: string, doctorId?: string, patientId?: string, date?: string): Promise<MedicalRecord[]>;
    findOne(id: number): Promise<MedicalRecord>;
    create(dto: CreateMedicalRecordDto, user: any): Promise<MedicalRecord>;
    update(id: number, dto: UpdateMedicalRecordDto, user: any): Promise<MedicalRecord>;
    remove(id: number, user: any): Promise<{
        message: string;
    }>;
}
export declare class MedicalRecordsModule {
}
