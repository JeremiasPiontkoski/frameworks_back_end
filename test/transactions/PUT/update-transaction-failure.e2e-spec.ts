import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { JwtService } from '@nestjs/jwt';
import { AppModule } from '../../../src/app.module';
import { PrismaService } from '../../../src/infrastructure/database/prisma/prisma.service';

describe('Transactions - PUT /transactions/:id - Caso Triste', () => {
  let app: INestApplication;
  let prisma: PrismaService;
  let jwtService: JwtService;
  let token: string;
  let userId: number;
  let victimUserId: number;
  let transactionId: number;
  let hackerCategoryId: number;
  let victimCategoryId: number;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();

    prisma = moduleFixture.get<PrismaService>(PrismaService);
    jwtService = moduleFixture.get<JwtService>(JwtService);

    const hacker = await prisma.user.create({
      data: { name: 'Teste', email: 'transaction10@gmail.com', password: '12345678' },
    });
    userId = hacker.id;
    token = jwtService.sign({ id: hacker.id, email: hacker.email });

    const hackerCategory = await prisma.category.create({
      data: { name: 'Teste', userId: hacker.id },
    });
    hackerCategoryId = hackerCategory.id;

    const transaction = await prisma.transaction.create({
      data: {
        value: 10.00,
        categoryId: hackerCategory.id,
        userId: hacker.id,
        transactionDate: new Date('2026-07-08'),
      },
    });
    transactionId = transaction.id;

    const victim = await prisma.user.create({
      data: { name: 'Teste', email: 'transaction11@gmail.com', password: '12345678' },
    });
    victimUserId = victim.id;

    const victimCategory = await prisma.category.create({
      data: { name: 'Teste', userId: victim.id },
    });
    victimCategoryId = victimCategory.id;
  });

  afterAll(async () => {
    await prisma.transaction.deleteMany({ where: { userId: { in: [userId, victimUserId] } } });
    await prisma.category.deleteMany({ where: { userId: { in: [userId, victimUserId] } } });
    await prisma.user.deleteMany({ where: { id: { in: [userId, victimUserId] } } });
    await prisma.$disconnect();
    await app.close();
  });

  it('Should not allow updating a transaction using another users category', async () => {
    const payload = {
      value: 100.00,
      categoryId: victimCategoryId,
      date: '2026-07-08',
    };

    const response = await request(app.getHttpServer())
      .put(`/transactions/${transactionId}`)
      .set('Authorization', `Bearer ${token}`)
      .send(payload);

    expect(response.status).toBe(403);
    expect(response.body.message).toContain('Categoria indisponível');
  });
});