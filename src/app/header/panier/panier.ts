import { Component } from '@angular/core';
import { AgGridAngular } from 'ag-grid-angular';

@Component({
  selector: 'app-panier',
  standalone: true,
  imports: [AgGridAngular],
  templateUrl: './panier.html',
  styleUrls: ['./panier.css'],
})
export class Panier {
  count = 0;
  /*
    colDefs: any[] = [
      { field: 'Produit' },
      { field: 'Quantité' },
      { field: 'prix_Unit' },
      { field: 'prix_Tot' }
    ];

    rowData: any[] = [
      { Produit: "MacBook Pro", Quantité: 2, prix_Unit: 15000, prix_Tot: 30000 },
      { Produit: "MacBook Air", Quantité: 1, prix_Unit: 12000, prix_Tot: 12000 },
      { Produit: "AirPods Pro", Quantité: 3, prix_Unit: 1500, prix_Tot: 4500 },
    ];
   */
  inc() {
    this.count++;
  }
}
