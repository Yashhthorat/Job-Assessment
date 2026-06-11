import {
  Body,
  Controller,
  Get,
  Post,
} from "@nestjs/common";

import { JobsService } from "./jobs.service";
import { CreateJobDto } from "./dto/create-job.dto";

@Controller("jobs")
export class JobsController {
  constructor(
    private readonly jobsService: JobsService,
  ) {}

  @Get()
  getJobs() {
    return this.jobsService.findAll();
  }

  @Post()
  createJob(
    @Body() createJobDto: CreateJobDto,
  ) {
    return this.jobsService.create(
      createJobDto,
    );
  }
}