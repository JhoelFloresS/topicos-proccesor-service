import { Registration } from "src/registration/entities/registration.entity";
import { Column, Entity, OneToMany, PrimaryColumn, PrimaryGeneratedColumn } from "typeorm";
import { Grade } from "./grade.entity";

@Entity()
export class Student {

  @PrimaryColumn()
  code: number;

  @Column({
    unique: true,
  })
  ci: number;

  @Column()
  name: string;

  @Column({
    unique: true,
    nullable: true,
  })
  email: string;

  @Column({
    nullable: true,
  })
  cellphone: number;

  @OneToMany(() => Registration, (registration) => registration.student)
  registrations: Registration[];

  @OneToMany(() => Grade, (grade) => grade.student)
  grades: Grade[];
}
