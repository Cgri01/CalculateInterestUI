import { HttpInterceptorFn } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { AuthService } from '../services/auth';
import { Observable } from 'rxjs';
import { HttpRequest,
         HttpHandler,
         HttpEvent,
         HttpInterceptor 
        } from '@angular/common/http';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {
  constructor(private authService: AuthService) {}

  intercept(request : HttpRequest<unknown> , next: HttpHandler): Observable<HttpEvent<unknown>> {
    const currentUser = this.authService.currentUserValue;
    if (currentUser && currentUser.token) {
      request = request.clone({
        setHeaders: {
          Authorization: `Bearer ${currentUser.token}`
        }
      });
    }
    return next.handle(request);
  }
}