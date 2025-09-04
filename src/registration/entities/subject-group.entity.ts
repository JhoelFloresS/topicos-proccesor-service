import { PlanSubject } from "src/study-plan/entities/plan-subject.entity";
import { Teacher } from "src/teacher/entities/teacher.entity";
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class SubjectGroup {
  
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  group: string;

  @ManyToOne(() => Teacher, (teacher) => teacher.subjectGroups)
  teacher: Teacher;

  @ManyToOne(() => PlanSubject)
  planSubject: PlanSubject;
}