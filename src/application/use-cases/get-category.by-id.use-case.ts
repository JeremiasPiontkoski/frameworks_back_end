import { Inject, Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { Category } from '../../domain/entities/category.entity';
import type { ICategoryRepository } from '../../domain/repositories/category.repository.interface';

@Injectable()
export class GetCategoryByIdUseCase {
  constructor(
    @Inject('ICategoryRepository')
    private readonly categoryRepository: ICategoryRepository,
  ) {}

  async execute(id: number, userId: number): Promise<Category> {
    const category = await this.categoryRepository.findById(id);
    
    if (!category) {
      throw new NotFoundException('Categoria não encontrada');
    }

    if (category.userId !== userId) {
      throw new ForbiddenException('Você não tem permissão para visualizar esta categoria');
    }

    return category;
  }
}