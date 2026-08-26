import { NotFoundException, ForbiddenException } from '@nestjs/common';
import { GetTransactionByIdUseCase } from './get-transaction-by-id.use-case';

describe('GetTransactionByIdUseCase', () => {
  let useCase: GetTransactionByIdUseCase;
  const mockTransactionRepository = { findById: jest.fn() };

  beforeEach(() => {
    jest.clearAllMocks();
    useCase = new GetTransactionByIdUseCase(mockTransactionRepository as any);
  });

  it('Should return the transaction if it exists and belongs to the logged user', async () => {
    const transactionId = 50;
    const userId = 2;
    mockTransactionRepository.findById.mockResolvedValue({ id: transactionId, value: 25, userId });

    const result = await useCase.execute(transactionId, userId);

    expect(result.id).toBe(transactionId);
    expect(result.value).toBe(25);
  });

  it('Should throw NotFoundException if the transaction is not found', async () => {
    mockTransactionRepository.findById.mockResolvedValue(null);

    await expect(useCase.execute(99, 2)).rejects.toThrow(NotFoundException);
  });

  it('Should throw ForbiddenException if the user is not the owner of the transaction', async () => {
    mockTransactionRepository.findById.mockResolvedValue({ id: 50, userId: 999 });

    await expect(useCase.execute(50, 2)).rejects.toThrow(ForbiddenException);
  });
});