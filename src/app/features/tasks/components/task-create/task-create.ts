import { Component, EventEmitter, Output } from '@angular/core';
import { AbstractControl, FormArray, FormControl, FormGroup, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { DestroyRef, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { debounceTime, distinctUntilChanged, map } from 'rxjs';

const trimmedRequired = (control: AbstractControl): ValidationErrors | null => {
  const v = (control.value ?? '') as string;
  return v.trim().length ? null : { required: true };
};

export interface TaskCreateRequest {
  title: string;
  description?: string;
  tags?: string[];
}

@Component({
  selector: 'app-task-create',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './task-create.html',
  styleUrl: './task-create.scss',
})
export class TaskCreateComponent {
  submitted = false;

  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    this.title.valueChanges
      .pipe(
        map((v) => v.replace(/\s+/g, ' ').trim()),
        debounceTime(150),
        distinctUntilChanged(),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe((normalized) => {
        if (normalized !== this.title.value) {
          this.title.setValue(normalized, { emitEvent: false });
        }
      });
  }

  readonly form = new FormGroup({
    title: new FormControl('', {
      nonNullable: true,
      validators: [trimmedRequired, Validators.minLength(3)],
    }),
    description: new FormControl('', {
      nonNullable: true,
      validators: [Validators.maxLength(200)],
    }),
    tags: new FormArray<FormControl<string>>([]),
  });

  @Output() createRequested = new EventEmitter<TaskCreateRequest>();

  get title() {
    return this.form.controls.title;
  }

  get tags() {
    return this.form.controls.tags;
  }

  addTag() {
    this.tags.push(new FormControl('', { nonNullable: true }));
  }

  removeTag(i: number) {
    this.tags.removeAt(i);
  }

  create() {
    this.submitted = true;

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const title = this.form.controls.title.value.trim();
    const description = this.form.controls.description.value.trim();

    const tags = this.tags.controls
      .map((c) => c.value.trim())
      .filter((t) => t.length > 0);

    this.createRequested.emit({
      title,
      description: description ? description : undefined,
      tags: tags.length ? tags : undefined,
    });

    this.form.reset({ title: '', description: '' });
    this.submitted = false;
  }
}