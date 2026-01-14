import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home';
import { AboutComponent } from './pages/about/about';
import { TaskBoardComponent } from './features/tasks/task-board/task-board';


export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'about', component: AboutComponent },
  { path: 'tasks', component: TaskBoardComponent },
  { path: '**', redirectTo: '' },
];