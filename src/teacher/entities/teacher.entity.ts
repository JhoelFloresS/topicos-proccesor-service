import { SubjectGroup } from "src/registration/entities/subject-group.entity";
import { Column, Entity, OneToMany, PrimaryColumn } from "typeorm";

@Entity()
export class Teacher {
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

  @OneToMany(() => SubjectGroup, (subjectGroup) => subjectGroup.teacher)
  subjectGroups: SubjectGroup[];
}
