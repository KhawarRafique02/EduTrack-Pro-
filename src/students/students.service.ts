import { Injectable, NotFoundException } from '@nestjs/common';

@Injectable()
export class StudentsService {
  private students: any[] = [];

  create(student: any) {
    this.students.push(student);
    return student;
  }

  findAll() {
    return this.students;
  }

  update(index: number, student: any) {
    if (!this.students[index]) {
      throw new NotFoundException('Student not found');
    }

    this.students[index] = student;
    return this.students[index];
  }

  remove(index: number) {
    if (!this.students[index]) {
      throw new NotFoundException('Student not found');
    }

    return this.students.splice(index, 1);
  }
}