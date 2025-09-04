import { Column, Entity, OneToMany, PrimaryColumn } from "typeorm";
import { StudyPlan } from "./study-plan.entity";

@Entity()
export class Career {

  @PrimaryColumn()
  code: string;

  @Column()
  name: string;

  @OneToMany(() => StudyPlan, (studyPlan) => studyPlan.career)
  studyPlans: StudyPlan[];
}