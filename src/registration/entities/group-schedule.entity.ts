import { Classroom } from "src/schedule/entities/classroom.entity";
import { Day } from "src/schedule/entities/day.entity";
import { Schedule } from "src/schedule/entities/schedule.entity";
import { Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { SubjectGroup } from "./subject-group.entity";

@Entity()
export class GroupSchedule {

  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Schedule)
  schedule: Schedule;

  @ManyToOne(() => Classroom)
  classroom: Classroom;

  @ManyToOne(() => Day)
  day: Day;
  
  @ManyToOne(() => SubjectGroup)
  subjectGroup: SubjectGroup;
}