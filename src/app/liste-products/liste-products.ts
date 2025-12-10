import { Component, OnInit, inject } from '@angular/core';
import { CategoryService } from "../services/category";
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-liste-products',
  standalone: true,
  imports: [ CommonModule ],
  templateUrl: './liste-products.html',
  styleUrl: './liste-products.css',
})
export class ListeProducts implements OnInit {
  products: any[] = [];
  categories: any[] = [];

  private categoryService = inject(CategoryService);

  ngOnInit(): void {
    this.categoryService.getAllCategories().subscribe((data) => {
      this.categories = data;
      console.log('Catégories chargées:', this.categories);
    });
  }

}
