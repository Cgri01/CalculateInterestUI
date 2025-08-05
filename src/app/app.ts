import { Component, signal } from '@angular/core';
import { AuthService } from './services/auth';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css'
})
export class App {
[x: string]: any;
  protected readonly title = signal('faiz-hesaplama-ui');

  constructor(public authService: AuthService) {}

  logout() {
    this.authService.logout();
  }

}
