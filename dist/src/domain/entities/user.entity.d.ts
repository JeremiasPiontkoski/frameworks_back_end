export declare class User {
    readonly id: number;
    name: string;
    email: string;
    createdAt: Date;
    updatedAt: Date;
    private password;
    constructor(id: number, name: string, email: string, createdAt: Date, updatedAt: Date);
    getPassword(): string | undefined;
    setPassword(password: string): void;
}
