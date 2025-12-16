import { Test, TestingModule } from '@nestjs/testing';
import { EmployeesMessaoudiZainebService } from './employees-messaoudi-zaineb.service';

describe('EmployeesMessaoudiZainebService', () => {
  let service: EmployeesMessaoudiZainebService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [EmployeesMessaoudiZainebService],
    }).compile();

    service = module.get<EmployeesMessaoudiZainebService>(
      EmployeesMessaoudiZainebService,
    );
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
