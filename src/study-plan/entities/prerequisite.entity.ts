import { Entity, JoinColumn, ManyToOne, PrimaryColumn } from "typeorm";
import { PlanSubject } from "./plan-subject.entity";

@Entity()
export class Prerequisite {

  @PrimaryColumn()
  planSubjectId: string;

  @PrimaryColumn()
  prerequisiteCode: string;

  @ManyToOne(() => PlanSubject, { onDelete: "CASCADE" })
  //@JoinColumn({ name: "studentId" })
  planSubject: PlanSubject;

  @ManyToOne(() => PlanSubject, { onDelete: "CASCADE" })
  @JoinColumn({ name: "prerequisiteCode" })
  prerequisite: PlanSubject;
}