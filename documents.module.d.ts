import { Repository } from 'typeorm';
import { Response } from 'express';
import { PatientDocument, Patient } from '../database/entities';
import { AuditLogsService } from '../audit-logs/audit-logs.module';
export declare class DocumentsService {
    private readonly repo;
    private readonly patientRepo;
    private readonly auditLogs;
    constructor(repo: Repository<PatientDocument>, patientRepo: Repository<Patient>, auditLogs: AuditLogsService);
    findByPatient(patientId: number): Promise<PatientDocument[]>;
    upload(patientId: number, file: Express.Multer.File, category: string, actorId: number): Promise<PatientDocument>;
    findOne(id: number): Promise<PatientDocument>;
    remove(id: number, actorId: number): Promise<{
        message: string;
    }>;
}
export declare class DocumentsController {
    private readonly service;
    constructor(service: DocumentsService);
    findByPatient(patientId: number): Promise<PatientDocument[]>;
    upload(patientId: number, file: Express.Multer.File, category: string, user: any): Promise<PatientDocument>;
    download(id: number, res: Response): Promise<void>;
    remove(id: number, user: any): Promise<{
        message: string;
    }>;
}
export declare class DocumentsModule {
}
