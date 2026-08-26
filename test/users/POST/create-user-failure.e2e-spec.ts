import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { AppModule } from '../../../src/app.module';
import { PrismaService } from '../../../src/infrastructure/database/prisma/prisma.service';

describe('Users - POST /auth/register - Sad Case', () => {
  let app: INestApplication;
  let prisma: PrismaService;
  const uniqueEmail = 'user@gmail.com';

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
      where: { email: uniqueEmail },
    });
    
    await request(app.getHttpServer())
      .post('/users')
      .send({ name: 'Existente', email: uniqueEmail, password: '123' });
  });

  afterEach(async () => {
    await prisma.user.deleteMany({
      where: { email: uniqueEmail },
    });
  });

  afterAll(async () => {
    await prisma.$disconnect();
    await app.close();
  });

  it('Should not register a user if the email is already registered', async () => {
    const duplicatePayload = {
      name: 'Teste',
      email: uniqueEmail,
      password: '12345678',
    };

    const response = await request(app.getHttpServer())
      .post('/users')
      .send(duplicatePayload);

    expect(response.status).toBe(400); 
    expect(response.body.message).toContain('Email já cadastrado'); 
  });
});