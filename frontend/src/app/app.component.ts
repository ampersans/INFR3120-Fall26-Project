import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ApiService } from './api.service';
@Component({ selector: 'app-root', templateUrl: './app.component.html' })
export class AppComponent implements OnInit {
  title = 'Book of JTA';
  error = '';
  constructor(public api: ApiService, private router: Router) {}
  ngOnInit() { this.api.session().subscribe({ error: () => this.error = 'Could not check login status.' }); }
  logout() {
    this.api.logout().subscribe({ next: () => this.router.navigate(['/login']),
      error: () => this.error = 'Logout failed.' });
  }
}
