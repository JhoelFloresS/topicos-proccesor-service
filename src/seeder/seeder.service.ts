import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Subject } from 'src/study-plan/entities/subject.entity';
import { Repository, ObjectLiteral } from 'typeorm';
import { SUBJECT_SEED } from './data/subject.seed';
import { Career } from 'src/study-plan/entities/career.entity';
import { StudyPlan } from 'src/study-plan/entities/study-plan.entity';
import { Level } from 'src/study-plan/entities/level.entity';
import { PlanSubject } from 'src/study-plan/entities/plan-subject.entity';
import { Prerequisite } from 'src/study-plan/entities/prerequisite.entity';
import { CAREER_SEED, LEVEL_SEED, PERIOD_SEED, PLAN_SUBJECT_SEED, PREREQUISITE_SEED, STUDY_PLAN_SEED, TEACHER_SEED, YEAR_SEED } from './data/study-plan.seed';
import { Building } from 'src/schedule/entities/building.entity';
import { Classroom } from 'src/schedule/entities/classroom.entity';
import { Schedule } from 'src/schedule/entities/schedule.entity';
import { Day } from 'src/schedule/entities/day.entity';
import { GroupSchedule } from 'src/registration/entities/group-schedule.entity';
import { Teacher } from 'src/teacher/entities/teacher.entity';
import { SubjectGroup } from 'src/registration/entities/subject-group.entity';
import { Year } from 'src/registration/entities/year.entity';
import { Period } from 'src/registration/entities/period.entity';
import { SUBJECT_GROUP_SEED } from './data/subject-group.seed';
import { BUILDING_SEED, CLASSROOM_SEED, DAY_SEED, SCHEDULE_SEED } from './data/schedule.seed';
import { GROUP_SCHEDULE_SEED } from './data/group-schedule.seed';
import { Student } from 'src/student/entities/student.entity';
import { STUDENT_SEED } from './data/student.seed';

@Injectable()
export class SeederService {

  private logger = new Logger('SeederService');

  constructor(
    @InjectRepository(Career)
    private readonly careerRepository: Repository<Career>,

    @InjectRepository(StudyPlan)
    private readonly studyPlanRepository: Repository<StudyPlan>,

    @InjectRepository(Level)
    private readonly levelRepository: Repository<Level>,

    @InjectRepository(Subject)
    private readonly subjectRepository: Repository<Subject>,

    @InjectRepository(PlanSubject)
    private readonly planSubjectRepository: Repository<PlanSubject>,

    @InjectRepository(Prerequisite)
    private readonly prerequisiteRepository: Repository<Prerequisite>,

    @InjectRepository(Teacher)
    private readonly teacherRepository: Repository<Teacher>,

    @InjectRepository(SubjectGroup)
    private readonly subjectGroupRepository: Repository<SubjectGroup>,

    @InjectRepository(Building)
    private readonly buildingRepository: Repository<Building>,

    @InjectRepository(Classroom)
    private readonly classroomRepository: Repository<Classroom>,
    
    @InjectRepository(Schedule)
    private readonly scheduleRepository: Repository<Schedule>,
    
    @InjectRepository(Day)
    private readonly dayRepository: Repository<Day>,
    
    @InjectRepository(GroupSchedule)
    private readonly groupScheduleRepository: Repository<GroupSchedule>,
    
    @InjectRepository(Year)
    private readonly yearRepository: Repository<Year>,

    @InjectRepository(Period)
    private readonly periodRepository: Repository<Period>,

    @InjectRepository(Student)
    private readonly studentRepository: Repository<Student>,
  ) {}

  async seed() {
    this.logger.log('Seeding database...');
    await this.deleteData();

    await this.load(Career, this.careerRepository, CAREER_SEED);
    await this.load(StudyPlan, this.studyPlanRepository, STUDY_PLAN_SEED as any);
    await this.load(Level, this.levelRepository, LEVEL_SEED);
    await this.load(Subject, this.subjectRepository, SUBJECT_SEED);
    await this.load(PlanSubject, this.planSubjectRepository, PLAN_SUBJECT_SEED as any);
    await this.load(Prerequisite, this.prerequisiteRepository, PREREQUISITE_SEED as any);
    await this.load(Teacher, this.teacherRepository, TEACHER_SEED);
    await this.load(SubjectGroup, this.subjectGroupRepository, SUBJECT_GROUP_SEED as any);
    await this.load(Building, this.buildingRepository, BUILDING_SEED);
    await this.load(Classroom, this.classroomRepository, CLASSROOM_SEED);
    await this.load(Schedule, this.scheduleRepository, SCHEDULE_SEED);
    await this.load(Day, this.dayRepository, DAY_SEED);
    await this.load(GroupSchedule, this.groupScheduleRepository, GROUP_SCHEDULE_SEED as any);
    await this.load(Year, this.yearRepository, YEAR_SEED);
    await this.load(Period, this.periodRepository, PERIOD_SEED);
    await this.load(Student, this.studentRepository, STUDENT_SEED);
    this.logger.log('Seed executed successfully');
    
    return {
      message: 'Seed executed successfully'
    };
  }

  async load<T extends ObjectLiteral>(
    entity: new () => T,
    repository: Repository<T>,
    data: Partial<T>[],
  ) {
    // if (!data || data.length === 0) {
    //   this.logger.warn(`No hay datos para ${entity.name}, seed omitido`);
    //   return;
    // }

    await repository.createQueryBuilder().insert()
      .values(data).orIgnore().execute();

    this.logger.log(`Executed seed: ${entity.name} (${data.length} rows)`);
  }

  async deleteData(): Promise<void> {
    await this.studentRepository.deleteAll();
    await this.periodRepository.deleteAll();
    await this.yearRepository.deleteAll();
    await this.groupScheduleRepository.deleteAll();
    await this.groupScheduleRepository.query(`
      ALTER SEQUENCE group_schedule_id_seq RESTART WITH 1  
    `);
    await this.dayRepository.deleteAll();
    await this.dayRepository.query(`
      ALTER SEQUENCE day_id_seq RESTART WITH 1  
    `);
    await this.scheduleRepository.deleteAll();
    await this.scheduleRepository.query(`
      ALTER SEQUENCE schedule_id_seq RESTART WITH 1  
    `);
    await this.classroomRepository.deleteAll();
    await this.buildingRepository.deleteAll();
    await this.subjectGroupRepository.deleteAll();
    await this.subjectGroupRepository.query(`
      ALTER SEQUENCE subject_group_id_seq RESTART WITH 1  
    `);
    await this.teacherRepository.deleteAll();

    await this.prerequisiteRepository.deleteAll();
    await this.planSubjectRepository.deleteAll();
    await this.planSubjectRepository.query(`
      ALTER SEQUENCE plan_subject_id_seq RESTART WITH 1  
    `);
    await this.levelRepository.deleteAll();
    await this.studyPlanRepository.deleteAll();
    await this.careerRepository.deleteAll();
    await this.subjectRepository.deleteAll();
  }
}
