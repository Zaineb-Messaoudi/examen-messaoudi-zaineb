import { IsNumber, IsString, Max, Min } from 'class-validator';

export class CreateEmployeesMessaoudiZainebDto {
  @IsString()
  fullName: string;

  @IsNumber()
  @Min(1)
  @Max(3)
  rank: number;

  @IsNumber()
  salary: number;
}
