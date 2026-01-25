import { Injectable } from '@angular/core';
import { Observable, delay, of, map } from 'rxjs';
import { Task } from '../../../../shared/models/task.model';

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
];

@Injectable({
  providedIn: 'root',
})
export class TaskApiService {
  getAll(): Observable<Task[]> {
    return of(MOCK_TASKS).pipe(delay(400));
  }
  
  getById(id: string): Observable<Task> {
    return of(MOCK_TASKS).pipe(
      delay(300),
      map((tasks) => {
        const task = tasks.find((t) => t.id === id);
        if (!task) {
          throw new Error('Task not found');
        }
        return task;
      })
    );
  }

}