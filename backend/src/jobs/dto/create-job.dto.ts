import {
  IsNotEmpty,
  Length,
  IsIn,
} from "class-validator";

export class CreateJobDto {
  @IsNotEmpty()
  @Length(3, 80)
  title: string;

  @IsNotEmpty()
  @Length(2, 60)
  location: string;

  @IsNotEmpty()
  @IsIn([
    "Full-Time",
    "Part-Time",
    "Contract",
  ])
  type: string;
}