import { Category } from '../entities/category.entity';
export interface ICategoryRepository {
    create(userId: number, name: string): Promise<Category>;
    findById(id: number): Promise<Category | null>;
    update(id: number, name: string): Promise<Category>;
    delete(id: number): Promise<void>;
    findAllByUserId(userId: number): Promise<Category[]>;
}
