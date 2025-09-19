import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from '../../../../core/services/api.service';
import { Product } from '../../../../core/interfaces/product.interface';

@Component({
  selector: 'app-product-list',
  standalone: false,
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.css',
})
export class ProductListComponent implements OnInit {
  products$!: Observable<Product[]>;

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.products$ = this.apiService.getProducts();
  }
}
