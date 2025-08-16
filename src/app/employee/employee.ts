import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit } from '@angular/core';
import { IEmployee } from '../model/employee.model';

@Component({
  selector: 'app-employee',
  imports: [],
  templateUrl: './employee.html',
  styleUrl: './employee.css'
})
export class Employee implements OnInit {
  http = inject(HttpClient);

  employees: IEmployee[] = [];

  ngOnInit(): void {
    this.getEmployees();
  }
  /**
   * Fetches the list of employees from the API and assigns it to the employees property.
   */
  getEmployees() {
    this.http.get<any[]>('https://api.freeprojectapi.com/api/EmployeeApp/GetEmployees')
      .subscribe(data => {
        console.log('Employees fetched successfully:', data);
        this.employees = data;
      }, error => {
        console.error('Error fetching employees:', error);
      });
  }

  editEmployee(employee: any) {
    // Logic to edit the employee
    console.log('Editing employee:', employee);
  }
  deleteEmployee(employeeId: number) {
    // Logic to delete the employee
    console.log('Deleting employee with ID:', employeeId);
  } 
}
