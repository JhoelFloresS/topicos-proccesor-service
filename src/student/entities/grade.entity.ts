import { Column, CreateDateColumn, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Student } from "./student.entity";
import { RegistrationDetail } from "src/registration/entities/registration-detail.entity";

@Entity()
export class Grade {

  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  number: number;

  @CreateDateColumn()
  date: Date;

  @ManyToOne(() => Student)
  student: Student;

  @ManyToOne(() => RegistrationDetail)
  registrationDetail: RegistrationDetail;
}