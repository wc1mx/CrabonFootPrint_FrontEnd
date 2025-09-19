import { Component } from '@angular/core';
import { AuthService } from '../auth.service';
import {Router, RouterLink} from '@angular/router';
import {FormsModule} from '@angular/forms';
import {CommonModule} from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  templateUrl: './login.component.html',
  imports: [
    CommonModule,
    FormsModule,
    RouterLink
  ],
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  email = '';
  password = '';
  error = '';

  constructor(private authService: AuthService, private router: Router) {}

  login() {
    this.error = '';
    this.authService.login(this.email, this.password).subscribe({
      next: (res) => {
        // Token is already stored in localStorage by AuthService
        this.router.navigate(['/emissions/form']); // Redirect after success
      },
      error: (err) => {
        // Display backend error
        if (err.status === 401) {
          this.error = 'Invalid email or password';
        } else {
          this.error = 'Server error, try again later';
        }
      }
    });
  }
}
