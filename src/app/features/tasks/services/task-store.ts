import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, finalize, map } from 'rxjs';
import { Task, TaskStatus } from '../../../../shared/models/task.model';
import { TaskApiService } from './task-api';  // adjust filename if needed (task-api.ts or task-api.service.ts)

@Injectable({
  providedIn: 'root',
})
export class TaskStoreService {
  // ── This is the missing piece ──
  private readonly tasksSubject = new BehaviorSubject<Task[]>([]);

  // Public observable that components subscribe to / convert to signal
  readonly tasks$: Observable<Task[]> = this.tasksSubject.asObservable();

  // Loading state
  private readonly loadingSubject = new BehaviorSubject<boolean>(false);
  readonly loading$: Observable<boolean> = this.loadingSubject.asObservable();

  // Error state
  private readonly errorSubject = new BehaviorSubject<string | null>(null);
  readonly error$: Observable<string | null> = this.errorSubject.asObservable();

  constructor(private readonly api: TaskApiService) {}

  load(): void {
    this.loadingSubject.next(true);
    this.errorSubject.next(null);

    this.api
      .getAll()
      .pipe(finalize(() => this.loadingSubject.next(false)))
      .subscribe({
        next: (tasks) => this.tasksSubject.next(tasks),     // ← now tasksSubject exists
        error: () => this.errorSubject.next('Failed to load tasks'),
      });
  }

  // Create new task (local only for now)
  create(request: { title: string; description?: string }): void {
    const newTask: Task = {
      id: 'temp-' + Date.now() + '-' + Math.random().toString(36).slice(2, 8),
      title: request.title,
      description: request.description ?? '',
      status: 'todo' as TaskStatus,
      createdAtIso: new Date().toISOString(),
    };

    const current = this.tasksSubject.value;
    this.tasksSubject.next([...current, newTask]);
  }

  // Delete task
  delete(id: string): void {
    const current = this.tasksSubject.value;
    this.tasksSubject.next(current.filter(t => t.id !== id));
  }

  // Change status
  setStatus(id: string, status: TaskStatus): void {
    const current = this.tasksSubject.value;
    this.tasksSubject.next(
      current.map(t => (t.id === id ? { ...t, status } : t))
    );
  }

  // Counts derived from tasks$
  readonly counts$ = this.tasks$.pipe(
    map(tasks => ({
      total: tasks.length,
      todo: tasks.filter(t => t.status === 'todo').length,
      doing: tasks.filter(t => t.status === 'doing').length,
      done: tasks.filter(t => t.status === 'done').length,
    }))
  );
}