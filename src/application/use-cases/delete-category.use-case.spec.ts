import { ForbiddenException, NotFoundException } from '@nestjs/common';
import { DeleteCategoryUseCase } from './delete-category.use-case';

describe('DeleteCategoryUseCase', () => {
  let useCase: DeleteCategoryUseCase;
  const mockCategoryRepository = { findById: jest.fn(), delete: jest.fn() };

  beforeEach(() => {
    jest.clearAllMocks();
    useCase = new DeleteCategoryUseCase(mockCategoryRepository as any);
  });

  it('Should delete a category', async () => {
    mockCategoryRepository.findById.mockResolvedValue({ id: 10, userId: 2 });

    await useCase.execute(10, 2);

    expect(mockCategoryRepository.delete).toHaveBeenCalledWith(10);
  });

  it('Should dont delete a category if user is not the owner', async () => {
    mockCategoryRepository.findById.mockResolvedValue({ id: 10, userId: 555 });

    await expect(useCase.execute(10, 2)).rejects.toThrow(ForbiddenException);
  });
});