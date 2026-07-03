import { CreateCategoryDto } from '../dtos/create-category.dto';
import { Category } from '../../domain/entities/category.entity';
import type { ICategoryRepository } from '../../domain/repositories/category.repository.interface';
export declare class CreateCategoryUseCase {
    private readonly categoryRepository;
    constructor(categoryRepository: ICategoryRepository);
    execute(userId: number, dto: CreateCategoryDto): Promise<Category>;
}
