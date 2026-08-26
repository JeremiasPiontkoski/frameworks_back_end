import {
  Body,
  Controller,
  Post,
  UseGuards,
  Request,
  Put,
  Param,
  ParseIntPipe,
  Delete,
  HttpCode,
  Get,
} from '@nestjs/common';
import { CreateTransactionUseCase } from '../../application/use-cases/create-transaction.use-case';
import { CreateTransactionDto } from '../../application/dtos/create-transaction.dto';
import { AuthGuard } from '../../infrastructure/auth/auth.guard';
import { UpdateTransactionDto } from '../../application/dtos/update-transaction.dto';
import { UpdateTransactionUseCase } from '../../application/use-cases/update-trasaction.use-case';
import { DeleteTransactionUseCase } from '../../application/use-cases/delete-transaction.use-case';
import { GetTransactionByIdUseCase } from '../../application/use-cases/get-transaction-by-id.use-case';
import { GetAllTransactionsUseCase } from '../../application/use-cases/get-all-transactions.use-case';

@Controller('transactions')
@UseGuards(AuthGuard)
export class TransactionController {
  constructor(
    private readonly createTransactionUseCase: CreateTransactionUseCase,
    private readonly updateTransactionUseCase: UpdateTransactionUseCase,
    private readonly deleteTransactionUseCase: DeleteTransactionUseCase,
    private readonly getTransactionByIdUseCase: GetTransactionByIdUseCase,
    private readonly getAllTransactionsUseCase: GetAllTransactionsUseCase,
  ) {}

  @Post()
  async create(
    @Body() createTransactionDto: CreateTransactionDto,
    @Request() req: any,
  ) {
    const userId = req.user.id;
    return this.createTransactionUseCase.execute(userId, createTransactionDto);
  }

  @Put(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateTransactionDto: UpdateTransactionDto,
    @Request() req: any,
  ) {
    const userId = req.user.id;
    return this.updateTransactionUseCase.execute(
      id,
      userId,
      updateTransactionDto,
    );
  }

  @Delete(':id')
  @HttpCode(204)
  async delete(@Param('id', ParseIntPipe) id: number, @Request() req: any) {
    const userId = req.user.id;
    await this.deleteTransactionUseCase.execute(id, userId);
  }

  @Get()
  async findAll(@Request() req: any) {
    const userId = req.user.id;
    return this.getAllTransactionsUseCase.execute(userId);
  }

  @Get(':id')
  async getById(@Param('id', ParseIntPipe) id: number, @Request() req: any) {
    const userId = req.user.id;
    return this.getTransactionByIdUseCase.execute(id, userId);
  }
}
