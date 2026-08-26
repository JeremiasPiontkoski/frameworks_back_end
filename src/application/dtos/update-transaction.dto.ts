import { IsDateString, IsInt, IsNumber } from 'class-validator';

export class UpdateTransactionDto {
  @IsNumber()
  value!: number;
  
  @IsInt()
  categoryId!: number;

  @IsDateString()
  date!: string;
}
