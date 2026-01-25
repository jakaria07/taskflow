import { Injectable, computed, signal } from '@angular/core';

@Injectable()
export class TaskEditDraftService {
  private readonly initialTitle = signal<string>('Demo title');

  readonly titleDraft = signal<string>(this.initialTitle());

  readonly isDirty = computed(
    () => this.titleDraft().trim() !== this.initialTitle().trim(),
  );

  setInitialTitle(title: string): void {
    const trimmed = title.trim();
    this.initialTitle.set(trimmed);
    this.titleDraft.set(trimmed);
  }

  reset(): void {
    this.titleDraft.set(this.initialTitle());
  }

  canLeave(): boolean {
    return !this.isDirty();
  }
}