import { Component, Input } from '@angular/core';
import { Product } from '../../../../core/interfaces/product.interface';
import { CartService } from '../../../../core/services/cart.service';

@Component({
  selector: 'app-product-card',
  standalone: false,
  templateUrl: './product-card.component.html',
  styleUrl: './product-card.component.css',
})
export class ProductCardComponent {
  @Input() product!: Product;

  constructor(private cartService: CartService) {}

  onAddToCart() {
    this.cartService.addToCart(this.product);
    alert(`${this.product.title} añadido al carrito!`);
  }
}
