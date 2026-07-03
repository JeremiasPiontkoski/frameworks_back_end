import { UpdateCategoryDto } from '../dtos/update-category.dto';
import { Category } from '../../domain/entities/category.entity';
import type { ICategoryRepository } from '../../domain/repositories/category.repository.interface';
export declare class UpdateCategoryUseCase {
    private readonly categoryRepository;
    constructor(categoryRepository: ICategoryRepository);
    execute(id: number, userId: number, dto: UpdateCategoryDto): Promise<Category>;
}
