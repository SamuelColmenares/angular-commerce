import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-contact-form',
  standalone: false,
  templateUrl: './contact-form.component.html',
  styleUrl: './contact-form.component.css'
})
export class ContactFormComponent {
public userEmail: string = '';

  onSubmit(contactForm: NgForm): void {
    if (contactForm.invalid) {
      return;
    }
    console.log('Suscripción a Newsletter:', contactForm.value);
    alert(`¡Gracias por suscribirte, ${this.userEmail}!`);
    contactForm.reset();
  }
}
