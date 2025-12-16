import { Column, Entity, ObjectIdColumn } from 'typeorm';
import { Logger } from '@nestjs/common';
import { ObjectId } from 'mongodb';

@Entity()
export class EmployeesMessaoudiZaineb {
  private readonly logger = new Logger();

  @ObjectIdColumn()
  id: ObjectId;

  @Column()
  fullName: string;

  @Column()
  rank: number;

  @Column()
  salary: number;

  @Column()
  createdAt: Date;

  @Column()
  updatedAt: Date;
}
