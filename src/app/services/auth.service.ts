import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private loggedIn$ = new BehaviorSubject<boolean>(this.hasToken());

  // Devuelve un Observable para que los componentes puedan reaccionar
  get isLoggedIn$() {
    return this.loggedIn$.asObservable();
  }

  // Estado actual
  isAuthenticated(): boolean {
    return this.loggedIn$.value;
  }

  login(username: string, password: string) {
    if (username === 'admin' && password === '1234') {
      localStorage.setItem('loggedIn', 'true');
      this.loggedIn$.next(true);
      return true;
    }
    return false;
  }

  logout() {
    localStorage.removeItem('loggedIn');
    this.loggedIn$.next(false);
  }

  private hasToken(): boolean {
    return localStorage.getItem('loggedIn') === 'true';
  }
}
