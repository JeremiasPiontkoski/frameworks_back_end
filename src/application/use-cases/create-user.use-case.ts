import { Inject, Injectable, BadRequestException } from '@nestjs/common';
import { CreateUserDto } from '../dtos/create-user.dto';
import { User } from '../../domain/entities/user.entity';
import type { IUserRepository } from '../../domain/repositories/user.repository.interface';
import * as bcrypt from 'bcrypt';

@Injectable()
export class CreateUserUseCase {
  constructor(
    @Inject('IUserRepository')
    private readonly userRepository: IUserRepository,
  ) {}

  async execute(dto: CreateUserDto): Promise<User> {
    const emailExists = await this.userRepository.findByEmail(dto.email);

    if (emailExists) {
      throw new BadRequestException('Email já cadastrado');
    }

    const password = await bcrypt.hash(dto.password, 10);

    return this.userRepository.create(dto.name, dto.email, password);
  }
}