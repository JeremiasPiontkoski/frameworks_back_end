import { IsString } from 'class-validator';

export class CreateCategoryDto {
    @IsString({ message: 'O nome é obrigatório' })
    name: string;
}