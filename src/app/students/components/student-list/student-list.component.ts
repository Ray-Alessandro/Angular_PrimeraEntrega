import { AfterViewInit, Component, OnChanges, Input, ViewChild, SimpleChanges } from '@angular/core';
import { Student } from '../../models/student.model';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';

@Component({
  selector: 'app-student-list',
  templateUrl: './student-list.component.html',
  styleUrls: ['./student-list.component.css'],
  standalone: false
})
export class StudentListComponent implements AfterViewInit, OnChanges {
  @Input() studentList: Student[] = [];

  displayedColumns: string[] = ['id', 'nombres', 'age'];
  dataSource = new MatTableDataSource<Student>([]);

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor() { 
  }

  ngAfterViewInit() {
    this.dataSource.data = this.studentList;
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;

    //Filtro personalizado para el nombre completo
    this.dataSource.sortingDataAccessor = (item, atributo) => {
      switch (atributo) {
        case 'nombres':
          return (item.lastName + ', ' + item.firstName).toLowerCase();
        default:
          return item[atributo as keyof Student];
      }
    };
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['studentList'] && this.dataSource) {
      this.dataSource.data = this.studentList;
    }
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }
}
