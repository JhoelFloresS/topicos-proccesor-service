import { Controller } from "@nestjs/common";
import { MessagePattern, Payload } from "@nestjs/microservices";

@Controller()
export class AppController {

  @MessagePattern({ cmd: 'get_sum' })
  getSum(@Payload() nums) {
    const sum = nums.a + nums.b;
    return { result: sum };
  }
}