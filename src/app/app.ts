import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Home } from './features/home/home';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Home], 
  template: '<app-home></app-home>',  
  styleUrl: './app.css'
})
export class App {
  // ...
}