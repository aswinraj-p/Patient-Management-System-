import { Repository } from 'typeorm';
import { Bill, BillItem, Patient, Payment, HospitalSetting } from '../database/entities';
import { AuditLogsService } from '../audit-logs/audit-logs.module';
import { NotificationsService } from '../notifications/notifications.module';
export declare class BillItemDto {
    description: string;
    quantity: number;
    unitPrice: number;
    taxPercentage?: number;
}
export declare class CreateBillDto {
    patientId: number;
    appointmentId?: number;
    doctorId?: number;
    departmentId?: number;
    billDate: string;
    discount?: number;
    notes?: string;
    paymentStatus?: string;
    items: BillItemDto[];
}
export declare class UpdateBillDto {
    patientId?: number;
    appointmentId?: number;
    doctorId?: number;
    departmentId?: number;
    billDate?: string;
    discount?: number;
    notes?: string;
    paymentStatus?: string;
    items?: BillItemDto[];
}
export declare class BillingService {
    private readonly billRepo;
    private readonly itemRepo;
    private readonly patientRepo;
    private readonly paymentRepo;
    private readonly settingRepo;
    private readonly auditLogs;
    private readonly notifications;
    constructor(billRepo: Repository<Bill>, itemRepo: Repository<BillItem>, patientRepo: Repository<Patient>, paymentRepo: Repository<Payment>, settingRepo: Repository<HospitalSetting>, auditLogs: AuditLogsService, notifications: NotificationsService);
    findAll(query: {
        search?: string;
        status?: string;
        date?: string;
        patientId?: string;
    }): Promise<Bill[]>;
    findOne(id: number): Promise<Bill>;
    create(dto: CreateBillDto, actorId: number): Promise<Bill>;
    update(id: number, dto: UpdateBillDto, actorId: number): Promise<Bill>;
    remove(id: number, actorId: number): Promise<{
        message: string;
    }>;
}
export declare class BillingController {
    private readonly service;
    constructor(service: BillingService);
    findAll(search?: string, status?: string, date?: string, patientId?: string): Promise<Bill[]>;
    findOne(id: number): Promise<Bill>;
    create(dto: CreateBillDto, user: any): Promise<Bill>;
    update(id: number, dto: UpdateBillDto, user: any): Promise<Bill>;
    remove(id: number, user: any): Promise<{
        message: string;
    }>;
}
export declare class BillingModule {
}
