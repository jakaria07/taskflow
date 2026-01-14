import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Task, TaskStatus } from '../../../../../shared/models/task.model';

@Component({
  selector: 'app-task-item',
  standalone: true,
  templateUrl: './task-item.html',
  styleUrl: './task-item.scss',
})
export class TaskItemComponent {
  @Input({ required: true }) task!: Task;

  @Output() deleteRequested = new EventEmitter<string>();
  @Output() statusChanged = new EventEmitter<{ id: string; status: TaskStatus }>();

  onDelete() {
    this.deleteRequested.emit(this.task.id);
  }

  setStatus(status: TaskStatus) {
    this.statusChanged.emit({ id: this.task.id, status });
  }
}