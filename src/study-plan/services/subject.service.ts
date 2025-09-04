import { Injectable, NotFoundException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Subject } from '../entities/subject.entity';
import { CreateSubjectDto } from '../dto/subject/create-subject.dto';
import { UpdateSubjectDto } from '../dto/subject/update-subject.dto';

@Injectable()
export class SubjectService {

  constructor(

    @InjectRepository(Subject)
    private readonly subjectRepository: Repository<Subject>,

  ) {}

  async create(createSubjectDto: CreateSubjectDto) {
    const newSubject = this.subjectRepository.create(createSubjectDto);
    const subject = await this.subjectRepository.save(newSubject);
    return subject;
  }

  async findAll() {
    return await this.subjectRepository.find();
  }

  async findOne(code: string) {
    return await this.subjectRepository.findOneByOrFail({ code });
  }

  async update(code: string, updateSubjectDto: UpdateSubjectDto) {
    const { code:_, ...rest } = updateSubjectDto;
    const subject = await this.subjectRepository.preload({
      code, ...rest
    });
    if (!subject) throw new NotFoundException(`Subject with code: ${code} not found.`);
    return await this.subjectRepository.save(subject);
  }

  async remove(code: string) {
    const subject = await this.findOne(code);
    return this.subjectRepository.remove(subject);
  }
}
