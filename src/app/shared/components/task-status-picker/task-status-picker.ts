import { Component, forwardRef } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { TaskStatus } from '../../../../shared/models/task.model';

@Component({
  selector: 'app-task-status-picker',
  standalone: true,
  templateUrl: './task-status-picker.html',
  styleUrl: './task-status-picker.scss',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => TaskStatusPickerComponent),
      multi: true,
    },
  ],
})
export class TaskStatusPickerComponent implements ControlValueAccessor {
  value: TaskStatus | null = null;
  disabled = false;

  private onChange: (v: TaskStatus | null) => void = () => {};
  private onTouched: () => void = () => {};

  writeValue(v: TaskStatus | null): void {
    this.value = v;
  }

  registerOnChange(fn: (v: TaskStatus | null) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
  }

  select(v: TaskStatus) {
    if (this.disabled) return;
    this.value = v;
    this.onChange(v);
    this.onTouched();
  }
}