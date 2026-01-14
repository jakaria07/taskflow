import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TaskBoardComponent } from './features/tasks/task-board/task-board';
import { HeaderComponent } from "./shared/components/header/header";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, TaskBoardComponent, HeaderComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('taskflow');
}
