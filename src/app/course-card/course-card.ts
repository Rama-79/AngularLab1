import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-course-card',
  styleUrl: './course-card.css',
  templateUrl: './course-card.html',
})
export class CourseCard {
Coursename :string="Angular Fundamentals";
image: string = 'image1.webp';
Coursetopics :string[]=["Components", "Data Binding", "Control Flow"];

Studentname :string= "";
EnterName(event: Event)
{
const input = event.target as HTMLInputElement;
  this.Studentname = input.value;
}
}
