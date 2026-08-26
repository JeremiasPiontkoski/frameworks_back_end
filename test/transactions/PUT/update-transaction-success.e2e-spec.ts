import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { JwtService } from '@nestjs/jwt';
import { AppModule } from '../../../src/app.module';
import { PrismaService } from '../../../src/infrastructure/database/prisma/prisma.service';

describe('Transactions - PUT /transactions/:id - Caso Feliz', () => {
  let app: INestApplication;
  let prisma: PrismaService;
  let jwtService: JwtService;
  let token: string;
  let userId: number;
  let categoryId: number;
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
      data: { name: 'Teste', email: 'transaction12@gmail.com', password: '12345678' },
    });
    userId = user.id;
    token = jwtService.sign({ id: user.id, email: user.email });

    const category = await prisma.category.create({
      data: { name: 'Teste', userId: user.id },
    });
    categoryId = category.id;

    const transaction = await prisma.transaction.create({
      data: {
        value: 30.00,
        categoryId: category.id,
        userId: user.id,
        transactionDate: new Date('2026-01-01'),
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

  it('Should update all transaction data successfully', async () => {
    const payload = {
      value: 55.50,
      categoryId: categoryId,
      date: '2026-07-08',
    };

    const response = await request(app.getHttpServer())
      .put(`/transactions/${transactionId}`)
      .set('Authorization', `Bearer ${token}`)
      .send(payload);

    expect(response.status).toBe(200);
    expect(response.body.value).toBe(payload.value);
    expect(new Date(response.body.date).toISOString()).toContain('2026-07-08');
  });
});