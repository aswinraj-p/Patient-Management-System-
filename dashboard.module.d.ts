import { Repository } from 'typeorm';
import { Patient, Doctor, Appointment, Bill, Payment, Prescription } from '../database/entities';
export declare class DashboardService {
    private readonly patientRepo;
    private readonly doctorRepo;
    private readonly aptRepo;
    private readonly billRepo;
    private readonly paymentRepo;
    private readonly rxRepo;
    constructor(patientRepo: Repository<Patient>, doctorRepo: Repository<Doctor>, aptRepo: Repository<Appointment>, billRepo: Repository<Bill>, paymentRepo: Repository<Payment>, rxRepo: Repository<Prescription>);
    getUserPortal(email: string): Promise<{
        patient: Patient;
        appointments: Appointment[];
        bills: Bill[];
        prescriptions: Prescription[];
    }>;
    getSummary(): Promise<{
        kpis: {
            totalPatients: number;
            totalDoctors: number;
            todayAppointments: number;
            pendingAppointments: number;
            completedAppointments: number;
            totalBills: number;
            totalRevenue: number;
            pendingPayments: number;
        };
        patientRegistrationTrend: {
            month: any;
            patients: number;
        }[];
        monthlyRevenue: {
            month: any;
            revenue: number;
        }[];
        appointmentStatusDistribution: any[];
        genderDistribution: any[];
        paidVsPending: {
            name: string;
            value: number;
        }[];
        recentPatients: Patient[];
        todayAppointmentsList: Appointment[];
        recentTransactions: Payment[];
    }>;
    globalSearch(q: string): Promise<{
        patients: Patient[];
        doctors: Doctor[];
        appointments: Appointment[];
        bills: Bill[];
    }>;
}
export declare class DashboardController {
    private readonly service;
    constructor(service: DashboardService);
    getSummary(): Promise<{
        kpis: {
            totalPatients: number;
            totalDoctors: number;
            todayAppointments: number;
            pendingAppointments: number;
            completedAppointments: number;
            totalBills: number;
            totalRevenue: number;
            pendingPayments: number;
        };
        patientRegistrationTrend: {
            month: any;
            patients: number;
        }[];
        monthlyRevenue: {
            month: any;
            revenue: number;
        }[];
        appointmentStatusDistribution: any[];
        genderDistribution: any[];
        paidVsPending: {
            name: string;
            value: number;
        }[];
        recentPatients: Patient[];
        todayAppointmentsList: Appointment[];
        recentTransactions: Payment[];
    }>;
    search(q: string): Promise<{
        patients: Patient[];
        doctors: Doctor[];
        appointments: Appointment[];
        bills: Bill[];
    }>;
    getMyPortal(user: any): Promise<{
        patient: Patient;
        appointments: Appointment[];
        bills: Bill[];
        prescriptions: Prescription[];
    }>;
}
export declare class DashboardModule {
}
