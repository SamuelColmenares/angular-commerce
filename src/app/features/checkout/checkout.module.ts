import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormsModule } from '@angular/forms'; // Importar ambos

import { CheckoutRoutingModule } from './checkout-routing.module';
import { CheckoutFormComponent } from './components/checkout-form/checkout-form.component';
import { ContactFormComponent } from './components/contact-form/contact-form.component';

@NgModule({
  declarations: [
    CheckoutFormComponent,
    ContactFormComponent
  ],
  imports: [
    CommonModule,
    CheckoutRoutingModule,
    ReactiveFormsModule, // Para formularios reactivos
    FormsModule          // Para formularios de plantilla
  ]
})
export class CheckoutModule { }