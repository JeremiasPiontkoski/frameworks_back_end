import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { JwtService } from '@nestjs/jwt';
import { AppModule } from '../../../src/app.module';
import { PrismaService } from '../../../src/infrastructure/database/prisma/prisma.service';

describe('Categories - PUT /categories/:id - Happy Case', () => {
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
      data: {
        name: 'Teste',
        email: 'categories11@gmail.com',
        password: '12345678',
      },
    });

    userId = user.id;
    token = jwtService.sign({ id: user.id, email: user.email });

    const category = await prisma.category.create({
      data: {
        name: 'Nome Antigo',
        userId: user.id,
      },
    });

    categoryId = category.id;
  });

  afterAll(async () => {
    await prisma.category.deleteMany({ where: { userId } });
    await prisma.user.deleteMany({ where: { id: userId } });
    
    await prisma.$disconnect();
    await app.close();
  });

  it('Should update the category name successfully if it belongs to the authenticated user', async () => {
    const payload = {
      name: 'Nome Atualizado',
    };

    const response = await request(app.getHttpServer())
      .put(`/categories/${categoryId}`)
      .set('Authorization', `Bearer ${token}`)
      .send(payload);

    expect(response.status).toBe(200);
    expect(response.body.id).toBe(categoryId);
    expect(response.body.name).toBe(payload.name);
  });
});