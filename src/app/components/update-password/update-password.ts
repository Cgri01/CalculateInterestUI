import { Component } from '@angular/core';
import { AuthService } from '../../services/auth';
import { Router } from '@angular/router';

@Component({
  selector: 'app-update-password',
  standalone: false,
  templateUrl: './update-password.html',
  styleUrl: './update-password.css'
})
export class UpdatePassword {
  users = {
    id : 0 ,
    name: '',
    surname: '',
    email: '',
    password: '',
    role : ""
  };
  updateInfo = {
    email : '',
    oldPassword: '',
    newPassword: ''
  };

  constructor(private authService: AuthService, private router: Router) {}

  ngOnInit(): void {
    this.authService.getAllUsers().subscribe({
      next: (res) => this.users = res,
      error: () => alert("Kullanıcılar listesi alınamadı!")
    });
  }

  updatePasswordSubmit() {
    if (this.updateInfo.email == this.authService.currentUserValue.email){
      this.authService.updatePassword(this.updateInfo).subscribe({
        next: () => {
          //alert("Şifreniz basarıyla guncellendi!")
          //this.router.navigate(["/login"]);
          //Bu şekilde çıkış yapmadıgı için login sayfasına atmıyor.
          alert("Şifreniz basarıyla guncellendi!")
          this.authService.logout();
          this.router.navigate(["/login"]);
        },
        error: (err) => {
          alert("Sifre guncellenemedi! " + err.error);
          console.error("Sifre guncelleme hatası:", err);
        }
      })
    }
    else {
      alert("Güncelleme için kendi e-posta adresinizi giriniz.");
      return;
    }


    
  }

}
