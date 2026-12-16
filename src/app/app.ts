import { Component, signal } from '@angular/core';
import { Studentcard } from './studentcard/studentcard';
import { CourseCard } from './course-card/course-card';
import { RouterOutlet } from '@angular/router';

@Component({
  imports: [Studentcard, CourseCard, RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('lecAngular');
}
