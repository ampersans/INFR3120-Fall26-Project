import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ApiService } from './api.service';
import { Book } from './book';
@Component({ selector: 'app-books', templateUrl: './books.component.html' })
export class BooksComponent implements OnInit {
  title = 'Books';
  Books: Book[] = [];
  error = '';
  constructor(public api: ApiService, private router: Router) {}
  ngOnInit() { this.loadBooks(); }
  loadBooks() { this.api.getBooks().subscribe({ next: books => this.Books = books,
    error: () => this.error = 'Error loading books.' }); }
  deleteBook(id: string | undefined) {
    if (!id || !confirm('Are you sure?')) return;
    this.api.deleteBook(id).subscribe({ next: () => this.loadBooks(), error: err => {
      if (err.status === 401) { this.api.loggedIn.next(false); this.router.navigate(['/login']); }
      else this.error = err.error?.message || 'Error deleting book.';
    }});
  }
}
