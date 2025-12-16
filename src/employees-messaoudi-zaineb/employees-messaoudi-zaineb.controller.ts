import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  Put,
} from '@nestjs/common';
import { EmployeesMessaoudiZainebService } from './employees-messaoudi-zaineb.service';
import { CreateEmployeesMessaoudiZainebDto } from './dto/create-employees-messaoudi-zaineb.dto';
import { UpdateEmployeesMessaoudiZainebDto } from './dto/update-employees-messaoudi-zaineb.dto';
import { ObjectId } from 'mongodb';
import { EmployeesMessaoudiZaineb } from './entities/employees-messaoudi-zaineb.entity';
import { IncreaseSalaryDto } from './dto/IncreaseSalaryDto-messaoudi-zaineb.dto';

@Controller('employees')
export class EmployeesMessaoudiZainebController {
  constructor(
    private readonly employeesMessaoudiZainebService: EmployeesMessaoudiZainebService,
  ) {}

  @Post('/AddEmploye')
  create(@Body() data: CreateEmployeesMessaoudiZainebDto) {

    return this.employeesMessaoudiZainebService.create(
      data.fullName,
      data.rank,
      data.salary,
    );
  }

  @Get('/ShowEmployees')
  findAll(): Promise<EmployeesMessaoudiZaineb[]> {
    return this.employeesMessaoudiZainebService.findAll();
  }

  @Get('/ShowEmploye/:id')
  findOne(@Param('id') id: ObjectId) {
    return this.employeesMessaoudiZainebService.findOne(id);
  }

  @Put('/updateEmploye/:id')
  update(
    @Param('id') id: ObjectId,
    @Body()
    attrs: UpdateEmployeesMessaoudiZainebDto,
  ) {
    return this.employeesMessaoudiZainebService.update(id, attrs);
  }

  @Delete('/DeleteEmploye/:id')
  remove(@Param('id') id: ObjectId) {
    this.employeesMessaoudiZainebService.remove(id);
    return { message: 'Utilisateur supprimé avec succès' };
  }

  @Get('/searchByName/:fullName')
  async findByName(
    @Param('fullName') fullName: string,
  ): Promise<EmployeesMessaoudiZaineb> {
    return this.employeesMessaoudiZainebService.findOneByName(fullName);
  }

  @Post('/increaseSalary/:id')
  async increaseSalary(
    @Param('id') id: ObjectId,
    @Body() body: IncreaseSalaryDto,
  ) {
    const { percentage } = body;
    return this.employeesMessaoudiZainebService.increaseSalary(id, percentage);
  }

  @Get('/aboveAverage')
  async getAboveAverageSalary() {
    return this.employeesMessaoudiZainebService.findAboveAverageSalary();
  }

  @Get('/rank/:numRank')
  async findByRank(@Param('numRank') numRank: number) {
    return this.employeesMessaoudiZainebService.findByRank(numRank);
  }
}
