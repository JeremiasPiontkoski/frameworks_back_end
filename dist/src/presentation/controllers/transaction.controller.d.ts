import { CreateTransactionUseCase } from '../../application/use-cases/create-transaction.use-case';
import { CreateTransactionDto } from '../../application/dtos/create-transaction.dto';
import { UpdateTransactionDto } from '../../application/dtos/update-transaction.dto';
import { UpdateTransactionUseCase } from '../../application/use-cases/update-trasaction.use-case';
import { DeleteTransactionUseCase } from '../../application/use-cases/delete-transaction.use-case';
import { GetTransactionByIdUseCase } from '../../application/use-cases/get-transaction-by-id.use-case';
import { GetAllTransactionsUseCase } from '../../application/use-cases/get-all-transactions.use-case';
export declare class TransactionController {
    private readonly createTransactionUseCase;
    private readonly updateTransactionUseCase;
    private readonly deleteTransactionUseCase;
    private readonly getTransactionByIdUseCase;
    private readonly getAllTransactionsUseCase;
    constructor(createTransactionUseCase: CreateTransactionUseCase, updateTransactionUseCase: UpdateTransactionUseCase, deleteTransactionUseCase: DeleteTransactionUseCase, getTransactionByIdUseCase: GetTransactionByIdUseCase, getAllTransactionsUseCase: GetAllTransactionsUseCase);
    create(createTransactionDto: CreateTransactionDto, req: any): Promise<import("../../domain/entities/transaction.entity").Transaction>;
    update(id: number, updateTransactionDto: UpdateTransactionDto, req: any): Promise<import("../../domain/entities/transaction.entity").Transaction>;
    delete(id: number, req: any): Promise<void>;
    findAll(req: any): Promise<import("../../domain/entities/transaction.entity").Transaction[]>;
    getById(id: number, req: any): Promise<import("../../domain/entities/transaction.entity").Transaction>;
}
