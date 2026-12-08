import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { RegisterData } from '../../models/user';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  data: RegisterData = { username: '', displayName: '', email: '', password: '' };
  message = '';

  constructor(private auth: AuthService, private router: Router) {}

  submit(): void {
    this.auth.register(this.data).subscribe({
      next: () => this.router.navigate(['/']),
      error: (err) =>
        (this.message = err && err.status === 409 ? 'User already exists' : 'Registration Error')
    });
  }
}
