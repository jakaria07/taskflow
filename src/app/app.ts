import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './shared/components/header/header';
import { HttpLoadingService } from './shared/services/http-loading';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HeaderComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  private readonly loading = inject(HttpLoadingService);
  readonly isLoading = this.loading.isLoading;
  protected readonly title = signal('taskflow');
}