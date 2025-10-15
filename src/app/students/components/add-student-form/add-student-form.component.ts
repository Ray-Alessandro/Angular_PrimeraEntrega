import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Student } from '../../models/student.model';

@Component({
  selector: 'app-add-student-form',
  templateUrl: './add-student-form.component.html',
  styleUrls: ['./add-student-form.component.css'],
  standalone: false
})
export class AddStudentFormComponent {

  @Output() sendStudent = new EventEmitter<Student>();

  studentForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.studentForm = this.fb.group(
      {
        firstName: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(40)]],
        lastName: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(40)]],
        age: ['', [Validators.required, Validators.min(10), Validators.maxLength(80)]],
      }
    )
  }

  onSubmit() {
    if(this.studentForm.invalid) {
      alert("Lo campos deben ser validos!");
      return;
    }

    this.sendStudent.emit(this.studentForm.value);
    this.studentForm.reset();
  }
}
