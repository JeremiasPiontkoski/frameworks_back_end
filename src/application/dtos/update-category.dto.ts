import { IsString } from 'class-validator';

export class UpdateCategoryDto {
    @IsString({ message: 'O nome é obrigatório' })
    name: string;
}