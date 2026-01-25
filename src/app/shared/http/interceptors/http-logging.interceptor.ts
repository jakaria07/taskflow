import { HttpInterceptorFn } from '@angular/common/http';
import { finalize } from 'rxjs';

export const httpLoggingInterceptor: HttpInterceptorFn = (req, next) => {
  const started = Date.now();

  return next(req).pipe(
    finalize(() => {
      const ms = Date.now() - started;
      console.log(`[HTTP] ${req.method} ${req.urlWithParams} (${ms}ms)`);
    }),
  );
};