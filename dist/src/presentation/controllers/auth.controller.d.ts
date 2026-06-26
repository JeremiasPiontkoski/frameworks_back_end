import { LoginUseCase } from "../../application/use-cases/login.use-case";
import { LoginDto } from "../../application/dtos/login.dto";
export declare class AuthController {
    private readonly loginUseCase;
    constructor(loginUseCase: LoginUseCase);
    login(loginDto: LoginDto): Promise<{
        accessToken: string;
    }>;
    validate(req: any): Promise<{
        valid: boolean;
        user: any;
    }>;
}
