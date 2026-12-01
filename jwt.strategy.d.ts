import { Strategy } from 'passport-jwt';
import { Repository } from 'typeorm';
import { User, RolePermission, Doctor } from '../database/entities';
declare const JwtStrategy_base: new (...args: any[]) => Strategy;
export declare class JwtStrategy extends JwtStrategy_base {
    private readonly userRepo;
    private readonly rpRepo;
    private readonly doctorRepo;
    constructor(userRepo: Repository<User>, rpRepo: Repository<RolePermission>, doctorRepo: Repository<Doctor>);
    validate(payload: {
        sub: number;
        email: string;
        role: string;
    }): Promise<{
        id: number;
        fullName: string;
        name: string;
        email: string;
        phone: string;
        role: string;
        status: string;
        permissions: string[];
        doctorId: number;
    }>;
}
export {};
