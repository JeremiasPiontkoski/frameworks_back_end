import { ForbiddenException, NotFoundException } from '@nestjs/common';
import { DeleteTransactionUseCase } from './delete-transaction.use-case';

describe('DeleteTransactionUseCase', () => {
  let useCase: DeleteTransactionUseCase;
  const mockTransactionRepository = { findById: jest.fn(), delete: jest.fn() };

  beforeEach(() => {
    jest.clearAllMocks();
    useCase = new DeleteTransactionUseCase(mockTransactionRepository as any);
  });

  it('Should delete with sucess', async () => {
    mockTransactionRepository.findById.mockResolvedValue({ id: 50, userId: 1 });
    
    await useCase.execute(50, 1);
    
    expect(mockTransactionRepository.delete).toHaveBeenCalledWith(50);
  });

  it('Should not delete if transaction dont exists', async () => {
    mockTransactionRepository.findById.mockResolvedValue(null);

    await expect(useCase.execute(50, 1)).rejects.toThrow(NotFoundException);
  });
});