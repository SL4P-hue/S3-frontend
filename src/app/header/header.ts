import { Component } from '@angular/core';
import {Auth} from './auth/auth';
import {Panier} from './panier/panier';
import {SearchBar} from './search-bar/search-bar';

@Component({
  selector: 'app-header',
  imports: [Auth,Panier,SearchBar],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {

}
