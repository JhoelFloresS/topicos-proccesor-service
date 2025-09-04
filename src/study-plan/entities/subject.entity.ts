import { Column, Entity, PrimaryColumn } from "typeorm";

@Entity()
export class Subject {

  @PrimaryColumn()
  code: string;

  @Column()
  name: string;

}