import { UnauthorizedException } from '@nestjs/common';
import { LoginUseCase } from './login.use-case';
import * as bcrypt from 'bcrypt';

describe('LoginUseCase', () => {
  let useCase: LoginUseCase;
  const mockUserRepository = { findByEmail: jest.fn() };
  const mockJwtService = { sign: jest.fn() };

  beforeEach(() => {
    jest.clearAllMocks();
    useCase = new LoginUseCase(
      mockUserRepository as any,
      mockJwtService as any,
    );
  });

  it('Should authenticate successfully and return an access token', async () => {
    const dto = { email: 'teste@gmail.com', password: '12345678' };
    const hashedPassword = await bcrypt.hash('12345678', 10);

    mockUserRepository.findByEmail.mockResolvedValue({
      id: 1,
      email: dto.email,
      getPassword: () => hashedPassword,
    });
    mockJwtService.sign.mockReturnValue('jwt_token');

    const result = await useCase.execute(dto);

    expect(result).toHaveProperty('accessToken');
    expect(result.accessToken).toBe('jwt_token');
    expect(mockJwtService.sign).toHaveBeenCalledWith({
      id: 1,
      email: dto.email,
    });
  });

  it('Should throw UnauthorizedException if the email is not found', async () => {
    mockUserRepository.findByEmail.mockResolvedValue(null);

    await expect(
      useCase.execute({ email: 'teste@gmail.com', password: '12345678' }),
    ).rejects.toThrow(UnauthorizedException);
  });

  it('Should throw UnauthorizedException if the password is incorrect', async () => {
    const dto = { email: 'teste@gmail.com', password: '12345678' };
    const hashedPassword = await bcrypt.hash('senha_correta', 10);

    mockUserRepository.findByEmail.mockResolvedValue({
      id: 1,
      email: dto.email,
      getPassword: () => hashedPassword,
    });

    await expect(useCase.execute(dto)).rejects.toThrow(UnauthorizedException);
  });
});
