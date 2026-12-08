import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { tap, catchError } from 'rxjs/operators';
import { environment } from '../../environments/environment';
import { User, RegisterData } from '../models/user';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private api = environment.apiUrl;
  user: User | null = null;

  constructor(private http: HttpClient) {}

  get isLoggedIn(): boolean {
    return this.user !== null;
  }

  register(data: RegisterData): Observable<unknown> {
    return this.http.post(`${this.api}/register`, data);
  }

  login(username: string, password: string): Observable<User> {
    return this.http
      .post<User>(`${this.api}/login`, { username, password })
      .pipe(tap((u) => (this.user = u)));
  }

  logout(): Observable<unknown> {
    return this.http.post(`${this.api}/logout`, {}).pipe(tap(() => (this.user = null)));
  }

  checkSession(): Observable<User | null> {
    return this.http.get<User>(`${this.api}/me`).pipe(
      tap((u) => (this.user = u)),
      catchError(() => {
        this.user = null;
        return of(null);
      })
    );
  }
}
