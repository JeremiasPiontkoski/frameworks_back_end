import { Injectable } from '@nestjs/common';
import { IUserRepository } from '../../../../domain/repositories/user.repository.interface';
import { User } from '../../../../domain/entities/user.entity';
import { PrismaService } from '../prisma.service';

@Injectable()
export class PrismaUserRepository implements IUserRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(name: string, email: string, password: string): Promise<User> {
    const newUser = await this.prisma.user.create({
      data: {
        name,
        email,
        password
      },
    });

    return new User(newUser.id, newUser.name, newUser.email, newUser.createdAt, newUser.updatedAt);
  }

  async findByEmail(email: string): Promise<User | null> {
    const user = await this.prisma.user.findUnique({
      where: { email },
    });

    if (!user) return null;

    const newUser = new User(user.id, user.name, user.email, user.createdAt, user.updatedAt);
    newUser.setPassword(user.password)
    
    return newUser
  }
}