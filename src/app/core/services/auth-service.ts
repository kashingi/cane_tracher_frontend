import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { environment } from '../../../environments/environment';
import { UserModel } from '../models/user-model';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  apiUrl = environment.apiUrl;

  constructor(
    private httpClient: HttpClient,
    private router: Router
  ) {}

  private currentUserSubject = new BehaviorSubject<any>(null);
  currentUser$ = this.currentUserSubject.asObservable();

  signup(signupData: any): Observable<UserModel> {
    const signupUrl = `${this.apiUrl}/auth/signup`;

    return this.httpClient.post<UserModel>(signupUrl, signupData);
  }

  login(loginData: any): Observable<any> {
    const loginUrl = `${this.apiUrl}/auth/login`;
    
    return this.httpClient.post<any>(loginUrl, loginData).pipe(
      tap(res => {
        localStorage.setItem('token', res.token);
        this.loadCurrentUser();
      })
    );
  }

  forgotPassword(email: string) {
    const forgotPasswordUrl = `${this.apiUrl}/auth/forgot-password`;
    
    return this.httpClient.post(forgotPasswordUrl, { email });
  }

  logout() {
    localStorage.removeItem('token');
    this.currentUserSubject.next(null);
    this.router.navigate(['/auth/login']);
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  private loadCurrentUser() {
    // You can decode JWT here later
    this.currentUserSubject.next({ name: 'Kashingi Morris', role: 'ADMIN' });
  }
}
