import { Column, CreateDateColumn, Entity, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { Period } from "./period.entity";
import { Student } from "src/student/entities/student.entity";
import { RegistrationDetail } from "./registration-detail.entity";

@Entity()
export class Registration {

  @PrimaryGeneratedColumn()
  id: number;

  @CreateDateColumn()
  datetime: Date;

  @Column()
  online: boolean;

  @ManyToOne(() => Period)
  period: Period;

  @ManyToOne(() => Student, (student) => student.registrations)
  student: Student;

  @OneToMany(() => RegistrationDetail, (registrationDetail) => registrationDetail.registration)
  registrationDetails: RegistrationDetail;
}
