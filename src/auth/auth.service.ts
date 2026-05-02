import { Injectable, UnauthorizedException, ConflictException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { UsersService } from '../users/users.service';
import { RegisterAuthDto } from './dto/register-auth.dto';
import { LoginAuthDto } from './dto/login-auth.dto';
import { Role } from '../users/entities/user.entity';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
  ) {}

  async register(registerAuthDto: RegisterAuthDto) {
    const existingUser = await this.usersService.findByUsername(registerAuthDto.username);
    if (existingUser) {
      throw new ConflictException('Username already exists');
    }

    const saltOrRounds = 10;
    const hashedPassword = await bcrypt.hash(registerAuthDto.password, saltOrRounds);

    const userToCreate = {
      nombre: registerAuthDto.nombre,
      username: registerAuthDto.username,
      password: hashedPassword,
      role: Role.USER, // Siempre se fuerza el rol USER
    };

    return this.usersService.create(userToCreate as any);
  }

  async login(loginAuthDto: LoginAuthDto) {
    const user = await this.usersService.findByUsername(loginAuthDto.username);
    
    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const isPasswordValid = await bcrypt.compare(loginAuthDto.password, user.password);

    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const payload = { id: user.id, username: user.username, role: user.role };

    return {
      access_token: this.jwtService.sign(payload),
    };
  }
}
