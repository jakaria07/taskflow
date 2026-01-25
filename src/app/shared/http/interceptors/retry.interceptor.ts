import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { retry, throwError, timer } from 'rxjs';

export const retryInterceptor: HttpInterceptorFn = (req, next) => {
  return next(req).pipe(
    retry({
      count: 2,
      delay: (err, retryCount) => {
        if (err instanceof HttpErrorResponse) {
          const retriable = err.status === 0 || err.status >= 500;
          if (!retriable) {
            return throwError(() => err);
          }
        }

        // simple backoff: 300ms, 600ms
        return timer(300 * retryCount);
      },
    }),
  );
};