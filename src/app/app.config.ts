import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { TokenInterceptor } from './core/interceptors/token.interceptor';
import { routes } from './app.routes';

export const appConfig = [
  provideHttpClient(withInterceptors([TokenInterceptor])),
  provideRouter(routes)
];
