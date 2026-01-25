import { Routes } from '@angular/router';
import { TaskBoardComponent } from './task-board/task-board';
import { TaskDetailsComponent } from './task-details/task-details';
import { taskDetailsResolver } from './resolvers/task-details.resolver';


export const tasksRoutes: Routes = [
  {
    path: '',
    component: TaskBoardComponent,
    children: [
      {
        path: ':id',
        component: TaskDetailsComponent,
        resolve: {
          task: taskDetailsResolver,
        },
      },
    ],
  },
];