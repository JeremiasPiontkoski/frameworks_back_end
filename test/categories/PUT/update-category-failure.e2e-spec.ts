import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { JwtService } from '@nestjs/jwt';
import { AppModule } from '../../../src/app.module';
import { PrismaService } from '../../../src/infrastructure/database/prisma/prisma.service';

describe('Categories - PUT /categories/:id - Sad Case', () => {
  let app: INestApplication;
  let prisma: PrismaService;
  let jwtService: JwtService;
  
  let token: string;
  let userId: number;
  let testeCategoryId: number;
  let testeUserId: number;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();

    prisma = moduleFixture.get<PrismaService>(PrismaService);
    jwtService = moduleFixture.get<JwtService>(JwtService);

    const victim = await prisma.user.create({
      data: { name: 'Teste', email: 'categories9@gmail.com', password: '12345678' },
    });
    testeUserId = victim.id;

    const category = await prisma.category.create({
      data: { name: 'Categoria Privada', userId: victim.id },
    });
    testeCategoryId = category.id;

    const user = await prisma.user.create({
      data: { name: 'Teste', email: 'categories10@gmail.com', password: '12345678' },
    });
    userId = user.id;
    token = jwtService.sign({ id: user.id, email: user.email });
  });

  afterAll(async () => {
    await prisma.category.deleteMany({ where: { id: testeCategoryId } });
    await prisma.user.deleteMany({ where: { id: { in: [testeUserId, userId] } } });
    
    await prisma.$disconnect();
    await app.close();
  });

  it('Should not allow a user to update another users category', async () => {
    const payload = {
      name: 'Tentativa de Invasao',
    };

    const response = await request(app.getHttpServer())
      .put(`/categories/${testeCategoryId}`)
      .set('Authorization', `Bearer ${token}`)
      .send(payload);

    expect(response.status).toBe(403);
    expect(response.body.message).toContain('Você não tem permissão para alterar esta categoria');
  });
});