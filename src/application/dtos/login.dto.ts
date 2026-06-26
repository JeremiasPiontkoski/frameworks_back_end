import { IsString } from 'class-validator';


export class LoginDto {
    @IsString({ message: "Email é obrigatório" })
    email: string;

    @IsString({ message: "Senha é obrigatória" })
    password!: string;
}