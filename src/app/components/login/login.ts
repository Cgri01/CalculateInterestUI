import { Component , OnInit } from '@angular/core';
import { Injectable } from '@angular/core';
import { AuthService } from '../../services/auth';
import { Router } from '@angular/router';
import { EmailValidator, FormBuilder, FormGroup, Validators } from '@angular/forms';


@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login implements OnInit{

  loginForm : FormGroup;
  loading: boolean = false;
  submitted: boolean = false;
  error: string | null = null;
    
  constructor(
    private formBuilder : FormBuilder,
    private authService : AuthService,
    private router : Router
  ) {
    this.loginForm = this.formBuilder.group({
      email : ["" , [Validators.required , Validators.email]],
      password : ["" , Validators.required]
    });
  }

  ngOnInit() {
    //Zaten giriş yapılmışsa yönlendir:
    if (this.authService.currentUserValue?.token) {
      this.redirectBasedOnRole();
    }
  }

  get f() { return this.loginForm.controls; }


  onSubmit() {
    this.submitted = true;

    if (this.loginForm.invalid){
      return;
    }

    this.loading = true;
    this.authService.login(this.f["email"].value , this.f["password"].value)
      .subscribe({
        next : () => {
          this.redirectBasedOnRole();
        },
        error : error => {
          this.error = 'Email veya şifre hatali';
          this.loading = false;
        }
      });

  }

  private redirectBasedOnRole() {
    if (this.authService.isAdmin) {
      this.router.navigate(["/process"]);

    } else {
      this.router.navigate(["/excel"]);
    }
  }

  

  


}
