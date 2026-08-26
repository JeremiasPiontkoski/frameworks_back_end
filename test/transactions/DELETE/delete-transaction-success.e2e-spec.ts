import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { JwtService } from '@nestjs/jwt';
import { AppModule } from '../../../src/app.module';
import { PrismaService } from '../../../src/infrastructure/database/prisma/prisma.service';

describe('Transactions - DELETE /transactions/:id - Happy Case', () => {
  let app: INestApplication;
  let prisma: PrismaService;
  let jwtService: JwtService;
  let token: string;
  let userId: number;
  let transactionId: number;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();

    prisma = moduleFixture.get<PrismaService>(PrismaService);
    jwtService = moduleFixture.get<JwtService>(JwtService);

    const user = await prisma.user.create({
      data: { name: 'Teste', email: 'transaction3@gmail.com', password: '12345678' },
    });
    userId = user.id;
    token = jwtService.sign({ id: user.id, email: user.email });

    const category = await prisma.category.create({
      data: { name: 'Teste', userId: user.id },
    });

    const transaction = await prisma.transaction.create({
      data: {
        value: 1200.00,
        categoryId: category.id,
        userId: user.id,
        transactionDate: new Date('2026-07-01'),
      },
    });
    transactionId = transaction.id;
  });

  afterAll(async () => {
    await prisma.transaction.deleteMany({ where: { userId } });
    await prisma.category.deleteMany({ where: { userId } });
    await prisma.user.deleteMany({ where: { id: userId } });
    await prisma.$disconnect();
    await app.close();
  });

  it('Should delete the users own transaction successfully and return 204', async () => {
    const response = await request(app.getHttpServer())
      .delete(`/transactions/${transactionId}`)
      .set('Authorization', `Bearer ${token}`);

    expect(response.status).toBe(204);
    expect(response.body).toEqual({});

    const deletedTx = await prisma.transaction.findUnique({ where: { id: transactionId } });
    expect(deletedTx).toBeNull();
  });
});