import { Module } from '@nestjs/common';
import { StudyPlanService } from './study-plan.service';
import { StudyPlanController } from './study-plan.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Career } from './entities/career.entity';
import { Level } from './entities/level.entity';
import { PlanSubject } from './entities/plan-subject.entity';
import { Prerequisite } from './entities/prerequisite.entity';
import { StudyPlan } from './entities/study-plan.entity';
import { Subject } from './entities/subject.entity';
import { SubjectService } from './services/subject.service';
import { SubjectController } from './controllers/subject.controller';

@Module({
  controllers: [
    // StudyPlanController,
    SubjectController],
  providers: [
    // StudyPlanService,
    SubjectService],
  imports: [
    TypeOrmModule.forFeature([
      Career,
      Level,
      PlanSubject,
      Prerequisite,
      StudyPlan,
      Subject,
    ]),
  ],
  exports: [
    TypeOrmModule,
  ]
})
export class StudyPlanModule {}
