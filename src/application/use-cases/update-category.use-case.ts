import { Inject, Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { UpdateCategoryDto } from '../dtos/update-category.dto';
import { Category } from '../../domain/entities/category.entity';
import type { ICategoryRepository } from '../../domain/repositories/category.repository.interface';

@Injectable()
export class UpdateCategoryUseCase {
  constructor(
    @Inject('ICategoryRepository')
    private readonly categoryRepository: ICategoryRepository,
  ) {}

  async execute(id: number, userId: number, dto: UpdateCategoryDto): Promise<Category> {
    const category = await this.categoryRepository.findById(id);

    if (!category) {
      throw new NotFoundException('Categoria não encontrada');
    }

    if (category.userId !== userId) {
      throw new ForbiddenException('Você não tem permissão para alterar esta categoria');
    }

    return this.categoryRepository.update(id, dto.name);
  }
}