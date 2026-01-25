import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, map } from 'rxjs';
import { Task, TaskStatus } from '../../../../shared/models/task.model';

export interface TaskCreateRequest {
  title: string;
  description?: string;
  tags?: string[];
}

@Injectable({
  providedIn: 'root',
})
export class TaskStoreService {
  private readonly tasksSubject = new BehaviorSubject<Task[]>([
    {
      id: this.createId(),
      title: 'Install Node + Angular CLI',
      status: 'done',
      createdAtIso: new Date().toISOString(),
    },
    {
      id: this.createId(),
      title: 'Learn RxJS streams',
      description: 'So UI can react automatically',
      status: 'doing',
      createdAtIso: new Date().toISOString(),
    },
  ]);

  readonly tasks$: Observable<Task[]> = this.tasksSubject.asObservable();

  readonly counts$ = this.tasks$.pipe(
    map((tasks) => ({
      total: tasks.length,
      todo: tasks.filter((t) => t.status === 'todo').length,
      doing: tasks.filter((t) => t.status === 'doing').length,
      done: tasks.filter((t) => t.status === 'done').length,
    }))
  );

  create(req: TaskCreateRequest): void {
    const tasks = this.tasksSubject.value;

    const newTask: Task = {
      id: this.createId(),
      title: req.title,
      description: req.description,
      status: 'todo',
      createdAtIso: new Date().toISOString(),
    };

    // immutability: new array reference
    this.tasksSubject.next([newTask, ...tasks]);
  }

  delete(id: string): void {
    const tasks = this.tasksSubject.value;
    this.tasksSubject.next(tasks.filter((t) => t.id !== id));
  }

  setStatus(id: string, status: TaskStatus): void {
    const tasks = this.tasksSubject.value;
    this.tasksSubject.next(tasks.map((t) => (t.id === id ? { ...t, status } : t)));
  }

  private createId(): string {
    return typeof crypto !== 'undefined' && 'randomUUID' in crypto
      ? (crypto as Crypto).randomUUID()
      : Date.now().toString(36) + Math.random().toString(36).slice(2);
  }
}