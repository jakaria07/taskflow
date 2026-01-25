import { Injectable, computed, signal } from '@angular/core';

const STORAGE_KEY = 'taskflow_is_logged_in';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly loggedIn = signal<boolean>(this.readInitial());

  readonly isLoggedIn = computed(() => this.loggedIn());

  login(): void {
    this.loggedIn.set(true);
    localStorage.setItem(STORAGE_KEY, '1');
  }

  logout(): void {
    this.loggedIn.set(false);
    localStorage.removeItem(STORAGE_KEY);
  }

  private readInitial(): boolean {
    return localStorage.getItem(STORAGE_KEY) === '1';
  }
}