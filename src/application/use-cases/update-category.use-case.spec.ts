import { NotFoundException, ForbiddenException } from '@nestjs/common';
import { UpdateCategoryUseCase } from './update-category.use-case';

describe('UpdateCategoryUseCase', () => {
  let useCase: UpdateCategoryUseCase;
  const mockCategoryRepository = { findById: jest.fn(), update: jest.fn() };

  beforeEach(() => {
    jest.clearAllMocks();
    useCase = new UpdateCategoryUseCase(mockCategoryRepository as any);
  });

  it('Should update the category if it belongs to the logged user', async () => {
    const categoryId = 10;
    const userId = 1;
    const dto = { name: 'Novo Nome Categoria' };

    mockCategoryRepository.findById.mockResolvedValue({ id: categoryId, userId });
    mockCategoryRepository.update.mockResolvedValue({ id: categoryId, name: dto.name, userId });

    const result = await useCase.execute(categoryId, userId, dto);

    expect(result.name).toBe(dto.name);
    expect(mockCategoryRepository.update).toHaveBeenCalledWith(categoryId, dto.name );
  });

  it('Should throw NotFoundException if the category is not found', async () => {
    mockCategoryRepository.findById.mockResolvedValue(null);

    await expect(useCase.execute(99, 1, { name: 'Teste' })).rejects.toThrow(NotFoundException);
  });

  it('Should throw ForbiddenException if the user is not the owner of the category', async () => {
    mockCategoryRepository.findById.mockResolvedValue({ id: 10, userId: 999 });

    await expect(useCase.execute(10, 1, { name: 'Hack' })).rejects.toThrow(ForbiddenException);
  });
});