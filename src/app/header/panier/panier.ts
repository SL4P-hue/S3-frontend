import { Component } from '@angular/core';

@Component({
  selector: 'app-panier',
  imports: [],
  templateUrl: './panier.html',
  styleUrl: './panier.css',
})
export class Panier {
  count: number = 0;
  inc(){
    this.count = this.count + 1 ;
  }

}
