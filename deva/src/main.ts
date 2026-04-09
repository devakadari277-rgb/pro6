import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { AppComponent } from './app/app.component';
import { Component } from '@angular/core';

// Simple inline components (no extra files)
@Component({
  standalone: true,
  template: `<h2>Home Page</h2><p>Welcome to Home</p>`
})
class HomeComponent {}

@Component({
  standalone: true,
  template: `<h2>About Page</h2><p>This is About</p>`
})
class AboutComponent {}

@Component({
  standalone: true,
  template: `<h2>Contact Page</h2><p>This is Contact</p>`
})
class ContactComponent {}

bootstrapApplication(AppComponent, {
  providers: [
    provideRouter([
      { path: '', component: HomeComponent },
      { path: 'home', component: HomeComponent },
      { path: 'about', component: AboutComponent },
      { path: 'contact', component: ContactComponent }
    ])
  ]
});