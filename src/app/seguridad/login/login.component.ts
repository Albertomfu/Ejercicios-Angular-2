import { Component } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
})
export class LoginComponent {
  error = false;

  constructor(private auth: AuthService, private router: Router) {}

  login(username: string, password: string) {
    this.auth.login(username, password);

    if (this.auth.isAuthenticated()) {
      this.router.navigate(['/secret']);
    } else {
      this.error = true;
    }
  }
}
