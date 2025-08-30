import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {  EmployeeListComponent } from './pages/employee-list/employee-list.component';
import { EmployeeMedicalComponent } from './pages/employee-medical/employee-medical.component';
import { EmployeeChartsComponent } from './pages/employee-charts/employee-charts.component';
import {  SettingsComponent } from './pages/settings/settings.component';
import {  LoginComponent } from './pages/login/login.component';
import {  NotFoundComponent } from './pages/not-found/not-found.component';
import { AuthGuard } from './auth/auth.guard';

const routes: Routes = [
  { path: '', redirectTo: '/employee-list', pathMatch: 'full' },
  { path: 'employee-list', component: EmployeeListComponent, canActivate:[AuthGuard] },
  { path: 'employee-medical', component: EmployeeMedicalComponent, canActivate:[AuthGuard] },
  { path: 'employee-charts', component: EmployeeChartsComponent, canActivate:[AuthGuard] },
  { path: 'settings', component: SettingsComponent },
  { path: 'login', component: LoginComponent },
  { path: '**', component: NotFoundComponent },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule { }
