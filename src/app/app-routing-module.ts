import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { FaizExcel } from './components/faiz-excel/faiz-excel';
import { Process } from './components/process/process';
import { Login } from './components/login/login';
import { AuthGuard } from './guards/auth-guard';
import { AdminGuard } from './guards/admin-guard';
import { Register } from './components/register/register';
import { Admin } from './components/admin/admin';
import { UpdatePassword } from './components/update-password/update-password';

const routes: Routes = [
  { path: 'login', component: Login },
  { path: 'register', component: Register },
  { path: 'excel', component: FaizExcel, canActivate: [AuthGuard] },
  { path: 'process', component: Process, canActivate: [AuthGuard , AdminGuard] },
  { path: 'admin', component: Admin, canActivate: [AuthGuard , AdminGuard] },
  { path : "update-password" , component: UpdatePassword, canActivate: [AuthGuard] },
  { path: '', redirectTo: '/excel', pathMatch: 'full' },
  { path: '**', redirectTo: '/excel' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
