import { ITransactionRepository } from '../../../../domain/repositories/transaction.repository.interface';
import { Transaction } from '../../../../domain/entities/transaction.entity';
import { PrismaService } from '../prisma.service';
export declare class PrismaTransactionRepository implements ITransactionRepository {
    private readonly prisma;
    constructor(prisma: PrismaService);
    create(data: any): Promise<Transaction>;
    findById(id: number): Promise<Transaction | null>;
    update(id: number, data: any): Promise<Transaction>;
    delete(id: number): Promise<void>;
    findAllByUserId(userId: number): Promise<Transaction[]>;
}
