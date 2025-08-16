import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit } from '@angular/core';

@Component({
  selector: 'app-user',
  imports: [],
  templateUrl: './user.html',
  styleUrl: './user.css'
})
export class User implements OnInit {
  http = inject(HttpClient);
  userList: any[] = [];
  departmentList: any[] = [];
  ngOnInit(): void {
    this.getUserData();
    this.getDepartmentData();
  }


  getUserData() {
    this.http.get<any[]>('https://jsonplaceholder.typicode.com/users')
      .subscribe((data) => {
        this.userList = data;
        console.log(this.userList);
      }, (error) => {
        console.error('Error fetching user data:', error);
        this.userList = [];
        this.userList.push({ name: 'Error fetching user data' });

      });
  }

  getDepartmentData() {
    this.http.get<any[]>('https://api.freeprojectapi.com/api/EmployeeApp/GetDepartments')
      .subscribe((data) => {
        this.departmentList = data;
        console.log(this.departmentList);
      }, (error) => {
        console.error('Error fetching department data:', error);
        this.departmentList = [];
        this.departmentList.push({ name: 'Error fetching department data' });
      });
  }

}
