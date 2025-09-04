import { CreateDateColumn, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryColumn } from "typeorm";
import { Career } from "./career.entity";
import { Level } from "./level.entity";

@Entity()
export class StudyPlan {

  @PrimaryColumn()
  code: string;

  @CreateDateColumn()
  date: Date;

  @ManyToOne(() => Career, (student) => student.studyPlans, { nullable: false, onDelete: "CASCADE" })
//  @JoinColumn({ name: "careerCode" })
  career: Career;

  @OneToMany(() => Level, (level) => level.studyPlan)
  levels: Level[];
}
