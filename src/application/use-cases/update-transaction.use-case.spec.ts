import { ForbiddenException, NotFoundException } from '@nestjs/common';
import { UpdateTransactionUseCase } from './update-trasaction.use-case';

describe('UpdateTransactionUseCase', () => {
  let useCase: UpdateTransactionUseCase;
  const mockTransactionRepository = { findById: jest.fn(), update: jest.fn() };
  const mockCategoryRepository = { findById: jest.fn() };

  beforeEach(() => {
    jest.clearAllMocks();
    useCase = new UpdateTransactionUseCase(mockTransactionRepository as any, mockCategoryRepository as any);
  });

  it('Should update the transaction if it belongs to the logged user and the category is valid', async () => {
    const id = 100;
    const userId = 1;
    const dto = { value: 50.0, categoryId: 10, date: '2026-07-10' };

    mockTransactionRepository.findById.mockResolvedValue({ id, userId: 1 });
    mockCategoryRepository.findById.mockResolvedValue({ id: 10, userId: 1 });
    mockTransactionRepository.update.mockResolvedValue({ id, ...dto });

    const result = await useCase.execute(id, userId, dto);
    expect(result.date).toBe('2026-07-10');
  });

  it('Should throw ForbiddenException if the user is not the owner of the transaction', async () => {
    const id = 100;
    const userId = 1;
    const dto = { value: 50.0, categoryId: 10, date: '2026-07-10' };

    mockTransactionRepository.findById.mockResolvedValue({ id, userId: 999 });

    await expect(useCase.execute(id, userId, dto)).rejects.toThrow(ForbiddenException);
  });
});