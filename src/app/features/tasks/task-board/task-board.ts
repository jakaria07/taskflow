import { Component, computed, effect, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { TaskCreateComponent, TaskCreateRequest } from '../components/task-create/task-create';
import { TaskListComponent } from '../components/task-list/task-list';
import { TaskStoreService } from '../services/task-store';
import { AsyncPipe, CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';

type TaskFilter = 'all' | 'todo' | 'doing' | 'done';

@Component({
  selector: 'app-task-board',
  standalone: true,
  imports: [TaskCreateComponent, TaskListComponent, CommonModule, AsyncPipe, RouterOutlet],
  templateUrl: './task-board.html',
  styleUrl: './task-board.scss',
})
export class TaskBoardComponent {
  private readonly filter = signal<TaskFilter>('all');

  readonly tasks!: ReturnType<typeof toSignal<any[]>>;
  readonly counts!: ReturnType<typeof toSignal<{ total: number; todo: number; doing: number; done: number }>>;

  readonly filteredTasks = computed(() => {
    const f = this.filter();
    const list = this.tasks() as any[];
    return f === 'all' ? list : list.filter((t) => t.status === f);
  });

  constructor(readonly store: TaskStoreService) {
    this.tasks = toSignal(this.store.tasks$, { initialValue: [] });
    this.counts = toSignal(this.store.counts$, {
      initialValue: { total: 0, todo: 0, doing: 0, done: 0 },
    });
    const stored = localStorage.getItem('taskflow_filter') as TaskFilter | null;
    if (stored === 'all' || stored === 'todo' || stored === 'doing' || stored === 'done') {
      this.filter.set(stored);
    }

    effect(() => {
      localStorage.setItem('taskflow_filter', this.filter());
    });
  }

  setFilter(f: TaskFilter) {
    this.filter.set(f);
  }

  onCreateRequested(req: TaskCreateRequest) {
    this.store.create(req);
  }

  onDeleteRequested(id: string) {
    this.store.delete(id);
  }

  onStatusChanged(e: { id: string; status: 'todo' | 'doing' | 'done' }) {
    this.store.setStatus(e.id, e.status);
  }
}