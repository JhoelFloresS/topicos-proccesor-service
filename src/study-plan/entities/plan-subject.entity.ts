import { Column, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { Subject } from "./subject.entity";
import { Level } from "./level.entity";
import { Prerequisite } from "./prerequisite.entity";

@Entity()
export class PlanSubject {

  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  credits: number;

  @Column({
    default: false,
  })
  isOptional: boolean;

  @ManyToOne(() => Subject)
  subject: Subject;

  @ManyToOne(() => Level)
  // @JoinColumn([
  //   { name: "levelNumber", referencedColumnName: "number" },
  //   { name: "studyPlanCode", referencedColumnName: "studyPlanCode" },
  // ])
  level: Level;

  @OneToMany(() => Prerequisite, (prerequisite) => prerequisite.planSubject)
  prerequisites: Prerequisite[];
}