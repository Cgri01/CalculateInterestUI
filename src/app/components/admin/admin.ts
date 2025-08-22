import { Component , OnInit} from '@angular/core';
import { AuthService } from '../../services/auth';
import { Router } from '@angular/router';

@Component({
  selector: 'app-admin',
  standalone: false,
  templateUrl: './admin.html',
  styleUrl: './admin.css'
})
export class Admin {
  users: any[] = [];
  newUser = {
    id : 0,
    name: '',
    surname: '',
    email: '',
    password: '',
    role : "",
    emailVerified: false
  };

  constructor(private authService: AuthService , private router : Router) {}

  ngOnInit(): void {
    this.authService.getAllUsers().subscribe({
      next: (res) => this.users = res,
      error: () => alert("Kullanıcılar listesi alınamadı!")
    });
  }

  addUser() {
    this.authService.addUser(this.newUser).subscribe({
      next : () => {
        alert("Kullanıcı başarıyla eklendi!");
        this.ngOnInit(); // Kullanıcı listesini güncelle
      },
      error: () => {
        alert("Kullanıcı eklenemedi!");
        console.error("Kullanıcı ekleme hatası");
      }
    });
  }

  updateUser(user: any) {
    this.authService.updateUser(user.id, user).subscribe({
      next : () => {
        alert("Kullanıcı başarıyla güncellendi!");
        this.ngOnInit(); // Kullanıcı listesini güncelle
      },
      error: () => {
        alert("Kullanıcı güncellenemedi!");
        console.error("Kullanıcı güncelleme hatası");
      }
    });
  }

  deleteUser(userId: number) {
    if (confirm("Bu kullanıcıyı silmek istediğinize emin misiniz?")) {
      this.authService.deleteUser(userId).subscribe({
        next: () => {
          alert("Kullanıcı başarıyla silindi!");
          this.ngOnInit(); // Kullanıcı listesini güncelle
        },
        error: () => {
          alert("Kullanıcı silinemedi!");
          console.error("Kullanıcı silme hatası");
        }
      });
    }
  }

}
