import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private http = inject(HttpClient);

  private productsSubject = new BehaviorSubject<any[]>([]);
  products$ = this.productsSubject.asObservable();

  loadAllProducts() {
    this.http.get<any>('https://dummyjson.com/products').subscribe(data => {
      this.productsSubject.next(data.products);
    });
  }

  searchProducts(query: string) {
    if (!query.trim()) {
      this.loadAllProducts();
      return;
    }
    this.http.get<any>(`https://dummyjson.com/products/search?q=${query}`)
      .subscribe(data => {
        this.productsSubject.next(data.products);
      });
  }
}
