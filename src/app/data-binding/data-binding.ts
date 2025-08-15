import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-data-binding',
  imports: [FormsModule],
  templateUrl: './data-binding.html',
  styleUrl: './data-binding.css'
})
export class DataBinding {

  name : String = "Data Binding Component";
  name2: String = "Two way Data Binding";

  isActive: boolean = true;

  className: string = "class-name0";

  showAlert(){
    alert("Hello from Data Binding Component");
  }

  changeData(name : string){
    debugger;
    this.name = name;

  }

  changeAlert(Event: any){
    const value = Event.target.value;
    if(value === "Delhi") {
      alert("Delhi is selected");
    } else if(value === "Nagpur") {
      alert("Nagpur is selected");
    }else if(value === "Noida") {
      alert("Noida is selected");
    }

  }
}
