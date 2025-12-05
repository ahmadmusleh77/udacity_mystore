import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Product } from '../models/product.model';

export interface CartItem {
  product: Product;
  quantity: number;
}

const STORAGE_KEY = 'udacity_mystore_cart';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private readonly itemsSubject = new BehaviorSubject<CartItem[]>(this.restore());
  readonly items$ = this.itemsSubject.asObservable();

  /**
   * Current snapshot of items (synchronous read).
   */
  get items(): CartItem[] {
    return this.itemsSubject.value;
  }

  add(product: Product, quantity: number = 1): void {
    if (quantity <= 0) {
      return;
    }
    const items = [...this.itemsSubject.value];
    const index = items.findIndex(i => i.product.id === product.id);

    if (index >= 0) {
      items[index] = {
        ...items[index],
        quantity: items[index].quantity + quantity
      };
    } else {
      items.push({ product, quantity });
    }

    this.update(items);
  }

  updateQuantity(productId: number, quantity: number): void {
    const items = this.itemsSubject.value.map(item => {
      if (item.product.id !== productId) {
        return item;
      }
      return { ...item, quantity: Math.max(1, quantity) };
    });
    this.update(items);
  }

  remove(productId: number): void {
    const items = this.itemsSubject.value.filter(i => i.product.id != productId);
    this.update(items);
  }

  clear(): void {
    this.update([]);
  }

  getTotal(items: CartItem[] = this.itemsSubject.value): number {
    return items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  }

  // ----- persistence helpers -----

  private update(items: CartItem[]): void {
    this.itemsSubject.next(items);
    this.persist(items);
  }

  private restore(): CartItem[] {
    try {
      const raw = typeof localStorage !== 'undefined' ? localStorage.getItem(STORAGE_KEY) : null;
      if (!raw) {
        return [];
      }
      const parsed = JSON.parse(raw) as CartItem[];
      // normalise quantities
      return parsed.map(item => ({
        ...item,
        quantity: Math.max(1, item.quantity || 1)
      }));
    } catch {
      return [];
    }
  }

  private persist(items: CartItem[]): void {
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
      }
    } catch {
      // ignore storage errors (e.g. in private mode)
    }
  }
}
