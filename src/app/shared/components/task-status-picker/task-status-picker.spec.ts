import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TaskStatusPicker } from './task-status-picker';

describe('TaskStatusPicker', () => {
  let component: TaskStatusPicker;
  let fixture: ComponentFixture<TaskStatusPicker>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TaskStatusPicker]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TaskStatusPicker);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
