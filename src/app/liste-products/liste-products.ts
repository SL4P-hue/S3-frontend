import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CategoryService } from "../services/category";
import { ProductService } from "../services/product.service";

@Component({
  selector: 'app-liste-products',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './liste-products.html',
  styleUrl: './liste-products.css',
})
export class ListeProducts implements OnInit {
  products: any[] = [];
  categories: any[] = [];

  private categoryService = inject(CategoryService);
  private productService = inject(ProductService);

  ngOnInit(): void {
    this.categoryService.getAllCategories().subscribe((data) => {
      this.categories = data;
    });

    this.productService.loadAllProducts();

    this.productService.products$.subscribe((data) => {
      this.products = data;
      console.log('Produits mis à jour dans la liste :', this.products);
    });
  }
}
