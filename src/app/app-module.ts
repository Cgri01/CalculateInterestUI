import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { FaizExcel } from './components/faiz-excel/faiz-excel';
import { Process } from './components/process/process';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { FormsModule , ReactiveFormsModule} from '@angular/forms';
import { Login } from './components/login/login';
import { AuthGuard } from './guards/auth-guard';
import { AdminGuard } from './guards/admin-guard';
import { Navbar } from './components/navbar/navbar';
import {HTTP_INTERCEPTORS} from '@angular/common/http';
import { AuthInterceptor } from './interceptors/auth-interceptor';
import { Register } from './components/register/register';
import { Admin } from './components/admin/admin';
import { UpdatePassword } from './components/update-password/update-password';


@NgModule({
  declarations: [
    App,
    FaizExcel,
    Process,
    Login,
    Navbar,
    Register,
    Admin,
    UpdatePassword,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    FormsModule,
    ReactiveFormsModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
    AuthGuard,
    AdminGuard,
    { provide: HTTP_INTERCEPTORS, useClass: AuthInterceptor, multi: true }
  ],
  bootstrap: [App]
})
export class AppModule { }
