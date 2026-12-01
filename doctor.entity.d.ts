import { Department } from './department.entity';
import { User } from './user.entity';
export declare class Doctor {
    id: number;
    userId: number;
    user: User;
    doctorCode: string;
    name: string;
    profileImage: string;
    departmentId: number;
    department: Department;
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
}
