import type { ITransactionRepository } from '../../domain/repositories/transaction.repository.interface';
import type { ICategoryRepository } from '../../domain/repositories/category.repository.interface';
import { CreateTransactionDto } from '../dtos/create-transaction.dto';
import { Transaction } from '../../domain/entities/transaction.entity';
export declare class CreateTransactionUseCase {
    private readonly transactionRepository;
    private readonly categoryRepository;
    constructor(transactionRepository: ITransactionRepository, categoryRepository: ICategoryRepository);
    execute(userId: number, dto: CreateTransactionDto): Promise<Transaction>;
}
