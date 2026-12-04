import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideZonelessChangeDetection()]
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render the cart title and empty state', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Carrinho de compras');
    expect(compiled.querySelector('.empty-state')?.textContent).toContain('Seu carrinho está vazio');
  });

  it('should add and remove items while recalculating the total', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    const coffee = app.products[0];

    app.addItem(coffee);
    app.addItem(coffee);
    expect(app.items()).toEqual([{ ...coffee, quantity: 2 }]);
    expect(app.total()).toBe(25);

    app.removeItem(coffee.id);
    expect(app.items()).toEqual([{ ...coffee, quantity: 1 }]);
    expect(app.total()).toBe(12.5);

    app.removeItem(coffee.id);
    expect(app.items()).toEqual([]);
    expect(app.total()).toBe(0);
  });

  it('should emit the total when it changes', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    const emittedTotals: number[] = [];
    app.totalChanged.subscribe((total) => emittedTotals.push(total));

    app.addItem(app.products[0]);
    app.addItem(app.products[0]);
    app.removeItem(app.products[0].id);

    expect(emittedTotals).toEqual([12.5, 25, 12.5]);
  });
});
