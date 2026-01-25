import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { PreloadAllModules, provideRouter, withPreloading } from '@angular/router';

import { routes } from './app.routes';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { provideHttpClient } from '@angular/common/http';
import { TASKFLOW_API_BASE_URL } from './shared/tokens/api-base-url.token';

export const appConfig: ApplicationConfig = {
  providers: [
    { provide: TASKFLOW_API_BASE_URL, useValue: 'http://localhost:3001'},
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes, withPreloading(PreloadAllModules)),
    provideClientHydration(withEventReplay()),
    provideHttpClient()
  ]
};
