import { Injectable } from '@nestjs/common';
import { CreateStudyPlanDto } from './dto/create-study-plan.dto';
import { UpdateStudyPlanDto } from './dto/update-study-plan.dto';
import { Repository } from 'typeorm';
import { StudyPlan } from './entities/study-plan.entity';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class StudyPlanService {

  constructor(

    @InjectRepository(StudyPlan)
    private readonly studyPlanRepository: Repository<StudyPlan>,

  ) {}

  create(createStudyPlanDto: CreateStudyPlanDto) {
    return 'This action adds a new studyPlan';
  }

  findAll() {
    return `This action returns all studyPlan`;
  }

  findOne(id: number) {
    return `This action returns a #${id} studyPlan`;
  }

  update(id: number, updateStudyPlanDto: UpdateStudyPlanDto) {
    return `This action updates a #${id} studyPlan`;
  }

  remove(id: number) {
    return `This action removes a #${id} studyPlan`;
  }

  async findSubjects(code: string) {
    return await this.studyPlanRepository.find({
      where: { code },
      relations: {
        levels: {
          planSubjects: {
            subject: true,
          }
        }
      }
    });
  }
}
