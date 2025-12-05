import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { Product } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private readonly productsUrl = 'assets/data.json';

  constructor(private http: HttpClient) {}

  /**
   * Load all products from the JSON file.
   */
  getAll(): Observable<Product[]> {
    return this.http.get<Product[]>(this.productsUrl);
  }

  /**
   * Convenience helper to fetch a single product by id.
   */
  getById(id: number): Observable<Product | undefined> {
    return this.getAll().pipe(
      map(products => products.find(p => p.id === id))
    );
  }
}
