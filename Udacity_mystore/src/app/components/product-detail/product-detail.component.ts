import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { Product } from '../../models/product.model';
import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-detail.component.html',
  styleUrls: ['./product-detail.component.css']
})
export class ProductDetailComponent implements OnInit {

  product?: Product | null;
  quantity = 1;
  isLoading = true;
  errorMessage = '';

  constructor(
    private route: ActivatedRoute,
    private productService: ProductService,
    private cartService: CartService
  ) {}

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    const id = Number(idParam);

    if (!idParam || Number.isNaN(id)) {
      this.errorMessage = 'Invalid product id.';
      this.isLoading = false;
      return;
    }

    this.productService.getById(id).subscribe({
      next: product => {
        this.product = product ?? null;
        if (!product) {
          this.errorMessage = 'Product not found.';
        }
        this.isLoading = false;
      },
      error: () => {
        this.errorMessage = 'Failed to load product.';
        this.isLoading = false;
      }
    });
  }

  addToCart(): void {
    if (!this.product) return;
    this.cartService.add(this.product, this.quantity);
  }

  onQuantityChange(event: Event): void {
    const input = event.target as HTMLInputElement | null;
    const value = input?.value ?? '1';

    const parsed = Number(value);
    this.quantity = Number.isNaN(parsed) || parsed <= 0 ? 1 : parsed;
  }
}
