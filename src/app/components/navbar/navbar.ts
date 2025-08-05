import { Component , OnInit } from '@angular/core';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-navbar',
  standalone: false,
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class Navbar implements OnInit {
  constructor(private authService: AuthService) {}

  ngOnInit(): void {
    
  }

  logout() {
    this.authService.logout();
  }

}
