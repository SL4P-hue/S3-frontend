import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-categories',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './categories.html',
  styleUrls: ['./categories.css']
})
export class Categories implements OnInit {

  categories: any[] = [];
  products: any[] = [];
  categoryActive: string = 'Toutes';
  private http = inject(HttpClient);

  ngOnInit(): void {
    this.http.get<any[]>('https://dummyjson.com/products/categories')
      .subscribe(data => this.categories = data);
    this.chargerProduits('Toutes');
  }
  chargerProduits(slug: string, nomAffiche?: string) {
    this.categoryActive = nomAffiche ? nomAffiche : slug;
    this.products = [];
    let url = '';

    if (slug === 'Toutes') {
      url = 'https://dummyjson.com/products';
    } else {
      url = `https://dummyjson.com/products/category/${slug}`;
    }
    this.http.get<any>(url).subscribe(data => {
      this.products = data.products;
      console.log('Produits chargés :', this.products);
    });
  }
}
