import { ICategoryRepository } from '../../../../domain/repositories/category.repository.interface';
import { Category } from '../../../../domain/entities/category.entity';
import { PrismaService } from '../prisma.service';
export declare class PrismaCategoryRepository implements ICategoryRepository {
    private readonly prisma;
    constructor(prisma: PrismaService);
    create(userId: number, name: string): Promise<Category>;
    findById(id: number): Promise<Category | null>;
    update(id: number, name: string): Promise<Category>;
    delete(id: number): Promise<void>;
    findAllByUserId(userId: number): Promise<Category[]>;
}
