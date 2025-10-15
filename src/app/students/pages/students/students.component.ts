import { Component, OnInit } from '@angular/core';
import { Student } from '../../models/student.model';

@Component({
  selector: 'app-students',
  templateUrl: './students.component.html',
  styleUrls: ['./students.component.css'],
  standalone: false,
})
export class StudentsComponent {
  studentList: Student[];

  constructor() {
    this.studentList = [
      {
        id: 1,
        firstName: 'Juan Luis',
        lastName: 'Gomez Perez',
        age: 20,
      },
      {
        id: 2,
        firstName: 'Maria Fernanda',
        lastName: 'Lopez Martinez',
        age: 22,
      },
      {
        id: 3,
        firstName: 'Carlos Alberto',
        lastName: 'Rodriguez Sanchez',
        age: 19,
      },
      {
        id: 4,
        firstName: 'Ana Lucia',
        lastName: 'Alvarez Torres',
        age: 21,
      },
      {
        id: 5,
        firstName: 'Fernando Pablo',
        lastName: 'Zapata Ruiz',
        age: 23
      }
    ];
  }

  onAddStudent(newStudent: Student) {
    const lastId = this.studentList[this.studentList.length - 1].id;
    newStudent.id = lastId + 1;
    
    this.studentList = [...this.studentList, newStudent];
  }
}
