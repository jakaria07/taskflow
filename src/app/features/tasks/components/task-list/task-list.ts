import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Task, TaskStatus } from '../../../../../shared/models/task.model';
import { TaskItemComponent } from '../task-item/task-item';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [TaskItemComponent],
  templateUrl: './task-list.html',
  styleUrl: './task-list.scss',
})
export class TaskListComponent {
  @Input({ required: true }) tasks!: Task[];

  @Output() deleteRequested = new EventEmitter<string>();
  @Output() statusChanged = new EventEmitter<{ id: string; status: TaskStatus }>();

  onDeleteRequested(id: string) {
    this.deleteRequested.emit(id);
  }

  onStatusChanged(e: { id: string; status: TaskStatus }) {
    this.statusChanged.emit(e);
  }
}