import { Test, TestingModule } from '@nestjs/testing';
import { SalaryMessaoudiZainebGateway } from './salary-messaoudi-zaineb.gateway';

describe('SalaryMessaoudiZainebGateway', () => {
  let gateway: SalaryMessaoudiZainebGateway;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [SalaryMessaoudiZainebGateway],
    }).compile();

    gateway = module.get<SalaryMessaoudiZainebGateway>(SalaryMessaoudiZainebGateway);
  });

  it('should be defined', () => {
    expect(gateway).toBeDefined();
  });
});
