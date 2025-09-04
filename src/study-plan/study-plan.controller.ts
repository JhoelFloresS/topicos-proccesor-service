import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { StudyPlanService } from './study-plan.service';
import { CreateStudyPlanDto } from './dto/create-study-plan.dto';
import { UpdateStudyPlanDto } from './dto/update-study-plan.dto';
import { MessagePattern, Payload } from '@nestjs/microservices';

@Controller('study-plan')
export class StudyPlanController {
  constructor(private readonly studyPlanService: StudyPlanService) {}

  // @Post()
  // create(@Body() createStudyPlanDto: CreateStudyPlanDto) {
  //   return this.studyPlanService.create(createStudyPlanDto);
  // }

  // @Get()
  // findAll() {
  //   return this.studyPlanService.findAll();
  // }

  // @Get(':id')
  // findOne(@Param('id') id: string) {
  //   return this.studyPlanService.findOne(+id);
  // }

  // @Patch(':id')
  // update(@Param('id') id: string, @Body() updateStudyPlanDto: UpdateStudyPlanDto) {
  //   return this.studyPlanService.update(+id, updateStudyPlanDto);
  // }

  //@Get(':code/subject')
  @MessagePattern({ cmd: 'get_study_plan_subjects' })
  findSubjects(@Payload('code') code: string) {
    return this.studyPlanService.findSubjects(code);
  }

  // @Delete(':id')
  // remove(@Param('id') id: string) {
  //   return this.studyPlanService.remove(+id);
  // }
}
