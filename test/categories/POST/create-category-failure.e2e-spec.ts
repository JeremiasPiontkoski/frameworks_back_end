import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { AppModule } from '../../../src/app.module';

describe('Categories - POST /categories - Sad Case', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('Should not allow category creation without a valid JWT token', async () => {
    const payload = {
      name: 'Alimentação Forçada',
    };

    const response = await request(app.getHttpServer())
      .post('/categories')
      .send(payload);

    expect(response.status).toBe(401);
    expect(response.body.message).toContain('Token não fornecido');
  });
});