import { Entity, ManyToOne, PrimaryColumn } from "typeorm";
import { Year } from "./year.entity";

@Entity()
export class Period {
  
  @PrimaryColumn()
  yearNumber: number;

  @PrimaryColumn()
  number: number;

  @ManyToOne(() => Year)
  year: Year;
}