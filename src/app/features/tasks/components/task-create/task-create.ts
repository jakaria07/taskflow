import { Component, EventEmitter, Output } from '@angular/core';

export interface TaskCreateRequest {
  title: string;
  description?: string;
}

@Component({
  selector: 'app-task-create',
  standalone: true,
  templateUrl: './task-create.html',
  styleUrl: './task-create.scss',
})
export class TaskCreateComponent {
  title = '';
  description = '';

  @Output() createRequested = new EventEmitter<TaskCreateRequest>();

  create() {
    const title = this.title.trim();
    const description = this.description.trim();

    if (!title) return;

    this.createRequested.emit({
      title,
      description: description ? description : undefined,
    });

    this.title = '';
    this.description = '';
  }
}