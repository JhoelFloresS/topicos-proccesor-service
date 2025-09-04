import { Type } from "class-transformer";
import { IsString } from "class-validator";

export class CreateStudentDto {

	@IsString()
	name: String;

  //@Type(() => Number)
}
