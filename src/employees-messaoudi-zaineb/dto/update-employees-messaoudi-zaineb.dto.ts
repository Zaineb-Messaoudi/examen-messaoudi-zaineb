import { PartialType } from '@nestjs/mapped-types';
import { CreateEmployeesMessaoudiZainebDto } from './create-employees-messaoudi-zaineb.dto';
import { IsNumber, IsOptional, IsString, Max, Min } from 'class-validator';

export class UpdateEmployeesMessaoudiZainebDto extends PartialType(
  CreateEmployeesMessaoudiZainebDto,
) {
  @IsString()
  @IsOptional()
  fullName: string;

  @IsNumber()
  @IsOptional()
  @Min(1)
  @Max(3)
  rank: number;

  @IsNumber()
  @IsOptional()
  salary: number;
}
