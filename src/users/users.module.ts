import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { JwtStrategy } from 'src/auth/jwt.strategy';
import { JwtAuthGuard } from 'src/auth/jwt.guard';

@Module({
  controllers: [UsersController],
  providers: [UsersService,JwtStrategy,JwtAuthGuard,],
})
export class UsersModule {}
