import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ApiService } from './api.service';
@Component({ selector: 'app-auth', templateUrl: './auth.component.html' })
export class AuthComponent implements OnInit {
  register = false;
  data = { username: '', password: '', email: '', displayName: '' };
  message = '';
  constructor(private api: ApiService, private route: ActivatedRoute, private router: Router) {}
  ngOnInit() {
    this.route.data.subscribe(data => { this.register = data['register']; this.message = ''; this.data = { username: '', password: '', email: '', displayName: '' }; });
    this.api.session().subscribe({ next: result => { if (result.authenticated) this.router.navigate(['/']); }, error: () => {} });
  }
  submit() {
    if (this.register) {
      this.api.register(this.data).subscribe({ next: () => this.router.navigate(['/login']), error: err => this.message = err.error?.message || 'Registration Error' });
    } else {
      this.api.login(this.data).subscribe({ next: () => this.router.navigate(['/']), error: err => this.message = err.error?.message || 'Authentication Error' });
    }
  }
}
