import { CreateCategoryUseCase } from './create-category.use-case';

describe('CreateCategoryUseCase', () => {
  let useCase: CreateCategoryUseCase;
  const mockCategoryRepository = { create: jest.fn() };

  beforeEach(() => {
    jest.clearAllMocks();
    useCase = new CreateCategoryUseCase(mockCategoryRepository as any);
  });

  it('Should create a category', async () => {
    const userId = 1;
    const dto = { name: 'Investimentos' };
    mockCategoryRepository.create.mockResolvedValue({ id: 10, name: dto.name, userId });

    const result = await useCase.execute(userId, dto);

    expect(result).toHaveProperty('id');
    expect(result.name).toBe(dto.name);
    expect(result.userId).toBe(userId);
    expect(mockCategoryRepository.create).toHaveBeenCalledWith(userId, dto.name);
  });
});