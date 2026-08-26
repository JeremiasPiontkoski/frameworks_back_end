import { ListCategoriesUseCase } from "./list-categories.use-case";

describe('GetAllCategoriesUseCase', () => {
  let useCase: ListCategoriesUseCase;
  const mockCategoryRepository = { findAllByUserId: jest.fn() };

  beforeEach(() => {
    jest.clearAllMocks();
    useCase = new ListCategoriesUseCase(mockCategoryRepository as any);
  });

  it('Should return only the categories that belong to the logged user', async () => {
    const userId = 3;
    mockCategoryRepository.findAllByUserId.mockResolvedValue([
      { id: 1, name: 'Alimentação', userId },
      { id: 2, name: 'Saúde', userId },
    ]);

    const result = await useCase.execute(userId);

    expect(result.length).toBe(2);
    expect(result[0].userId).toBe(userId);
    expect(mockCategoryRepository.findAllByUserId).toHaveBeenCalledWith(userId);
  });
});