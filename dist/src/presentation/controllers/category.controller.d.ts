import { CreateCategoryUseCase } from '../../application/use-cases/create-category.use-case';
import { CreateCategoryDto } from '../../application/dtos/create-category.dto';
import { UpdateCategoryDto } from '../../application/dtos/update-category.dto';
import { UpdateCategoryUseCase } from '../../application/use-cases/update-category.use-case';
import { DeleteCategoryUseCase } from '../../application/use-cases/delete-category.use-case';
import { GetCategoryByIdUseCase } from '../../application/use-cases/get-category.by-id.use-case';
import { ListCategoriesUseCase } from '../../application/use-cases/list-categories.use-case';
export declare class CategoryController {
    private readonly createCategoryUseCase;
    private readonly updateCategoryUseCase;
    private readonly deleteCategoryUseCase;
    private readonly getCategoryByIdUseCase;
    private readonly listCategoriesUseCase;
    constructor(createCategoryUseCase: CreateCategoryUseCase, updateCategoryUseCase: UpdateCategoryUseCase, deleteCategoryUseCase: DeleteCategoryUseCase, getCategoryByIdUseCase: GetCategoryByIdUseCase, listCategoriesUseCase: ListCategoriesUseCase);
    create(createCategoryDto: CreateCategoryDto, req: any): Promise<import("../../domain/entities/category.entity").Category>;
    update(id: number, updateCategoryDto: UpdateCategoryDto, req: any): Promise<import("../../domain/entities/category.entity").Category>;
    delete(id: number, req: any): Promise<void>;
    findAll(req: any): Promise<import("../../domain/entities/category.entity").Category[]>;
    getById(id: number, req: any): Promise<import("../../domain/entities/category.entity").Category>;
}
