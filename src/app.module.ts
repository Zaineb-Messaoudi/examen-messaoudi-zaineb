import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { EmployeesMessaoudiZainebModule } from './employees-messaoudi-zaineb/employees-messaoudi-zaineb.module';
import { join } from 'path';
import { ServeStaticModule } from '@nestjs/serve-static';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EmployeesMessaoudiZaineb } from './employees-messaoudi-zaineb/entities/employees-messaoudi-zaineb.entity';
import { SalaryMessaoudiZainebGateway } from './salary-messaoudi-zaineb/salary-messaoudi-zaineb.gateway';

@Module({
  imports: [
    EmployeesMessaoudiZainebModule,
    ServeStaticModule.forRoot({
      rootPath: join(__dirname, '..', 'public'),
    }),
    TypeOrmModule.forRoot({
      type: 'mongodb',
      host: 'localhost',
      port: 27017,
      database: 'ExamenEntrepriseZainebMessaoudi',
      entities: [EmployeesMessaoudiZaineb],
      synchronize: true,
    }),
  ],
  controllers: [AppController],
  providers: [AppService, SalaryMessaoudiZainebGateway],
})
export class AppModule {}
