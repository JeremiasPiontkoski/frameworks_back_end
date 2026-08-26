import { Transaction } from '../entities/transaction.entity';
export interface ITransactionRepository {
    create(data: any): Promise<Transaction>;
    findById(id: number): Promise<Transaction | null>;
    update(id: number, data: any): Promise<Transaction>;
    delete(id: number): Promise<void>;
    findAllByUserId(userId: number): Promise<Transaction[]>;
}
