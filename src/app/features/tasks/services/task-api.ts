import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { Task, TaskStatus } from '../../../../shared/models/task.model';
import { TASKFLOW_API_BASE_URL } from '../../../shared/tokens/api-base-url.token';

// ── FIXED: Only fields the client should provide ──
export type TaskCreateDto = {
  title: string;
  description?: string;
  status?: TaskStatus;   // optional — defaults to 'todo' if you want
};

export type TaskPatchDto = Partial<Pick<Task, 'title' | 'description' | 'status'>>;

@Injectable({
  providedIn: 'root',
})
export class TaskApiService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = inject(TASKFLOW_API_BASE_URL);

  getAll(opts?: { status?: TaskStatus; q?: string }): Observable<Task[]> {
    let params = new HttpParams();

    if (opts?.status) params = params.set('status', opts.status);
    if (opts?.q) params = params.set('q', opts.q);

    return this.http.get<Task[]>(`${this.baseUrl}/tasks`, { params });
  }

  getById(id: string): Observable<Task> {
    return this.http.get<Task>(`${this.baseUrl}/tasks/${id}`);
  }

  create(dto: TaskCreateDto): Observable<Task> {
    return this.http.post<Task>(`${this.baseUrl}/tasks`, dto);
  }

  patch(id: string, dto: TaskPatchDto): Observable<Task> {
    return this.http.patch<Task>(`${this.baseUrl}/tasks/${id}`, dto);
  }

  delete(id: string): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/tasks/${id}`);
  }
}