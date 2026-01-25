import { inject } from '@angular/core';
import { CanDeactivateFn } from '@angular/router';
import { ConfirmService } from '../../../shared/services/confirm';
import { TaskEditComponent } from '../task-edit/task-edit';

export const pendingChangesGuard: CanDeactivateFn<TaskEditComponent> = (component) => {
  const confirmService = inject(ConfirmService);

  if (component.canLeave()) {
    return true;
  }

  return confirmService.ask('You have unsaved changes. Leave this page?');
};