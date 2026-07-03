import type { ICategoryRepository } from '../../domain/repositories/category.repository.interface';
export declare class DeleteCategoryUseCase {
    private readonly categoryRepository;
    constructor(categoryRepository: ICategoryRepository);
    execute(id: number, userId: number): Promise<void>;
}
