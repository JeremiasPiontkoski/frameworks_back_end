export declare class Transaction {
    readonly id: number;
    userId: number;
    categoryId: number;
    value: number;
    date: Date;
    createdAt: Date;
    updatedAt: Date;
    constructor(id: number, userId: number, categoryId: number, value: number, date: Date, createdAt: Date, updatedAt: Date);
}
