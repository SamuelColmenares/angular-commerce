import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { CartRoutingModule } from './cart-routing.module';
import { CartViewComponent } from './components/cart-view/cart-view.component';
import { SharedModule } from '../../shared/shared.module';


@NgModule({
  declarations: [
    CartViewComponent
  ],
  imports: [
    CommonModule,
    CartRoutingModule,
    SharedModule,
    RouterModule // Necesario para que routerLink funcione
  ]
})
export class CartModule { }