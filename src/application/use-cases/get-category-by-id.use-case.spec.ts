import { NotFoundException, ForbiddenException } from '@nestjs/common';
import { GetCategoryByIdUseCase } from './get-category.by-id.use-case';

describe('GetCategoryByIdUseCase', () => {
  let useCase: GetCategoryByIdUseCase;
  const mockCategoryRepository = { findById: jest.fn() };

  beforeEach(() => {
    jest.clearAllMocks();
    useCase = new GetCategoryByIdUseCase(mockCategoryRepository as any);
  });

  it('Should return the category if it exists and belongs to the logged user', async () => {
    const categoryId = 5;
    const userId = 1;
    mockCategoryRepository.findById.mockResolvedValue({ id: categoryId, name: 'Lazer', userId });

    const result = await useCase.execute(categoryId, userId);

    expect(result.id).toBe(categoryId);
    expect(result.name).toBe('Lazer');
  });

  it('Should throw NotFoundException if the category is not found', async () => {
    mockCategoryRepository.findById.mockResolvedValue(null);

    await expect(useCase.execute(99, 1)).rejects.toThrow(NotFoundException);
  });

  it('Should throw ForbiddenException if the user is not the owner of the category', async () => {
    mockCategoryRepository.findById.mockResolvedValue({ id: 5, name: 'Lazer', userId: 999 });

    await expect(useCase.execute(5, 1)).rejects.toThrow(ForbiddenException);
  });
});