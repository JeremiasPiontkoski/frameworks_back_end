import { Injectable } from '@nestjs/common';
import { ITransactionRepository } from '../../../../domain/repositories/transaction.repository.interface';
import { Transaction } from '../../../../domain/entities/transaction.entity';
import { PrismaService } from '../prisma.service';

@Injectable()
export class PrismaTransactionRepository implements ITransactionRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: any): Promise<Transaction> {
    const created = await this.prisma.transaction.create({
      data: {
        userId: data.userId,
        categoryId: data.categoryId,
        value: data.value,
        transactionDate: data.date,
      },
    });

    return new Transaction(
      created.id,
      created.userId,
      created.categoryId,
      Number(created.value),
      created.transactionDate,
      created.createdAt,
      created.updatedAt,
    );
  }

  async findById(id: number): Promise<Transaction | null> {
    const transaction = await this.prisma.transaction.findUnique({
      where: { id },
    });

    if (!transaction) return null;

    return new Transaction(
      transaction.id,
      transaction.userId,
      transaction.categoryId,
      Number(transaction.value),
      transaction.transactionDate,
      transaction.createdAt,
      transaction.updatedAt,
    );
  }

  async update(id: number, data: any): Promise<Transaction> {
    const transaction = await this.prisma.transaction.update({
      where: { id },
      data: {
        userId: data.userId,
        categoryId: data.categoryId,
        value: data.value,
        transactionDate: data.date,
      },
    });

    return new Transaction(
      transaction.id,
      transaction.userId,
      transaction.categoryId,
      Number(transaction.value),
      transaction.transactionDate,
      transaction.createdAt,
      transaction.updatedAt,
    );
  }

  async delete(id: number): Promise<void> {
    await this.prisma.transaction.delete({
      where: { id },
    });
  }

  async findAllByUserId(userId: number): Promise<Transaction[]> {
    const transactions = await this.prisma.transaction.findMany({
      where: {
        userId: userId,
      },
      orderBy: {
        transactionDate: 'asc',
      },
    });

    return transactions.map(
      (transaction) =>
        new Transaction(
          transaction.id,
          transaction.userId,
          transaction.categoryId,
          Number(transaction.value),
          transaction.transactionDate,
          transaction.createdAt,
          transaction.updatedAt,
        ),
    );
  }
}
