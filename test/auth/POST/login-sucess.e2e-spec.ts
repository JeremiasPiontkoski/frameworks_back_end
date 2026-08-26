import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import * as bcrypt from 'bcrypt';
import { AppModule } from '../../../src/app.module';
import { PrismaService } from '../../../src/infrastructure/database/prisma/prisma.service';

describe('Users - POST /auth/login - Happy Case', () => {
  let app: INestApplication;
  let prisma: PrismaService;
  const emailValido = 'auth2@gmail.com';
  const senhaValida = '12345678';

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();

    prisma = moduleFixture.get<PrismaService>(PrismaService);
  });

  beforeEach(async () => {
    await prisma.user.deleteMany({ where: { email: emailValido } });

    const passwordHash = await bcrypt.hash(senhaValida, 10);
    await prisma.user.create({
      data: {
        name: 'Teste',
        email: emailValido,
        password: passwordHash,
      },
    });
  });

  afterEach(async () => {
    await prisma.user.deleteMany({ where: { email: emailValido } });
  });

  afterAll(async () => {
    await prisma.$disconnect();
    await app.close();
  });

  it('Should login successfully and return a JWT access token', async () => {
    const payload = {
      email: emailValido,
      password: senhaValida,
    };

    const response = await request(app.getHttpServer())
      .post('/auth/login')
      .send(payload);

    expect(response.status).toBe(201);
    expect(response.body).toHaveProperty('accessToken');
    expect(typeof response.body.accessToken).toBe('string');
  });
});