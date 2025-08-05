import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot, Router } from '@angular/router';
import { AuthService } from '../services/auth';

@Injectable({
  providedIn: 'root'
})
export class AdminGuard implements CanActivate {
  constructor(private authService: AuthService, private router: Router) {}

  canActivate(
    next: ActivatedRouteSnapshot,
    state: RouterStateSnapshot): boolean {
    if (this.authService.isAdmin) {
      return true;
    }

    //User rolundekileri /excel sayfasına yönlendir
    if (this.authService.currentUserValue?.role === 'User') {
      this.router.navigate(['/excel']);
    } else {
      this.router.navigate(['/login']);
    }

    
    
    return false;
  }
}