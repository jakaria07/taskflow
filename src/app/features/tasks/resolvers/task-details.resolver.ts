import { inject } from '@angular/core';
import { RedirectCommand, ResolveFn, Router } from '@angular/router';
import { catchError, of } from 'rxjs';
import { Task } from '../../../../shared/models/task.model';
import { TaskApiService } from '../services/task-api';

export const taskDetailsResolver: ResolveFn<Task | RedirectCommand> = (route) => {
  const api = inject(TaskApiService);
  const router = inject(Router);

  const id = route.paramMap.get('id');

  if (!id) {
    return new RedirectCommand(router.parseUrl('/tasks'));
  }

  return api.getById(id).pipe(
    catchError(() => of(new RedirectCommand(router.parseUrl('/tasks')))),
  );
};