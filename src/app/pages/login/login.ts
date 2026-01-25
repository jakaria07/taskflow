import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { AuthService } from '../../shared/services/auth';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  private readonly rawReturnUrl = toSignal(
    this.route.queryParamMap.pipe(map((qm) => qm.get('returnUrl'))),
    { initialValue: null }
  );

  readonly returnUrl = computed(() => {
    const v = this.rawReturnUrl();
    const trimmed = v?.trim();

    if (!trimmed) {
      return '/tasks';
    }

    // simple safety: only allow in-app relative URLs
    return trimmed.startsWith('/') ? trimmed : '/tasks';
  });

  onLoginClicked(): void {
    this.auth.login();
    void this.router.navigateByUrl(this.returnUrl(), { replaceUrl: true });
  }
}