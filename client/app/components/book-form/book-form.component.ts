import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Book } from '../../models/book';
import { BookService } from '../../services/book.service';

@Component({
  selector: 'app-book-form',
  templateUrl: './book-form.component.html',
  styleUrls: ['./book-form.component.css']
})
export class BookFormComponent implements OnInit {
  id: string | null = null;
  book: Book = { title: '', author: '', isbn: '', genre: '', copies: 1, status: '', createdAt: '' };

  constructor(
    private bookService: BookService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.id = this.route.snapshot.paramMap.get('id');
    if (this.id) {
      this.bookService.getOne(this.id).subscribe((data) => (this.book = data));
    }
  }

  save(): void {
    const request = this.id
      ? this.bookService.update(this.id, this.book)
      : this.bookService.create(this.book);
    request.subscribe(() => this.router.navigate(['/']));
  }
}
