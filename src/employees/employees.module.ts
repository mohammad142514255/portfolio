import { Module } from '@nestjs/common';
import { EmployeesService } from './employees.service';
import { EmployeesController } from './employees.controller';
import { DatabaseService } from 'prisma/database.service';
import { MyLoggerModule } from 'src/my-logger/my-logger.module';

@Module({
  imports:[MyLoggerModule],
  controllers: [EmployeesController],
  providers: [EmployeesService,DatabaseService],
})
export class EmployeesModule {}
