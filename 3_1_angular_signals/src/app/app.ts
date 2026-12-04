import { Component, computed, output, signal } from '@angular/core';

interface Product {
  id: string;
  name: string;
  price: number;
}

interface CartItem extends Product {
  quantity: number;
}

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  private readonly itemsState = signal<CartItem[]>([]);
  readonly items = this.itemsState.asReadonly();
  readonly total = computed(() =>
    this.items().reduce((sum, item) => sum + item.quantity * item.price, 0),
  );
  readonly totalChanged = output<number>();

  readonly products: Product[] = [
    { id: 'coffee', name: 'Café', price: 12.5 },
    { id: 'tea', name: 'Chá', price: 8 },
    { id: 'bread', name: 'Pão', price: 6.75 },
  ];

  addItem(product: Product): void {
    const previousTotal = this.total();
    this.itemsState.update((items) => {
      const existingItem = items.find((item) => item.id === product.id);
      if (existingItem) {
        return items.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item,
        );
      }
      return [...items, { ...product, quantity: 1 }];
    });
    this.emitTotalIfChanged(previousTotal);
  }

  removeItem(productId: string): void {
    const previousTotal = this.total();
    this.itemsState.update((items) =>
      items
        .map((item) =>
          item.id === productId ? { ...item, quantity: item.quantity - 1 } : item,
        )
        .filter((item) => item.quantity > 0),
    );
    this.emitTotalIfChanged(previousTotal);
  }

  private emitTotalIfChanged(previousTotal: number): void {
    const currentTotal = this.total();
    if (currentTotal !== previousTotal) {
      this.totalChanged.emit(currentTotal);
    }
  }

  formatCurrency(value: number): string {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
  }
}
