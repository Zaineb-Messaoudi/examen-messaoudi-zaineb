import { Test, TestingModule } from '@nestjs/testing';
import { EmployeesMessaoudiZainebController } from './employees-messaoudi-zaineb.controller';
import { EmployeesMessaoudiZainebService } from './employees-messaoudi-zaineb.service';

describe('EmployeesMessaoudiZainebController', () => {
  let controller: EmployeesMessaoudiZainebController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [EmployeesMessaoudiZainebController],
      providers: [EmployeesMessaoudiZainebService],
    }).compile();

    controller = module.get<EmployeesMessaoudiZainebController>(
      EmployeesMessaoudiZainebController,
    );
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
