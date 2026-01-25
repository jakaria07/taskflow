import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-task-edit',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './task-edit.html',
  styleUrl: './task-edit.scss',
})
export class TaskEditComponent {
  private readonly initialTitle = 'Demo title';

  readonly titleDraft = signal<string>(this.initialTitle);

  readonly isDirty = computed(() => this.titleDraft().trim() !== this.initialTitle.trim());

  canLeave(): boolean {
    return !this.isDirty();
  }

  onReset(): void {
    this.titleDraft.set(this.initialTitle);
  }
}