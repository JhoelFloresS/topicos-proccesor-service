import { Entity, ManyToOne, PrimaryColumn } from "typeorm";
import { Registration } from "./registration.entity";
import { SubjectGroup } from "./subject-group.entity";

@Entity()
export class RegistrationDetail {

  @PrimaryColumn()
  registrationId: number;

  @PrimaryColumn()
  subjectGroupId: number;

  @ManyToOne(() => Registration)
  registration: Registration;

  @ManyToOne(() => SubjectGroup)
  subjectGroup: SubjectGroup;

}