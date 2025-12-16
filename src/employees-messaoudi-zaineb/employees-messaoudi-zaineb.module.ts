import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EmployeesMessaoudiZainebService } from './employees-messaoudi-zaineb.service';
import { EmployeesMessaoudiZainebController } from './employees-messaoudi-zaineb.controller';
import { EmployeesMessaoudiZaineb } from './entities/employees-messaoudi-zaineb.entity';
import { SalaryMessaoudiZainebGateway } from '../salary-messaoudi-zaineb/salary-messaoudi-zaineb.gateway';

@Module({
  imports: [TypeOrmModule.forFeature([EmployeesMessaoudiZaineb])],
  controllers: [EmployeesMessaoudiZainebController],
  providers: [EmployeesMessaoudiZainebService, SalaryMessaoudiZainebGateway],
})
export class EmployeesMessaoudiZainebModule {}
