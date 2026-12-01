import { Doctor } from './doctor.entity';
export declare class Department {
    id: number;
    name: string;
    description: string;
    status: string;
    doctors: Doctor[];
    createdAt: Date;
    updatedAt: Date;
}
