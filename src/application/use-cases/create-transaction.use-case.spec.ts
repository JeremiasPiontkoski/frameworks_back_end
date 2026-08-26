import { BadRequestException, ForbiddenException, NotFoundException } from '@nestjs/common';
import { CreateTransactionUseCase } from './create-transaction.use-case';

describe('CreateTransactionUseCase', () => {
  let useCase: CreateTransactionUseCase;

  const mockTransactionRepository = { create: jest.fn() };
  const mockCategoryRepository = { findById: jest.fn() };

  beforeEach(() => {
    jest.clearAllMocks();
    useCase = new CreateTransactionUseCase(mockTransactionRepository as any, mockCategoryRepository as any);
  });

  it('Should create a transaction', async () => {
    const userId = 1;
    const dto = { value: 30.0, categoryId: 10, date: '2026-07-10' };

    mockCategoryRepository.findById.mockResolvedValue({ id: 10, userId: 1, name: 'Alimentação' });
    mockTransactionRepository.create.mockResolvedValue({ id: 100, userId, ...dto, date: new Date(dto.date) });

    const result = await useCase.execute(userId, dto);

    expect(result.id).toBe(100);
    expect(mockTransactionRepository.create).toHaveBeenCalled();
  });

  it('Should fail to create a transaction', async () => {
    const userId = 1;
    const dto = { value: 0, categoryId: 10, date: '2026-07-10' };

    await expect(useCase.execute(userId, dto)).rejects.toThrow(BadRequestException);
  });

  it('Should fail when category dont exists', async () => {
    const userId = 1;
    const dto = { value: 30.0, categoryId: 99, date: '2026-07-10' };

    mockCategoryRepository.findById.mockResolvedValue(null);

    await expect(useCase.execute(userId, dto)).rejects.toThrow(NotFoundException);
  });

  it('Should fail when the category is the another user', async () => {
    const userId = 1;
    const dto = { value: 30.0, categoryId: 10, date: '2026-07-10' };

    mockCategoryRepository.findById.mockResolvedValue({ id: 10, userId: 999, name: 'Alimentação' });

    await expect(useCase.execute(userId, dto)).rejects.toThrow(ForbiddenException);
  });
});