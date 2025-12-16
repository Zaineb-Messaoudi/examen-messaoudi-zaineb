import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { EmployeesMessaoudiZaineb } from './entities/employees-messaoudi-zaineb.entity';
import { MongoRepository } from 'typeorm';
import { ObjectId } from 'mongodb';
import { SalaryMessaoudiZainebGateway } from '../salary-messaoudi-zaineb/salary-messaoudi-zaineb.gateway';

@Injectable()
export class EmployeesMessaoudiZainebService {
  constructor(
    @InjectRepository(EmployeesMessaoudiZaineb)
    private employeeRepository: MongoRepository<EmployeesMessaoudiZaineb>,
    private salaryMessaoudiZainebGateway: SalaryMessaoudiZainebGateway
  ) {}

  async create(fullName: string, rank: number, salary: number) {
    try {
      const now = new Date();

      const employee = this.employeeRepository.create({
        fullName,
        rank,
        salary,
        createdAt: now,
        updatedAt: now,
      });
      await this.employeeRepository.save(employee);
      if (salary > 4000) {
        this.salaryMessaoudiZainebGateway.alertHighSalary(fullName, salary);
      }
      return employee;
    } catch (error) {
      console.error(error);
      throw new InternalServerErrorException('Erreur');
    }
  }

  async findAll(): Promise<EmployeesMessaoudiZaineb[]> {
    try {
      const employees = await this.employeeRepository.find();
      if (employees.length === 0) {
        throw new NotFoundException('Aucun employee trouvé');
      }
      return employees;
    } catch (error) {
      console.error(error);
      throw new InternalServerErrorException('Erreur');
    }
  }

  async findOne(id: ObjectId): Promise<EmployeesMessaoudiZaineb> {
    try {
      const employee = await this.employeeRepository.findOneBy(id);
      if (!employee) {
        throw new NotFoundException("Cet utilisateur n'existe pas");
      }
      return employee;
    } catch (error) {
      console.error(error);
      throw new InternalServerErrorException('Erreur');
    }
  }

  async update(
    id: ObjectId,
    attrs: Partial<EmployeesMessaoudiZaineb>,
  ): Promise<EmployeesMessaoudiZaineb> {
    const employee = await this.employeeRepository.findOneById(id);
    if (!employee) {
      throw new NotFoundException(`Employee with id ${id} not found`);
    }
    Object.assign(employee, attrs);
    try {
      return await this.employeeRepository.save(employee);
    } catch (error) {
      console.error('Erreur lors de la mise à jour:', error);
      throw new InternalServerErrorException(
        'Échec de la mise à jour de l’utilisateur',
      );
    }
  }
  async remove(id: ObjectId): Promise<void> {
    try {
      const employee = await this.employeeRepository.findOneById(id);
      if (!employee) {
        throw new NotFoundException(`Utilisateur avec l’ID ${id} non trouvé`);
      }
      await this.employeeRepository.delete(id);
    } catch (error) {
      console.error('Erreur lors de l’opération de suppression:', error);
      throw new InternalServerErrorException(
        'Échec de la suppression de l’utilisateur',
      );
    }
  }
  async findOneByName(fullName: string): Promise<EmployeesMessaoudiZaineb> {
    try {
      const employee = await this.employeeRepository.findOneBy({ fullName });
      if (!employee) {
        throw new NotFoundException("Cet utilisateur n'existe pas");
      }
      return employee;
    } catch (error) {
      console.error(error);
      throw new InternalServerErrorException('Erreur');
    }
  }
  async increaseSalary(
    id: ObjectId,
    percentage: number,
  ): Promise<EmployeesMessaoudiZaineb> {
    const employee = await this.employeeRepository.findOneById(id);
    if (!employee) {
      throw new NotFoundException(`Employee avec l’ID ${id} non trouvé`);
    }

    employee.salary = employee.salary + (employee.salary * percentage) / 100;
    employee.updatedAt = new Date();

    try {
      return await this.employeeRepository.save(employee);
    } catch (error) {
      console.error('Erreur lors de l’augmentation du salaire:', error);
      throw new InternalServerErrorException(
        'Échec de l’augmentation du salaire',
      );
    }
  }
  async findAboveAverageSalary(): Promise<EmployeesMessaoudiZaineb[]> {
    try {
      const employees = await this.employeeRepository.find();
      if (!employees.length) {
        throw new NotFoundException('Aucun employé trouvé');
      }
      const totalSalary = employees.reduce((sum, e) => sum + e.salary, 0);
      const averageSalary = totalSalary / employees.length;
      const aboveAverageEmployees = employees.filter(
        (e) => e.salary > averageSalary,
      );

      return aboveAverageEmployees;
    } catch (error) {
      console.error(
        'Erreur lors du calcul des salaires supérieurs à la moyenne:',
        error,
      );
      throw new InternalServerErrorException(
        'Erreur lors de la récupération des employés',
      );
    }
  }

  async findByRank(minRank: number): Promise<EmployeesMessaoudiZaineb[]> {
    try {
      if (minRank == null) {
        throw new BadRequestException('minRank est requis');
      }

      // Rechercher tous les employés avec rank >= minRank
      const employees = await this.employeeRepository.find({
        where: { rank: { $gte: minRank } },
      });
      if (!employees.length) {
        throw new NotFoundException(
          `Aucun employé trouvé avec un rank >= ${minRank}`,
        );
      }
      return employees;
    } catch (error) {
      console.error('Erreur lors de la recherche par rank:', error);
      throw new InternalServerErrorException(
        'Erreur lors de la récupération des employés',
      );
    }
  }
}
