import type { ITransactionRepository } from '../../domain/repositories/transaction.repository.interface';
import type { ICategoryRepository } from '../../domain/repositories/category.repository.interface';
import { UpdateTransactionDto } from '../dtos/update-transaction.dto';
import { Transaction } from '../../domain/entities/transaction.entity';
export declare class UpdateTransactionUseCase {
    private readonly transactionRepository;
    private readonly categoryRepository;
    constructor(transactionRepository: ITransactionRepository, categoryRepository: ICategoryRepository);
    execute(id: number, userId: number, dto: UpdateTransactionDto): Promise<Transaction>;
}
