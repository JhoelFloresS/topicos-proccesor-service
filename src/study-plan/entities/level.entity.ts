import { Entity, JoinColumn, ManyToOne, OneToMany, PrimaryColumn } from "typeorm";
import { StudyPlan } from "./study-plan.entity";
import { PlanSubject } from "./plan-subject.entity";

@Entity()
export class Level {

  @PrimaryColumn()
  number: number;

  @PrimaryColumn()
  studyPlanCode: string;
  
  @ManyToOne(() => StudyPlan, (studyPlan) => studyPlan.levels, { onDelete: "CASCADE" })
  //@JoinColumn({ name: "studentId" })
  studyPlan: StudyPlan;

  @OneToMany(() => PlanSubject, (planSubject) => planSubject.level)
  planSubjects: PlanSubject[];
}
