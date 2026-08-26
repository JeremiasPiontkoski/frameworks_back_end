import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { JwtService } from '@nestjs/jwt';
import { AppModule } from '../../../src/app.module';
import { PrismaService } from '../../../src/infrastructure/database/prisma/prisma.service';

describe('Transactions - GET /transactions - Happy Case', () => {
  let app: INestApplication;
  let prisma: PrismaService;
  let jwtService: JwtService;
  let token: string;
  let userId: number;
  let intruderUserId: number;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();

    prisma = moduleFixture.get<PrismaService>(PrismaService);
    jwtService = moduleFixture.get<JwtService>(JwtService);

    const user = await prisma.user.create({
      data: {
        name: 'Teste',
        email: 'transaction5@gmail.com',
        password: '12345678',
      },
    });
    userId = user.id;
    token = jwtService.sign({ id: user.id, email: user.email });

    const category = await prisma.category.create({
      data: { name: 'Teste', userId: user.id },
    });

    await prisma.transaction.createMany({
      data: [
        {
          value: 10.0,
          categoryId: category.id,
          userId: user.id,
          transactionDate: new Date(),
        },
        {
          value: 20.0,
          categoryId: category.id,
          userId: user.id,
          transactionDate: new Date(),
        },
      ],
    });

    const intruder = await prisma.user.create({
      data: {
        name: 'Teste',
        email: 'transaction4@gmail.com',
        password: '12345678',
      },
    });
    intruderUserId = intruder.id;
    const intruderCategory = await prisma.category.create({
      data: { name: 'Teste', userId: intruder.id },
    });
    await prisma.transaction.create({
      data: {
        value: 999.0,
        categoryId: intruderCategory.id,
        userId: intruder.id,
        transactionDate: new Date(),
      },
    });
  });

  afterAll(async () => {
    await prisma.transaction.deleteMany({
      where: { userId: { in: [userId, intruderUserId] } },
    });
    await prisma.category.deleteMany({
      where: { userId: { in: [userId, intruderUserId] } },
    });
    await prisma.user.deleteMany({
      where: { id: { in: [userId, intruderUserId] } },
    });
    await prisma.$disconnect();
    await app.close();
  });

  it('Should return only the transactions that belong to the authenticated user', async () => {
    const response = await request(app.getHttpServer())
      .get('/transactions')
      .set('Authorization', `Bearer ${token}`);

    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
    expect(response.body.length).toBe(2);
  });
});
