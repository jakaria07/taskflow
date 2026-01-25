import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { PreloadAllModules, provideRouter, withPreloading } from '@angular/router';

import { routes } from './app.routes';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { provideHttpClient, withFetch, withInterceptors } from '@angular/common/http';
import { TASKFLOW_API_BASE_URL } from './shared/tokens/api-base-url.token';
import { httpLoggingInterceptor } from './shared/http/interceptors/http-logging.interceptor';
import { authInterceptor } from './shared/http/interceptors/auth.interceptor';
import { loadingInterceptor } from './shared/http/interceptors/loading.interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes, withPreloading(PreloadAllModules)),
    provideClientHydration(withEventReplay()),
    provideHttpClient(withFetch(),
      withInterceptors([loadingInterceptor, authInterceptor, httpLoggingInterceptor]),
    ),
    { provide: TASKFLOW_API_BASE_URL, useValue: 'http://localhost:3001' },
  ]
};
