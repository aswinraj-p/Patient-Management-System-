import { Repository } from 'typeorm';
import { Appointment, Doctor, Patient } from '../database/entities';
import { AuditLogsService } from '../audit-logs/audit-logs.module';
import { NotificationsService } from '../notifications/notifications.module';
export declare class CreateAppointmentDto {
    patientId: number;
    doctorId: number;
    departmentId?: number;
    appointmentDate: string;
    appointmentTime: string;
    appointmentType?: string;
    reason: string;
    notes?: string;
    status?: string;
}
export declare class UpdateAppointmentDto {
    patientId?: number;
    doctorId?: number;
    departmentId?: number;
    appointmentDate?: string;
    appointmentTime?: string;
    appointmentType?: string;
    reason?: string;
    notes?: string;
    status?: string;
}
export declare class AppointmentsService {
    private readonly aptRepo;
    private readonly doctorRepo;
    private readonly patientRepo;
    private readonly auditLogs;
    private readonly notifications;
    constructor(aptRepo: Repository<Appointment>, doctorRepo: Repository<Doctor>, patientRepo: Repository<Patient>, auditLogs: AuditLogsService, notifications: NotificationsService);
    private validateFutureDate;
    private checkOverlap;
    findAll(query: {
        search?: string;
        doctorId?: string;
        departmentId?: string;
        patientId?: string;
        date?: string;
        status?: string;
    }): Promise<Appointment[]>;
    findOne(id: number): Promise<Appointment>;
    create(dto: CreateAppointmentDto, actorId: number): Promise<Appointment>;
    update(id: number, dto: UpdateAppointmentDto, actorId: number): Promise<Appointment>;
    remove(id: number, actorId: number): Promise<{
        message: string;
    }>;
}
export declare class AppointmentsController {
    private readonly service;
    constructor(service: AppointmentsService);
    findAll(search?: string, doctorId?: string, departmentId?: string, patientId?: string, date?: string, status?: string): Promise<Appointment[]>;
    findOne(id: number): Promise<Appointment>;
    create(dto: CreateAppointmentDto, user: any): Promise<Appointment>;
    update(id: number, dto: UpdateAppointmentDto, user: any): Promise<Appointment>;
    remove(id: number, user: any): Promise<{
        message: string;
    }>;
}
export declare class AppointmentsModule {
}
