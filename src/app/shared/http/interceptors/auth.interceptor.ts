import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from '../../services/auth';                // adjust path if needed
import { TASKFLOW_SKIP_AUTH } from '../http-context-tokens';     // adjust path if needed

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const auth = inject(AuthService);

  // Skip auth if context flag is set (e.g. for login/register calls)
  if (req.context.get(TASKFLOW_SKIP_AUTH) === true) {
    return next(req);
  }

  // If not logged in → proceed without token (or handle redirect/login later)
  if (!auth.isLoggedIn()) {
    return next(req);
  }

  // Demo-only static token (replace with real auth later)
  const token = 'taskflow-demo-token';

  // Clone request and add Authorization header
  const authReq = req.clone({
    setHeaders: {
      Authorization: `Bearer ${token}`,
    },
  });

  // Always return the observable from next()
  return next(authReq);
};