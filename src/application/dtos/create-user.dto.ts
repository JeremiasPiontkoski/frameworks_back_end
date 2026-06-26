import { IsEmail, IsString, MinLength } from 'class-validator';

export class CreateUserDto {
  @IsString({ message: 'O nome é obrigatório' })
  name: string;

  @IsEmail({}, { message: 'Email inválido' })
  email: string;

  @IsString({ message: 'A senha é obrigatória' })
  @MinLength(6, { message: 'A Senha deve ter no mínimo 8 caracteres' })
  password: string;
}