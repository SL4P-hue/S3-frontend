import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {Footer} from './footer/footer';
import {Header} from './header/header';
import {ListeProducts} from './liste-products/liste-products';
import {Categories} from './categories/categories';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Header,Footer,ListeProducts,Categories],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('my-app');
}
