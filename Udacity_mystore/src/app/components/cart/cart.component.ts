import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CartService, CartItem } from '../../services/cart.service';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css']
})
export class CartComponent {

  items$;

  constructor(private cartService: CartService) {
    this.items$ = this.cartService.items$;
  }

  trackByProductId(_: number, item: CartItem): number {
    return item.product.id;
  }

  getTotal(items: CartItem[]): number {
    return this.cartService.getTotal(items);
  }

  increase(item: CartItem): void {
    this.cartService.updateQuantity(item.product.id, item.quantity + 1);
  }

  decrease(item: CartItem): void {
    if (item.quantity <= 1) {
      this.remove(item);
    } else {
      this.cartService.updateQuantity(item.product.id, item.quantity - 1);
    }
  }

  remove(item: CartItem): void {
    this.cartService.remove(item.product.id);
  }

  clear(): void {
    this.cartService.clear();
  }
}
