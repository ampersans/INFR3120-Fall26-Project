import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { RouterModule } from '@angular/router';
import { AppComponent } from './app.component';
import { BooksComponent } from './books.component';
import { BookFormComponent } from './book-form.component';
import { AuthComponent } from './auth.component';
import { AuthGuard } from './auth.guard';

@NgModule({
  declarations: [AppComponent, BooksComponent, BookFormComponent, AuthComponent],
  imports: [BrowserModule, FormsModule, HttpClientModule, RouterModule.forRoot([
    { path: '', component: BooksComponent },
    { path: 'login', component: AuthComponent, data: { register: false } },
    { path: 'register', component: AuthComponent, data: { register: true } },
    { path: 'add', component: BookFormComponent, canActivate: [AuthGuard] },
    { path: 'edit/:id', component: BookFormComponent, canActivate: [AuthGuard] },
    { path: '**', redirectTo: '' }
  ])],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
