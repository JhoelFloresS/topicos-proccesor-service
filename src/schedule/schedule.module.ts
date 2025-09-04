import { Module } from '@nestjs/common';
import { ScheduleService } from './schedule.service';
import { ScheduleController } from './schedule.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Classroom } from './entities/classroom.entity';
import { Building } from './entities/building.entity';
import { Schedule } from './entities/schedule.entity';
import { Day } from './entities/day.entity';

@Module({
  controllers: [ScheduleController],
  providers: [ScheduleService],
  imports: [
    TypeOrmModule.forFeature([
      Classroom,
      Building,
      Schedule,
      Day,
    ]),
  ],
  exports: [TypeOrmModule],
})
export class ScheduleModule {}
