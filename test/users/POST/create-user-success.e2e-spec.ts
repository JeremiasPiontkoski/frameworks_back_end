import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { AppModule } from '../../../src/app.module';
import { PrismaService } from '../../../src/infrastructure/database/prisma/prisma.service';

describe('Users - POST /users - Happy Case', () => {
  let app: INestApplication;
  let prisma: PrismaService;
  const testEmail = 'user2@gmail.com';

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();

    prisma = moduleFixture.get<PrismaService>(PrismaService);
  });

  beforeEach(async () => {
    await prisma.user.deleteMany({
      where: { email: testEmail },
    });
  });

  afterEach(async () => {
    await prisma.user.deleteMany({
      where: { email: testEmail },
    });
  });

  afterAll(async () => {
    await prisma.$disconnect();
    await app.close();
  });

  it('Should create a user successfully with valid data', async () => {
    const payload = {
      name: 'Teste',
      email: testEmail,
      password: '12345678',
    };

    const response = await request(app.getHttpServer())
      .post('/users')
      .send(payload);

    expect(response.status).toBe(201);
    expect(response.body).toHaveProperty('id');
    expect(response.body.name).toBe(payload.name);
    expect(response.body.email).toBe(payload.email);
    expect(response.body).not.toHaveProperty('password'); 
  });
});