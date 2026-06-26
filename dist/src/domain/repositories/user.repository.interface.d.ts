import { User } from '../entities/user.entity';
export interface IUserRepository {
    create(name: string, email: string, password: string): Promise<User>;
    findByEmail(email: string): Promise<User | null>;
}
