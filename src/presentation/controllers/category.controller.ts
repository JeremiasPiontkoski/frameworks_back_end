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
import { CreateCategoryUseCase } from '../../application/use-cases/create-category.use-case';
import { CreateCategoryDto } from '../../application/dtos/create-category.dto';
import { AuthGuard } from '../../infrastructure/auth/auth.guard';
import { UpdateCategoryDto } from '../../application/dtos/update-category.dto';
import { UpdateCategoryUseCase } from '../../application/use-cases/update-category.use-case';
import { DeleteCategoryUseCase } from '../../application/use-cases/delete-category.use-case';
import { GetCategoryByIdUseCase } from '../../application/use-cases/get-category.by-id.use-case';
import { ListCategoriesUseCase } from '../../application/use-cases/list-categories.use-case';

@Controller('categories')
@UseGuards(AuthGuard)
export class CategoryController {
  constructor(
    private readonly createCategoryUseCase: CreateCategoryUseCase,
    private readonly updateCategoryUseCase: UpdateCategoryUseCase,
    private readonly deleteCategoryUseCase: DeleteCategoryUseCase,
    private readonly getCategoryByIdUseCase: GetCategoryByIdUseCase,
    private readonly listCategoriesUseCase: ListCategoriesUseCase
  ) {}

  @Post()
  async create(
    @Body() createCategoryDto: CreateCategoryDto,
    @Request() req: any,
  ) {
    const userId = req.user.id;

    return this.createCategoryUseCase.execute(userId, createCategoryDto);
  }

  @Put(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateCategoryDto: UpdateCategoryDto,
    @Request() req: any,
  ) {
    const userId = req.user.id;
    return this.updateCategoryUseCase.execute(id, userId, updateCategoryDto);
  }

  @Delete(':id')
  @HttpCode(204)
  async delete(@Param('id', ParseIntPipe) id: number, @Request() req: any) {
    const userId = req.user.id;
    await this.deleteCategoryUseCase.execute(id, userId);
  }

  @Get()
  async findAll(@Request() req: any) {
    const userId = req.user.id;
    return this.listCategoriesUseCase.execute(userId);
  }

  @Get(':id')
  async getById(@Param('id', ParseIntPipe) id: number, @Request() req: any) {
    const userId = req.user.id;
    return this.getCategoryByIdUseCase.execute(id, userId);
  }
}
