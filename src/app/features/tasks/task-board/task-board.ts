import { Component } from '@angular/core';
import { Task, TaskStatus } from '../../../../shared/models/task.model';
import { TaskCreateComponent, TaskCreateRequest } from '../components/task-create/task-create';
import { TaskListComponent } from '../components/task-list/task-list';
import { TaskStoreService } from '../services/task-store';

@Component({
  selector: 'app-task-board',
  standalone: true,
  imports: [TaskCreateComponent, TaskListComponent],
  templateUrl: './task-board.html',
  styleUrl: './task-board.scss',
})
export class TaskBoardComponent {
  tasks: Task[] = [];

  constructor(private readonly store: TaskStoreService) {
    this.tasks = this.store.getAll();
  }

  onCreateRequested(req: TaskCreateRequest) {
    this.store.create(req);
    this.tasks = this.store.getAll();
  }

  onDeleteRequested(id: string) {
    this.store.delete(id);
    this.tasks = this.store.getAll();
  }

  onStatusChanged(e: { id: string; status: 'todo' | 'doing' | 'done' }) {
    this.store.setStatus(e.id, e.status);
    this.tasks = this.store.getAll();
  }
}