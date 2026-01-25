import { HttpErrorResponse } from '@angular/common/http';

export function getHttpErrorMessage(err: unknown): string {
  if (!(err instanceof HttpErrorResponse)) {
    return 'Something went wrong.';
  }

  if (err.status === 0) {
    return 'Network error. Is the API server running?';
  }

  if (err.status === 404) {
    return 'Not found.';
  }

  if (err.status === 401) {
    return 'Unauthorized. Please log in.';
  }

  if (err.status >= 500) {
    return 'Server error. Please try again later.';
  }

  return `Request failed (${err.status}).`;
}