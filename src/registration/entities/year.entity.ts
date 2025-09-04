import { Entity, PrimaryColumn } from "typeorm";

@Entity()
export class Year {

  @PrimaryColumn()
  number: number;

}