import { GetAllTransactionsUseCase } from './get-all-transactions.use-case';

describe('GetAllTransactionsUseCase', () => {
  let useCase: GetAllTransactionsUseCase;
  const mockTransactionRepository = { findAllByUserId: jest.fn() };

  beforeEach(() => {
    jest.clearAllMocks();
    useCase = new GetAllTransactionsUseCase(mockTransactionRepository as any);
  });

  it('Should return all transactions', async () => {
    const userId = 1;
    const mockTransactions = [
      { id: 101, value: 5000, userId },
      { id: 102, value: 300, userId },
    ];
    mockTransactionRepository.findAllByUserId.mockResolvedValue(mockTransactions);

    const result = await useCase.execute(userId);

    expect(Array.isArray(result)).toBe(true);
    expect(result.length).toBe(2);
    expect(result[0].value).toBe(5000);
    expect(mockTransactionRepository.findAllByUserId).toHaveBeenCalledWith(userId);
  });
});