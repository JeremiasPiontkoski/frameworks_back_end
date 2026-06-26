import { Body, Controller, Get, Post, Request, UseGuards } from "@nestjs/common";
import { LoginUseCase } from "../../application/use-cases/login.use-case";
import { LoginDto } from "../../application/dtos/login.dto";
import { AuthGuard } from "../../infrastructure/auth/auth.guard";

@Controller('auth')
export class AuthController {
    constructor(
        private readonly loginUseCase: LoginUseCase
    ) {}

    @Post('login')
    async login(@Body() loginDto: LoginDto) {
        return this.loginUseCase.execute(loginDto)
    }

    @UseGuards(AuthGuard)
    @Get('validate')
    async validate(@Request() req: any) {
        return {
            valid: true,
            user: req.user
        };
    }
}