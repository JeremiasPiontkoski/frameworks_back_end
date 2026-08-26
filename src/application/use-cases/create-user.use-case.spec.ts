import { BadRequestException } from '@nestjs/common';
import { CreateUserUseCase } from './create-user.use-case';
import * as bcrypt from 'bcrypt';

describe('CreateUserUseCase', () => {
  let useCase: CreateUserUseCase;
  
  const mockUserRepository = {
    findByEmail: jest.fn(),
    create: jest.fn(),
  };

  beforeEach(() => {
    jest.clearAllMocks();
    useCase = new CreateUserUseCase(mockUserRepository as any);
  });

  it('Should create a user with sucess', async () => {
    const dto = { name: 'teste', email: 'teste@gmail.com', password: '12345678' };
    
    mockUserRepository.findByEmail.mockResolvedValue(null);
    mockUserRepository.create.mockResolvedValue({ id: 1, ...dto, password: 'password_hashed' });

    const result = await useCase.execute(dto);

    expect(result).toHaveProperty('id');
    expect(mockUserRepository.findByEmail).toHaveBeenCalledWith(dto.email);
    expect(mockUserRepository.create).toHaveBeenCalled();
  });

  it('Should thow a BadRequestException if the email is registed', async () => {
    const dto = { name: 'Teste', email: 'teste@gmail.com', password: '12345678' };
    
    mockUserRepository.findByEmail.mockResolvedValue({ id: 1, email: dto.email });

    await expect(useCase.execute(dto)).rejects.toThrow(BadRequestException);
    expect(mockUserRepository.create).not.toHaveBeenCalled();
  });
});