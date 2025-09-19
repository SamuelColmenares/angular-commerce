import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-checkout-form',
  standalone: false,
  templateUrl: './checkout-form.component.html',
  styleUrl: './checkout-form.component.css'
})
export class CheckoutFormComponent implements OnInit {
  checkoutForm!: FormGroup;
  isSubmitted = false;

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.checkoutForm = this.fb.group({
      shippingDetails: this.fb.group({
        fullName: ['', [Validators.required, Validators.minLength(5)]],
        address: ['', Validators.required],
        city: ['', Validators.required],
      }),
      paymentDetails: this.fb.group({
        cardholderName: ['', Validators.required],
        cardNumber: ['', [Validators.required, Validators.pattern('^[0-9]{16}$')]],
        expiryDate: ['', [Validators.required, Validators.pattern('^(0[1-9]|1[0-2])\/?([0-9]{2})$')]], // MM/YY
        cvv: ['', [Validators.required, Validators.pattern('^[0-9]{3}$')]]
      })
    });
  }
  
  // Getter para un acceso más fácil a los controles del formulario en la plantilla
  get shippingControls() {
    return (this.checkoutForm.get('shippingDetails') as FormGroup).controls;
  }

  get paymentControls() {
    return (this.checkoutForm.get('paymentDetails') as FormGroup).controls;
  }

  onSubmit(): void {
    this.isSubmitted = true;
    if (this.checkoutForm.invalid) {
      console.log('Formulario inválido');
      return;
    }

    console.log('Formulario Enviado:', this.checkoutForm.value);
    alert('¡Gracias por tu compra!');
    this.checkoutForm.reset();
    this.isSubmitted = false;
  }
}
