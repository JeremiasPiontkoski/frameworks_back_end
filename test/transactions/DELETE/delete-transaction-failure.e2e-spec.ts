import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { JwtService } from '@nestjs/jwt';
import { AppModule } from '../../../src/app.module';
import { PrismaService } from '../../../src/infrastructure/database/prisma/prisma.service';

describe('Transactions - DELETE /transactions/:id - Bad Case', () => {
  let app: INestApplication;
  let prisma: PrismaService;
  let jwtService: JwtService;
  let token: string;
  let userId: number;
  let testeUserId: number;
  let testeTransactionId: number;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();

    prisma = moduleFixture.get<PrismaService>(PrismaService);
    jwtService = moduleFixture.get<JwtService>(JwtService);

    const hacker = await prisma.user.create({
      data: { name: 'Teste', email: 'transaction1@gmail.com', password: '12345678' },
    });
    userId = hacker.id;
    token = jwtService.sign({ id: hacker.id, email: hacker.email });

    const victim = await prisma.user.create({
      data: { name: 'Teste', email: 'transaction2@gmail.com', password: '12345678' },
    });
    testeUserId = victim.id;

    const victimCategory = await prisma.category.create({
      data: { name: 'Teste2', userId: victim.id },
    });

    const transaction = await prisma.transaction.create({
      data: {
        value: 500.00,
        categoryId: victimCategory.id,
        userId: victim.id,
        transactionDate: new Date('2026-07-01'),
      },
    });
    testeTransactionId = transaction.id;
  });

  afterAll(async () => {
    await prisma.transaction.deleteMany({ where: { userId: { in: [userId, testeUserId] } } });
    await prisma.category.deleteMany({ where: { userId: { in: [userId, testeUserId] } } });
    await prisma.user.deleteMany({ where: { id: { in: [userId, testeUserId] } } });
    await prisma.$disconnect();
    await app.close();
  });

  it('Should not allow a user to delete another users transaction', async () => {
    const response = await request(app.getHttpServer())
      .delete(`/transactions/${testeTransactionId}`)
      .set('Authorization', `Bearer ${token}`);

    expect(response.status).toBe(403);
    expect(response.body.message).toContain('Transação inválida');

    const transactionCheck = await prisma.transaction.findUnique({ where: { id: testeTransactionId } });
    expect(transactionCheck).not.toBeNull();
  });
});