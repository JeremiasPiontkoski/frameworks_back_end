import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { JwtService } from '@nestjs/jwt';
import { AppModule } from '../../../src/app.module';
import { PrismaService } from '../../../src/infrastructure/database/prisma/prisma.service';

describe('Transactions - POST /transactions - Caso Triste', () => {
  let app: INestApplication;
  let prisma: PrismaService;
  let jwtService: JwtService;
  let token: string;
  let userId: number;
  let categoryId: number;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();

    prisma = moduleFixture.get<PrismaService>(PrismaService);
    jwtService = moduleFixture.get<JwtService>(JwtService);

    const user = await prisma.user.create({
      data: { name: 'Teste', email: 'teste@gmail.com', password: '123456678' },
    });
    userId = user.id;
    token = jwtService.sign({ id: user.id, email: user.email });

    const category = await prisma.category.create({
      data: { name: 'Teste', userId: user.id },
    });
    categoryId = category.id;
  });

  afterAll(async () => {
    await prisma.category.deleteMany({ where: { userId } });
    await prisma.user.deleteMany({ where: { id: userId } });
    await prisma.$disconnect();
    await app.close();
  });

  it('Should not create a transaction with a value less than or equal to zero', async () => {
    const payload = {
      value: -10.00,
      categoryId: categoryId,
      date: '2026-07-08',
    };

    const response = await request(app.getHttpServer())
      .post('/transactions')
      .set('Authorization', `Bearer ${token}`)
      .send(payload);

    expect(response.status).toBe(400);
    expect(response.body.message).toContain('O valor da transação deve ser maior que zero');
  });
});