import { Injectable } from '@nestjs/common';
import { ICategoryRepository } from '../../../../domain/repositories/category.repository.interface';
import { Category } from '../../../../domain/entities/category.entity';
import { PrismaService } from '../prisma.service';

@Injectable()
export class PrismaCategoryRepository implements ICategoryRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(userId: number, name: string): Promise<Category> {
    const created = await this.prisma.category.create({
      data: {
        userId,
        name,
      },
    });

    return new Category(
      created.id,
      created.userId,
      created.name,
      created.createdAt,
      created.updatedAt,
    );
  }

  async findById(id: number): Promise<Category | null> {
    const category = await this.prisma.category.findUnique({
      where: { id },
    });

    if (!category) return null;

    return new Category(
      category.id,
      category.userId,
      category.name,
      category.createdAt,
      category.updatedAt,
    );
  }

  async update(id: number, name: string): Promise<Category> {
    const updated = await this.prisma.category.update({
      where: { id },
      data: { name },
    });

    return new Category(
      updated.id,
      updated.userId,
      updated.name,
      updated.createdAt,
      updated.updatedAt,
    );
  }

  async delete(id: number): Promise<void> {
    await this.prisma.category.delete({
      where: { id },
    });
  }

  async findAllByUserId(userId: number): Promise<Category[]> {
    const categories = await this.prisma.category.findMany({
      where: {
        userId: userId,
      },
      orderBy: {
        name: 'asc',
      },
    });

    return categories.map(
      (cat) =>
        new Category(
          cat.id,
          cat.userId,
          cat.name,
          cat.createdAt,
          cat.updatedAt,
        ),
    );
  }
}
