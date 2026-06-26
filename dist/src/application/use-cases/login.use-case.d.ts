import { JwtService } from '@nestjs/jwt';
import { LoginDto } from '../dtos/login.dto';
import type { IUserRepository } from '../../domain/repositories/user.repository.interface';
export declare class LoginUseCase {
    private readonly userRepository;
    private readonly jwtService;
    constructor(userRepository: IUserRepository, jwtService: JwtService);
    execute(dto: LoginDto): Promise<{
        accessToken: string;
    }>;
}
