import { Module } from '@nestjs/common';
import { PrismaService } from './prisma.service';
import { PrismaUserRepository } from './repositories/prisma-user.repository';
import { PrismaCategoryRepository } from './repositories/prisma-category.repository';
import { PrismaTransactionRepository } from './repositories/prisma-transaction.repository';

@Module({
  providers: [
    PrismaService,
    {
      provide: 'IUserRepository',
      useClass: PrismaUserRepository,
    },
    {
      provide: 'ICategoryRepository',
      useClass: PrismaCategoryRepository,
    },
    {
      provide: 'ITransactionRepository',
      useClass: PrismaTransactionRepository,
    }
  ],
  exports: [PrismaService, 'IUserRepository', 'ICategoryRepository', 'ITransactionRepository'],
})
export class PrismaModule {}