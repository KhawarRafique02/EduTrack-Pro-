import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Delete,
  Param,
} from '@nestjs/common';

import { StudentsService } from './students.service';
import { CreateStudentDto } from './dto/create-student.dto';

@Controller('students')
export class StudentsController {
  constructor(private readonly studentsService: StudentsService) {}

  @Post()
  create(@Body() body: CreateStudentDto) {
    return this.studentsService.create(body);
  }

  @Get()
  findAll() {
    return this.studentsService.findAll();
  }

  @Patch(':index')
  update(
    @Param('index') index: string,
    @Body() body: CreateStudentDto,
  ) {
    return this.studentsService.update(Number(index), body);
  }

  @Delete(':index')
  remove(@Param('index') index: string) {
    return this.studentsService.remove(Number(index));
  }
}