import { Column, Entity, PrimaryColumn } from "typeorm";

@Entity()
export class Building {

  @PrimaryColumn()
  number: number;

  @Column()
  description: string;

  

}