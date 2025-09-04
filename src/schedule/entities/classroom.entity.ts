import { Column, Entity, ManyToOne, PrimaryColumn } from "typeorm";
import { Building } from "./building.entity";

@Entity()
export class Classroom {

  @PrimaryColumn()
  number: number;

  @PrimaryColumn()
  buildingNumber: number;

  @ManyToOne(() => Building)
  building: Building;

  @Column({
    default: 40
  })
  capacity: number;
}