import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { CartService } from '../../../../core/services/cart.service';
import { Product } from '../../../../core/interfaces/product.interface';

@Component({
  selector: 'app-cart-view',
  standalone: false,
  templateUrl: './cart-view.component.html',
  styleUrl: './cart-view.component.css'
})
export class CartViewComponent implements OnInit {
  cartItems$!: Observable<Product[]>;
  totalPrice$!: Observable<number>;

  constructor(private cartService: CartService) { }

  ngOnInit(): void {
    // 1. Obtenemos el stream de productos del carrito
    this.cartItems$ = this.cartService.cart$;

    // 2. Creamos un stream derivado para el precio total
    this.totalPrice$ = this.cartItems$.pipe(
      map(items => {
        // La función reduce suma el precio de cada item en el array
        return items.reduce((acc, item) => acc + item.price, 0);
      })
    );
  }
}
