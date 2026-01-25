import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TaskEditDraftService } from './task-edit-draft';

@Component({
  selector: 'app-task-edit',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './task-edit.html',
  styleUrl: './task-edit.scss',
})
export class TaskEditComponent {
  readonly draft = inject(TaskEditDraftService);

  canLeave(): boolean {
    return this.draft.canLeave();
  }

  onReset(): void {
    this.draft.reset();
  }
}