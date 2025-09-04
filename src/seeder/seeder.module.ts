import { Module } from '@nestjs/common';
import { SeederService } from './seeder.service';
import { SeederController } from './seeder.controller';
import { StudyPlanModule } from 'src/study-plan/study-plan.module';
import { TeacherModule } from 'src/teacher/teacher.module';
import { RegistrationModule } from 'src/registration/registration.module';
import { ScheduleModule } from 'src/schedule/schedule.module';
import { StudentModule } from 'src/student/student.module';

@Module({
  controllers: [SeederController],
  providers: [SeederService],
  imports: [
    StudyPlanModule,
    TeacherModule,
    RegistrationModule,
    ScheduleModule,
    StudentModule,
  ],
})
export class SeederModule {}
