import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject } from 'rxjs';
import { tap } from 'rxjs/operators';
import { Book } from './book';

interface Session { authenticated: boolean; displayName: string; }
@Injectable({ providedIn: 'root' })
export class ApiService {
  private base = '/api';
  loggedIn = new BehaviorSubject<boolean>(false);
  constructor(private http: HttpClient) {}
  session() {
    return this.http.get<Session>(this.base + '/session').pipe(
      tap(result => this.loggedIn.next(result.authenticated)));
  }
  login(data: {username: string; password: string}) {
    return this.http.post<Session>(this.base + '/login', data).pipe(
      tap(result => this.loggedIn.next(result.authenticated)));
  }
  register(data: {username: string; password: string; email: string; displayName: string}) {
    return this.http.post(this.base + '/register', data);
  }
  logout() {
    return this.http.post(this.base + '/logout', {}).pipe(
      tap(() => this.loggedIn.next(false)));
  }
  getBooks() { return this.http.get<Book[]>(this.base + '/books'); }
  getBook(id: string) { return this.http.get<Book>(this.base + '/books/' + id); }
  addBook(book: Book) { return this.http.post<Book>(this.base + '/books', book); }
  editBook(id: string, book: Book) { return this.http.put<Book>(this.base + '/books/' + id, book); }
  deleteBook(id: string) { return this.http.delete(this.base + '/books/' + id); }
}
