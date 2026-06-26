import { IUserRepository } from '../../../../domain/repositories/user.repository.interface';
import { User } from '../../../../domain/entities/user.entity';
import { PrismaService } from '../prisma.service';
export declare class PrismaUserRepository implements IUserRepository {
    private readonly prisma;
    constructor(prisma: PrismaService);
    create(name: string, email: string, password: string): Promise<User>;
    findByEmail(email: string): Promise<User | null>;
}
