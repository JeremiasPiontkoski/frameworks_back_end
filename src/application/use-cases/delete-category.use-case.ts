import { Inject, Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import type { ICategoryRepository } from '../../domain/repositories/category.repository.interface';

@Injectable()
export class DeleteCategoryUseCase {
  constructor(
    @Inject('ICategoryRepository')
    private readonly categoryRepository: ICategoryRepository,
  ) {}

  async execute(id: number, userId: number): Promise<void> {
    const category = await this.categoryRepository.findById(id);

    if (!category) {
      throw new NotFoundException('Categoria não encontrada');
    }

    if (category.userId !== userId) {
      throw new ForbiddenException('Você não tem permissão para excluir esta categoria');
    }

    await this.categoryRepository.delete(id);
  }
}