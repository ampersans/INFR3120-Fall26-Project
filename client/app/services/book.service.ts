import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Book } from '../models/book';

@Injectable({
  providedIn: 'root'
})
export class BookService {
  private url = `${environment.apiUrl}/books`;

  constructor(private http: HttpClient) {}

  getAll(): Observable<Book[]> {
    return this.http.get<Book[]>(this.url);
  }

  getOne(id: string): Observable<Book> {
    return this.http.get<Book>(`${this.url}/${id}`);
  }

  create(book: Book): Observable<Book> {
    return this.http.post<Book>(this.url, book);
  }

  update(id: string, book: Book): Observable<Book> {
    return this.http.put<Book>(`${this.url}/${id}`, book);
  }

  remove(id: string): Observable<unknown> {
    return this.http.delete(`${this.url}/${id}`);
  }
}
