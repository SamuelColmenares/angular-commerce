import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Product } from '../interfaces/product.interface';

@Injectable({
  providedIn: 'root'
})
export class CartService {
private cartItems: Product[] = [];
  // BehaviorSubject mantiene el último valor emitido para nuevos suscriptores
  private cartSubject = new BehaviorSubject<Product[]>([]);

  // Exponemos el estado como un Observable para que los componentes no puedan modificarlo directamente
  public cart$: Observable<Product[]> = this.cartSubject.asObservable();

  constructor() { }

  addToCart(product: Product) {
    this.cartItems.push(product);
    this.cartSubject.next([...this.cartItems]); // Emitimos una nueva copia del array
  }
}
