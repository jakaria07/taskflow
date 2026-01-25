import { Component, computed } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { Task } from '../../../../shared/models/task.model';

@Component({
  selector: 'app-task-details',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './task-details.html',
  styleUrl: './task-details.scss',
})
export class TaskDetailsComponent {
  private readonly resolvedTask;
  readonly task;

  constructor(private readonly route: ActivatedRoute) {
    this.resolvedTask = toSignal(
      this.route.data.pipe(map((d) => d['task'] as Task | null | undefined)),
      { initialValue: null },
    );
    
    this.task = computed(() => this.resolvedTask() ?? null);
  }
}