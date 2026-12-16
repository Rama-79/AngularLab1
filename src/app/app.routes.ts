import { Routes } from '@angular/router';
import { CourseCard } from './course-card/course-card';
import { Studentcard } from './studentcard/studentcard';

export const routes: Routes = [
  { path: 'course', component: CourseCard },
  { path: 'student', component: Studentcard },
];
