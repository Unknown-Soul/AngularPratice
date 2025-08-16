import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit } from '@angular/core';
import { EmployeeObject, IEmployee } from '../model/employee.model';
import { FormsModule } from "@angular/forms";

@Component({
  selector: 'app-employee',
  imports: [FormsModule],
  templateUrl: './employee.html',
  styleUrl: './employee.css'
})
export class Employee implements OnInit {
  http = inject(HttpClient);

  employees: IEmployee[] = [];

  employeeObject : EmployeeObject = new EmployeeObject();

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


 saveEmployee() {
  debugger;
  this.http.post('https://api.freeprojectapi.com/api/EmployeeApp/CreateEmployee', this.employeeObject)
    .subscribe(response => {  
      console.log('Employee saved successfully:', response);
      this.getEmployees(); // Refresh the employee list after saving
      this.employeeObject = new EmployeeObject(); // Reset the form
    }, error => {
      console.error('Error saving employee:', error);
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
