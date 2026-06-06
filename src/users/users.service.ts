import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { User } from './users.entity';
import { CreateUserDto } from './dto/create-user.dto';

@Injectable()
export class UsersService {
    constructor(
        @InjectRepository(User)
        private readonly userRepository: Repository<User>,
    ) {}

    async create(data: CreateUserDto) {
        const user = this.userRepository.create(data);
        return this.userRepository.save(user);
    }

    async findAll() {
        return this.userRepository.find({
            select: {
                id_user: true,
                name: true,
                email: true,
                role: true,
                active: true,
                created_at: true,
            },
        });
    }

    async findByEmail(email: string) {
        return this.userRepository.findOne({ where: { email } });
    }

    async findById(id_user: number) {
        const user = await this.userRepository.findOne({
            where: { id_user },
            select: {
                id_user: true,
                name: true,
                email: true,
                role: true,
                profile_image: true,
                active: true,
            },
        });

        if (!user) {
        throw new NotFoundException('Usuario no encontrado');
        }

        return user;
    }
}