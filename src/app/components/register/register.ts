import { Component } from '@angular/core';
import { AuthService } from '../../services/auth';
import { Router } from '@angular/router';
import { EmailValidator, Form, FormBuilder , FormGroup , Validators } from '@angular/forms';

@Component({
  selector: 'app-register',
  standalone: false,  
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class Register {

  emailForm : FormGroup;
  registerForm : FormGroup;
  showVerificationStep = false; // İkinci adımı kontrol için
  verificationCode = '';

  // constructor(private authservice: AuthService, private router: Router, private fb: FormBuilder) {
  //   this.registerForm = this.fb.group({
  //     name: ['', Validators.required , Validators.minLength(3)],
  //     surname: ['', Validators.required , Validators.minLength(3)],
  //     email: ["" , [Validators.required , Validators.email]],
  //     password: ["", [Validators.required , Validators.minLength(6)]],
  //     confirmPassword: ["", [Validators.required , Validators.minLength(6)]],
  //     verificationCode: ['', Validators.required]
  //   }, {validator : this.passwordMatchValidator});
  // }


  constructor(private authService: AuthService , private router : Router , private fb : FormBuilder) {

    //sade email formu:
    this.emailForm = this.fb.group({
      email : ["" , [Validators.required , Validators.email]]
    })

    //Register Formu:
    this.registerForm = this.fb.group({

      name: ['', [Validators.required, Validators.minLength(3)]],
      surname: ['', [Validators.required, Validators.minLength(3)]],
      password: ["", [Validators.required, Validators.minLength(6)]],
      confirmPassword: ["", [Validators.required, Validators.minLength(6)]],
      verificationCode: ['', Validators.required]
    }, { validator: this.passwordMatchValidator });

  }



  passwordMatchValidator(form: FormGroup) {
    return form.get('password')?.value === form.get('confirmPassword')?.value ? null : { mismatch: true };
  }

  onRequestCode() {
    if (this.emailForm.invalid) {
      alert("Lütfen geçerli bir email adresi giriniz");
      return;
    }

    const email = this.emailForm.get("email")?.value;
    this.authService.requestVerification(email).subscribe({
      next: () => {
        alert("Doğrulama kodu gönderildi, lütfen email adresinizi kontrol edin.");
        this.showVerificationStep = true;
      },
      error: (err) => {
        console.error("Doğrulama kodu gönderilemedi:", err);
        alert("Doğrulama kodu gönderilemedi, lütfen tekrar deneyin.");
      }
    });
  }
      
  //Kodu göndererek kayıt işlemini başlatma:
  completeRegistration() {
    if (this.registerForm.invalid) {
      alert("Lütfen tüm alanları doldurun!");
      return;
    }

    const { confirmPassword, ...userData } = this.registerForm.value;
    // emailForm’dan e-maili ekliyoruz
    userData.email = this.emailForm.get('email')?.value;

    this.authService.registerWithVerification(userData, this.registerForm.get('verificationCode')?.value).subscribe({
      next: () => {
        alert("Kayıt başarılı! Giriş yapabilirsiniz.");
        this.router.navigate(['/login']);
      },
      error: (err) => {
        console.error("Kayıt hatası:", err);
        alert('Kayıt sırasında hata: ' + err.error?.message);
      }
    });
  }
  
    

  // user = {
  //   id: 0,
  //   name: '',
  //   surname: '',
  //   email: '',
  //   password: '',
  //   //confirmPassword: ''
  // }

  // constructor( public authService : AuthService , public router : Router) {}

  // register() {
  //   this.authService.register(this.user).subscribe({
  //     next: () => {
  //       alert("Kayıt başarılı!");
  //       this.router.navigate(['/login']);
  //     } , 
  //     error: (err) => {
  //       console.error("Kayıt hatası:", err);
  //       alert("Kayıt sırasında bir hata oluştu. Lütfen tekrar deneyin.");
  //     }
  //   })
  // }

}
