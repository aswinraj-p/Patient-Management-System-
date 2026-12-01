import { Patient } from './patient.entity';
import { Doctor } from './doctor.entity';
import { Department } from './department.entity';
export declare class Appointment {
    id: number;
    appointmentCode: string;
    patientId: number;
    patient: Patient;
    doctorId: number;
    doctor: Doctor;
    departmentId: number;
    department: Department;
    appointmentDate: string;
    appointmentTime: string;
    appointmentType: string;
    reason: string;
    notes: string;
    status: string;
    createdAt: Date;
    updatedAt: Date;
}
