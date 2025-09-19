import { Routes } from '@angular/router';
import { RootComponent } from './layout/root/root.component';
import { LoginComponent } from './auth/login/login.component';
import { RegisterComponent } from './auth/register/register.component';
import { FormComponent } from './emissions/form/form.component';
import { HistoryComponent } from './emissions/history/history.component';
export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' }, // root goes to login
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },

  {
    path: '',
    component: RootComponent, // has navbar + <router-outlet>
    children: [
      { path: 'emissions/form', component: FormComponent },
      { path: 'emissions/history', component: HistoryComponent }
    ]
  },

  { path: '**', redirectTo: 'login' } // catch-all
];
