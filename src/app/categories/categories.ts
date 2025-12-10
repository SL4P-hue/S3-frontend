import { Component, OnInit, inject } from '@angular/core';
import { CategoryService } from "../services/category";
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
@Component({
  selector: 'app-categories',
  standalone: true,
  imports: [ CommonModule ],
  templateUrl: './categories.html',
  styleUrl: './categories.css',
})
export class Categories implements OnInit {
  products: any[] = [];
  categories: any[] = [];
  private http = inject(HttpClient);
  private categoryService = inject(CategoryService);

  // DANS list-products.component.ts

  ngOnInit(): void {
    // 1. Récupération des PRODUITS
    // Attention : on doit utiliser 'data.products' car l'API renvoie un objet
    this.http.get<any>('https://dummyjson.com/products').subscribe({
      next: (data) => {
        this.products = data.products; // <--- C'EST ICI LA CLÉ
        console.log('Produits chargés:', this.products);
      },
      error: (e) => console.error('Erreur produits:', e)
    });

    // 2. Récupération des CATÉGORIES
    this.http.get<any[]>('https://dummyjson.com/products/categories').subscribe({
      next: (data) => {
        this.categories = data;
        console.log('Catégories chargées:', this.categories);
      },
      error: (e) => console.error('Erreur catégories:', e)
    });
  }

}
