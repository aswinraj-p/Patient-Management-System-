import { Bill } from './bill.entity';
export declare class BillItem {
    id: number;
    billId: number;
    bill: Bill;
    description: string;
    quantity: number;
    unitPrice: number;
    taxPercentage: number;
    itemTotal: number;
}
