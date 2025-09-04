import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { StudentModule } from './student/student.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { envs } from './config/env';
import { TeacherModule } from './teacher/teacher.module';
import { RegistrationModule } from './registration/registration.module';
import { StudyPlanModule } from './study-plan/study-plan.module';
import { ScheduleModule } from './schedule/schedule.module';
import { SeederModule } from './seeder/seeder.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      ssl: envs.state === 'production',
      extra: {
        ssl: envs.state === 'production'
        ? { rejectUnauthorized: false }
        : false
      },
      type: 'postgres',
      host: envs.dbHost,
      port: envs.dbPort,
      username: envs.dbUsername,
      password: envs.dbPassword,
      database: envs.dbName,
      synchronize: true,
      autoLoadEntities: true,
    }),
    StudyPlanModule
    // StudentModule, TeacherModule, RegistrationModule, StudyPlanModule, ScheduleModule, SeederModule
  ],
  // controllers: [AppController],
  providers: [],
})
export class AppModule {}
