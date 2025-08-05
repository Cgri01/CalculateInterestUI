import { Component } from '@angular/core';
import { AuthService } from '../../services/auth';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  standalone: false,
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class Register {
  user = {
    id: 0,
    name: '',
    surname: '',
    email: '',
    password: '',
    //confirmPassword: ''
  }

  constructor( public authService : AuthService , public router : Router) {}

  register() {
    this.authService.register(this.user).subscribe({
      next: () => {
        alert("Kayıt başarılı!");
        this.router.navigate(['/login']);
      } , 
      error: (err) => {
        console.error("Kayıt hatası:", err);
        alert("Kayıt sırasında bir hata oluştu. Lütfen tekrar deneyin.");
      }
    })
  }

}
