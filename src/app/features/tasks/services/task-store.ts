import { Injectable } from '@angular/core';
import { Task, TaskStatus } from '../../../../shared/models/task.model';

export interface TaskCreateRequest {
  title: string;
  description?: string;
}

@Injectable({
  providedIn: 'root',
})
export class TaskStoreService {
  private tasks: Task[] = [
    {
      id: this.createId(),
      title: 'Install Node + Angular CLI',
      status: 'done',
      createdAtIso: new Date().toISOString(),
    },
    {
      id: this.createId(),
      title: 'Move state into a service',
      description: 'So UI stays clean and testable',
      status: 'doing',
      createdAtIso: new Date().toISOString(),
    },
  ];

  getAll(): Task[] {
    return this.tasks;
  }

  create(req: TaskCreateRequest): Task {
    const newTask: Task = {
      id: this.createId(),
      title: req.title,
      description: req.description,
      status: 'todo',
      createdAtIso: new Date().toISOString(),
    };

    this.tasks = [newTask, ...this.tasks];
    return newTask;
  }

  delete(id: string): void {
    this.tasks = this.tasks.filter((t) => t.id !== id);
  }

  setStatus(id: string, status: TaskStatus): void {
    this.tasks = this.tasks.map((t) => (t.id === id ? { ...t, status } : t));
  }

  private createId(): string {
    return typeof crypto !== 'undefined' && 'randomUUID' in crypto
      ? (crypto as Crypto).randomUUID()
      : Date.now().toString(36) + Math.random().toString(36).slice(2);
  }
}