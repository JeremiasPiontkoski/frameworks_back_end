import { Inject, Injectable, BadRequestException, ForbiddenException, NotFoundException } from '@nestjs/common';
import type { ITransactionRepository } from '../../domain/repositories/transaction.repository.interface';
import type { ICategoryRepository } from '../../domain/repositories/category.repository.interface';
import { CreateTransactionDto } from '../dtos/create-transaction.dto';
import { Transaction } from '../../domain/entities/transaction.entity';

@Injectable()
export class CreateTransactionUseCase {
  constructor(
    @Inject('ITransactionRepository')
    private readonly transactionRepository: ITransactionRepository,
    @Inject('ICategoryRepository')
    private readonly categoryRepository: ICategoryRepository,
  ) {}

  async execute(userId: number, dto: CreateTransactionDto): Promise<Transaction> {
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

    return this.transactionRepository.create({
      userId,
      categoryId: dto.categoryId,
      value: dto.value,
      date: date,
    });
  }
}