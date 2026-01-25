import { Injectable, inject } from '@angular/core';
import { Observable, delay, of } from 'rxjs';
import { Task } from '../../../../shared/models/task.model';
import { TASKFLOW_API_BASE_URL } from '../../../shared/tokens/api-base-url.token';

const MOCK_TASKS: Task[] = [
  {
    id: 't1',
    title: 'Mock: Learn HttpClient',
    description: 'Chapter 13 এ real API connect করবো',
    status: 'todo',
    createdAtIso: new Date().toISOString(),
  },
  {
    id: 't2',
    title: 'Mock: Add interceptors',
    status: 'doing',
    createdAtIso: new Date().toISOString(),
  },
  // Add one more so you can test details page
  {
    id: 't3',
    title: 'Mock: Implement Task Details page',
    description: 'Resolver + details component',
    status: 'done',
    createdAtIso: new Date().toISOString(),
  }
];

@Injectable({
  providedIn: 'root',
})
export class TaskApiService {
  private readonly baseUrl = inject(TASKFLOW_API_BASE_URL);
  getAll(): Observable<Task[]> {
    return of(MOCK_TASKS).pipe(delay(400));
  }

  // ── Add this method for the resolver ──
  getById(id: string): Observable<Task> {
    const task = MOCK_TASKS.find(t => t.id === id);

    if (task) {
      return of(task).pipe(delay(300)); // simulate network
    }

    // Simulate 404 — resolver will catch and redirect
    return of(null as any).pipe(
      delay(300),
      // You can throw error here instead if you prefer
    );
  }
}