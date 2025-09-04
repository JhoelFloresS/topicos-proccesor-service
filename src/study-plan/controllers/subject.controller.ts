import { Controller } from "@nestjs/common";
import { Ctx, EventPattern, KafkaContext, MessagePattern, Payload } from "@nestjs/microservices";
import { CreateSubjectDto } from "../dto/subject/create-subject.dto";
import { UpdateSubjectDto } from "../dto/subject/update-subject.dto";
import { SubjectService } from "../services/subject.service";

@Controller('subject')
export class SubjectController {
  constructor(private readonly subjectService: SubjectService) { }

  @MessagePattern('materia-events')
  create(
    @Payload() createSubjectDto: CreateSubjectDto,
    @Ctx() context: KafkaContext,
  ) {
    const { offset } = context.getMessage();
    const partition = context.getPartition();
    const topic = context.getTopic();
    const consumer = context.getConsumer();

    console.log(
      `Message received: ${topic} - Partition: ${partition} - Offset: ${offset}`,
    );

    return this.subjectService.create(createSubjectDto);
  }

  // @MessagePattern({ cmd: 'find_all_subjects' })
  // //findAll(@Payload() paginationDto: PaginationDto) {
  // findAll() {
  //   return this.subjectService.findAll();
  // }

  // @MessagePattern({ cmd: 'find_one_subject' })
  // findOne(@Payload('code') code: string) {
  //   // { id: 1
  //   return this.subjectService.findOne(code);
  // }

  // @MessagePattern({ cmd: 'update_subject' })
  // update(@Payload() updateProductDto: UpdateSubjectDto) {
  //   return this.subjectService.update(updateProductDto.code, updateProductDto);
  // }

  // @MessagePattern({ cmd: 'delete_subject' })
  // remove(@Payload('code') code: string) {
  //   return this.subjectService.remove(code);
  // }
}