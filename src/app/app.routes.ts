import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home';
import { AboutComponent } from './pages/about/about';
import { TaskBoardComponent } from './features/tasks/task-board/task-board';
import { TaskDetailsComponent } from './features/tasks/task-details/task-details';
import { TaskEditComponent } from './features/tasks/task-edit/task-edit';
import { Login } from './pages/login/login';
import { authCanActivateGuard, authCanMatchGuard } from './shared/guards/auth.guard';


export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'about', component: AboutComponent },
  { path: 'login', component: Login },
  {
    path: 'tasks',
    component: TaskBoardComponent,
    canActivate: [authCanActivateGuard],
    canActivateChild: [authCanActivateGuard],
    children: [{ path: ':id', component: TaskDetailsComponent }],
  },
  {
    path: 'reports',
    loadComponent: () =>
      import('./features/reports/reports-page/reports-page').then(
        (m) => m.ReportsPageComponent,
      ),
  },
  { path: '**', redirectTo: '' },
];