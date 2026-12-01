export declare class ContactInquiryDto {
    fullName: string;
    email: string;
    subject: string;
    message: string;
}
export declare class ContactController {
    submit(dto: ContactInquiryDto): {
        success: boolean;
        message: string;
        receivedAt: string;
    };
}
export declare class ContactModule {
}
