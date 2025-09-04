import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { SeederService } from './seeder.service';

@Controller()
export class SeederController {
  constructor(private readonly seederService: SeederService) {}

  @MessagePattern('seed_database')
  seed() {
    return this.seederService.seed();
  }

}
