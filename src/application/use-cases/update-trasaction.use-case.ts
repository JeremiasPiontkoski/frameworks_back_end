import { Inject, Injectable, BadRequestException, ForbiddenException, NotFoundException } from '@nestjs/common';
import type { ITransactionRepository } from '../../domain/repositories/transaction.repository.interface';
import type { ICategoryRepository } from '../../domain/repositories/category.repository.interface';
import { UpdateTransactionDto } from '../dtos/update-transaction.dto';
import { Transaction } from '../../domain/entities/transaction.entity';

@Injectable()
export class UpdateTransactionUseCase {
  constructor(
    @Inject('ITransactionRepository')
    private readonly transactionRepository: ITransactionRepository,
    @Inject('ICategoryRepository')
    private readonly categoryRepository: ICategoryRepository,
  ) {}

  async execute(id: number, userId: number, dto: UpdateTransactionDto): Promise<Transaction> {
    const transaction = await this.transactionRepository.findById(id);

    if (!transaction) {
      throw new NotFoundException('Transação não encontrada');
    }

    if (transaction.userId !== userId) {
      throw new ForbiddenException('Você não tem permissão para alterar esta transação');
    }

    if (dto.value <= 0) {
      throw new BadRequestException('O valor da transação deve ser maior que zero');
    }

    const category = await this.categoryRepository.findById(dto.categoryId);

    if (!category) {
      throw new NotFoundException('Categoria não encontrada');
    }

    if (category.userId !== userId) {
      throw new ForbiddenException('Categoria indisponível');
    }

    const date = new Date(dto.date);

    if (isNaN(date.getTime())) {
      throw new BadRequestException('Data inválida. Use o formato YYYY-MM-DD');
    }

    return this.transactionRepository.update(id, {
      value: dto.value,
      categoryId: dto.categoryId,
      date: date,
    });
  }
}