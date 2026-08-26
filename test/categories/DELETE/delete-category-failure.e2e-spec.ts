import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { JwtService } from '@nestjs/jwt';
import { AppModule } from '../../../src/app.module';
import { PrismaService } from '../../../src/infrastructure/database/prisma/prisma.service';

describe('Categories - DELETE /categories/:id - Sad Case', () => {
  let app: INestApplication;
  let prisma: PrismaService;
  let jwtService: JwtService;
  let token: string;
  let userId: number;
  let testUserId: number;
  let testCategoryId: number;

  beforeAll(async () => {
    const moduleFixture = await Test.createTestingModule({ imports: [AppModule] }).compile();
    app = moduleFixture.createNestApplication();
    await app.init();

    prisma = moduleFixture.get<PrismaService>(PrismaService);
    jwtService = moduleFixture.get<JwtService>(JwtService);

    const user = await prisma.user.create({ data: { name: 'Teste', email: 'categories@gmail.com', password: '12345678' } });
    userId = user.id;
    token = jwtService.sign({ id: user.id, email: user.email });

    const testUser = await prisma.user.create({ data: { name: 'Teste', email: 'categories2@gmail.com', password: '12345678' } });
    testUserId = testUser.id;

    const category = await prisma.category.create({ data: { name: 'Teste', userId: testUser.id } });
    testCategoryId = category.id;
  });

  afterAll(async () => {
    await prisma.category.deleteMany({ where: { id: testCategoryId } });
    await prisma.user.deleteMany({ where: { id: { in: [userId, testUserId] } } });
    await prisma.$disconnect();
    await app.close();
  });

  it('Should not allow a user to delete another users category', async () => {
    const response = await request(app.getHttpServer())
      .delete(`/categories/${testCategoryId}`)
      .set('Authorization', `Bearer ${token}`);

    expect(response.status).toBe(403);
    expect(response.body.message).toContain('Você não tem permissão para excluir esta categoria');

    const checkCategory = await prisma.category.findUnique({ where: { id: testCategoryId } });
    expect(checkCategory).not.toBeNull();
  });
});