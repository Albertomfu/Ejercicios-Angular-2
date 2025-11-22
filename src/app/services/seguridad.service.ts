import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class SeguridadService {
  private isLoggedIn = false; // declarar propiedad fuera del constructor

  constructor() {}

  login(username: string, password: string) {
    if (username === 'admin' && password === '1234') {
      this.isLoggedIn = true;
      localStorage.setItem('loggedIn', 'true');
    }
  }

  isAuthenticated(): boolean {
    return this.isLoggedIn || localStorage.getItem('loggedIn') === 'true';
  }

  logout() {
    this.isLoggedIn = false;
    localStorage.removeItem('loggedIn');
  }
}
