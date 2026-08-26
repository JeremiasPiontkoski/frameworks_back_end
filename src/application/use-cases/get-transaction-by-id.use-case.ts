import { Inject, Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import type { ITransactionRepository } from '../../domain/repositories/transaction.repository.interface';
import { Transaction } from '../../domain/entities/transaction.entity';

@Injectable()
export class GetTransactionByIdUseCase {
  constructor(
    @Inject('ITransactionRepository')
    private readonly transactionRepository: ITransactionRepository,
  ) {}

  async execute(id: number, userId: number): Promise<Transaction> {
    const transaction = await this.transactionRepository.findById(id);
    
    if (!transaction) {
      throw new NotFoundException('Transação não encontrada');
    }

    if (transaction.userId !== userId) {
      throw new ForbiddenException('Transação inválida');
    }

    return transaction;
  }
}