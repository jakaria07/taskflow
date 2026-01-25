import { Routes } from '@angular/router';
import { TaskBoardComponent } from './task-board/task-board';
import { TaskDetailsComponent } from './task-details/task-details';
import { taskDetailsResolver } from './resolvers/task-details.resolver';
import { TaskEditDraftService } from './task-edit/task-edit-draft';
import { pendingChangesGuard } from './guards/pending-changes.guard';
import { TaskEditComponent } from './task-edit/task-edit';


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
    {
        path: 'edit',
        component: TaskEditComponent,
        canDeactivate: [pendingChangesGuard],
        providers: [TaskEditDraftService],
    },
];