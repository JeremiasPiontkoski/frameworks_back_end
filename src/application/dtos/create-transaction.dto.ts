import { IsDateString, IsInt, IsNumber, IsString } from "class-validator";

export class CreateTransactionDto {
    @IsNumber()
    value!: number;

    @IsInt()
    categoryId!: number;

    @IsDateString()
    date!: string; 
}