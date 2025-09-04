import { Module } from '@nestjs/common';
import { RegistrationService } from './registration.service';
import { RegistrationController } from './registration.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Registration } from './entities/registration.entity';
import { Year } from './entities/year.entity';
import { Period } from './entities/period.entity';
import { SubjectGroup } from './entities/subject-group.entity';
import { GroupSchedule } from './entities/group-schedule.entity';
import { RegistrationDetail } from './entities/registration-detail.entity';

@Module({
  controllers: [RegistrationController],
  providers: [RegistrationService],
  imports: [
    TypeOrmModule.forFeature([
      Registration,
      Year,
      Period,
      SubjectGroup,
      GroupSchedule,
      RegistrationDetail,
    ]),
  ],
  exports: [TypeOrmModule],
})
export class RegistrationModule {}
