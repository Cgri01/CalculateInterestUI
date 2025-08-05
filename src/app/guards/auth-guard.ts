import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot, Router } from '@angular/router';
import { AuthService } from '../services/auth';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {
  constructor(private authService: AuthService, private router: Router) {}

  canActivate(
  route: ActivatedRouteSnapshot,
  state: RouterStateSnapshot
): boolean {
  const currentUser = this.authService.currentUserValue;
  
  if (!currentUser?.token) {
    this.router.navigate(['/login']);
    return false;
  }

  // Process sayfası için özel kontrol
  if (state.url.includes('/process')) {
    if (currentUser.role !== 'Admin' && currentUser.role !== 'User') {
      this.router.navigate(['/access-denied']);
      return false;
    }
  }

  return true;
}
}