import { IsNumber, Min } from 'class-validator';

export class IncreaseSalaryDto {
  @IsNumber()
  @Min(0, { message: 'Le pourcentage doit être supérieur ou égal à 0' })
  percentage: number;
}
