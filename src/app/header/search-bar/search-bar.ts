import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-search-bar',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './search-bar.html',
  styleUrl: './search-bar.css',
})
export class SearchBar {
  searchTerm: string = '';
  private productService = inject(ProductService);
  onSearch() {
    console.log('Recherche lancée pour :', this.searchTerm);
    this.productService.searchProducts(this.searchTerm);
  }
}
