import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, finalize, map } from 'rxjs';
import { Task, TaskStatus } from '../../../../shared/models/task.model';
import { TaskApiService, TaskCreateDto } from './task-api'; // adjust extension if needed
import { getHttpErrorMessage } from '../../../shared/http/http-error-message';

@Injectable({
  providedIn: 'root',
})
export class TaskStoreService {
  private readonly tasksSubject = new BehaviorSubject<Task[]>([]);
  readonly tasks$: Observable<Task[]> = this.tasksSubject.asObservable();

  private readonly loadingSubject = new BehaviorSubject<boolean>(false);
  readonly loading$: Observable<boolean> = this.loadingSubject.asObservable();

  private readonly errorSubject = new BehaviorSubject<string | null>(null);
  readonly error$: Observable<string | null> = this.errorSubject.asObservable();

  constructor(private readonly api: TaskApiService) {}

  load(opts?: { status?: TaskStatus; q?: string }): void {
    this.loadingSubject.next(true);
    this.errorSubject.next(null);

    this.api
      .getAll(opts)
      .pipe(finalize(() => this.loadingSubject.next(false)))
      .subscribe({
        next: (tasks) => this.tasksSubject.next(tasks),
        error: (err) => this.errorSubject.next(getHttpErrorMessage(err)),
      });
  }

  create(req: { title: string; description?: string }): void {
    this.loadingSubject.next(true);
    this.errorSubject.next(null);

    const dto: TaskCreateDto = {
      title: req.title,
      description: req.description ?? '',
      status: 'todo' as TaskStatus,
      // Remove createId() — let backend generate ID
      // createdAtIso will be set by server (or keep if API allows)
    };

    this.api
      .create(dto)
      .pipe(finalize(() => this.loadingSubject.next(false)))
      .subscribe({
        next: (createdTask) => {
          const current = this.tasksSubject.value;
          this.tasksSubject.next([createdTask, ...current]);
        },
        error: (err) => this.errorSubject.next(getHttpErrorMessage(err)),
      });
  }

  setStatus(id: string, status: TaskStatus): void {
    this.loadingSubject.next(true);
    this.errorSubject.next(null);

    this.api
      .patch(id, { status })
      .pipe(finalize(() => this.loadingSubject.next(false)))
      .subscribe({
        next: (updatedTask) => {
          this.tasksSubject.next(
            this.tasksSubject.value.map((t) => (t.id === id ? updatedTask : t))
          );
        },
        error: (err) => this.errorSubject.next(getHttpErrorMessage(err)),
      });
  }

  delete(id: string): void {
    this.loadingSubject.next(true);
    this.errorSubject.next(null);

    this.api
      .delete(id)
      .pipe(finalize(() => this.loadingSubject.next(false)))
      .subscribe({
        next: () => {
          this.tasksSubject.next(this.tasksSubject.value.filter((t) => t.id !== id));
        },
        error: (err) => this.errorSubject.next(getHttpErrorMessage(err)),
      });
    // ← Removed extra }); here — this was causing syntax error
  }

  // ── Fixed: Proper counts$ without syntax error ──
  readonly counts$ = this.tasks$.pipe(
    map((tasks) => ({
      total: tasks.length,
      todo: tasks.filter((t) => t.status === 'todo').length,
      doing: tasks.filter((t) => t.status === 'doing').length,
      done: tasks.filter((t) => t.status === 'done').length,
    }))
  );
}