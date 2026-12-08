import { Component, OnInit } from '@angular/core';
import { Book } from '../../models/book';
import { BookService } from '../../services/book.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-book-list',
  templateUrl: './book-list.component.html',
  styleUrls: ['./book-list.component.css']
})
export class BookListComponent implements OnInit {
  title = 'Books';
  books: Book[] = [];

  constructor(private bookService: BookService, public auth: AuthService) {}

  ngOnInit(): void {
    this.bookService.getAll().subscribe((data) => (this.books = data));
  }

  remove(book: Book): void {
    if (!book._id) {
      return;
    }
    this.bookService.remove(book._id).subscribe(() => {
      this.books = this.books.filter((b) => b._id !== book._id);
    });
  }
}
