import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-studentcard',
  styleUrl: './studentcard.css',
  templateUrl: './studentcard.html',
})
export class Studentcard {
  name: string = 'Rama';
  ID: number = 4578764;
  major: string = 'Computer Science';
  age = 21;
  image = 'nature.jpg';
// Salary: number=250;
Salary:number|undefined;
isActive=false;
Skill=["Html","CSS","JS"]

  changedAge() {
    this.age += 20;
  }

  ShowTheKey(event: KeyboardEvent) {
    console.log(event.key);
  }

  setSalary(event: Event) {
  const input = event.target as HTMLInputElement;
  const enteredSalary = Number(input.value);
  this.Salary=+enteredSalary
// this.Salary= Number (enteredSalary)
// To convert from string to number add before the varible use + or use Number
  if (Number.isNaN(enteredSalary)) {
    this.Salary = undefined;
  } else {
    this.Salary = enteredSalary;
  }
  console.log(this.Salary);
}
  showStudent()
  {
    this.isActive=!this.isActive
  }
}


