import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ApiService } from './api.service';
import { Book } from './book';
@Component({ selector: 'app-book-form', templateUrl: './book-form.component.html' })
export class BookFormComponent implements OnInit {
  id: string | null = null;
  book: Book = { title: '', author: '', isbn: '', genre: '', copies: 1, status: 'Available', createdAt: '' };
  error = '';
  ready = false;
  constructor(private api: ApiService, private route: ActivatedRoute, private router: Router) {}
  ngOnInit() {
    this.id = this.route.snapshot.paramMap.get('id');
    if (this.id) this.api.getBook(this.id).subscribe({ next: book => {
      this.book = book; this.ready = true;
    }, error: err => this.fail(err) });
    else this.ready = true;
  }
  save() {
    const request = this.id ? this.api.editBook(this.id, this.book) : this.api.addBook(this.book);
    request.subscribe({ next: () => this.router.navigate(['/']), error: err => this.fail(err) });
  }
  fail(err: any) {
    if (err.status === 401) { this.api.loggedIn.next(false); this.router.navigate(['/login']); }
    else this.error = err.error?.message || 'Error saving or loading book.';
  }
}
