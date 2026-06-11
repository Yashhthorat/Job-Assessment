import { Injectable } from "@nestjs/common";
import { CreateJobDto } from "./dto/create-job.dto";

@Injectable()
export class JobsService {
  private jobs = [
    {
      id: 1,
      title: "Frontend Developer",
      location: "Pune",
      type: "Full-Time",
      postedAt: new Date(),
    },
    {
      id: 2,
      title: "Backend Developer",
      location: "Mumbai",
      type: "Contract",
      postedAt: new Date(),
    },
    {
      id: 3,
      title: "Java Developer",
      location: "Nagpur",
      type: "Full-Time",
      postedAt: new Date(),
    },
    {
      id: 4,
      title: "React Developer",
      location: "Delhi",
      type: "Part-Time",
      postedAt: new Date(),
    },
    {
      id: 5,
      title: "Software Engineer",
      location: "Bangalore",
      type: "Full-Time",
      postedAt: new Date(),
    },
  ];

  findAll() {
    return this.jobs;
  }

  create(createJobDto: CreateJobDto) {
    const newJob = {
      id: Date.now(),
      ...createJobDto,
      postedAt: new Date(),
    };

    this.jobs.unshift(newJob);

    return newJob;
  }
}