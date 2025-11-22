import { Component } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-secret-page',
  imports: [],
  templateUrl: './secret-page.component.html',
  styleUrl: './secret-page.component.css',
})
export class SecretPageComponent {
  constructor(private auth: AuthService, private router: Router) {}
  logout() {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}
