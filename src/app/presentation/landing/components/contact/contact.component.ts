import { Component, inject, signal } from '@angular/core';
import { InViewportDirective } from "../../../../shared/directives/in-viewport.directive";
import { slideInLeft, slideInRight } from '../../../../shared/animations/animations';

@Component({
  selector: 'app-contact',
  imports: [InViewportDirective],
  templateUrl: './contact.component.html',
  animations: [slideInLeft, slideInRight],
  styleUrl: './contact.component.css'
})
export class ContactComponent {

  company = {
    name: 'Expertos contables S.A.S',
    email: 'expertoscontablescontacto@gmail.com',
    phone: '+57 310 771 0131',
    whatsapp: '573107710131',
    address: 'Floridablanca, Santander, Colombia',
    schedule: {
      weekdays: 'Lunes a Viernes: 8:00 AM - 6:00 PM',
      saturday: 'Sábados: 9:00 AM - 12:00 PM',
    },
  }

  leftState = signal<'hidden' | 'visible'>('hidden');
  rightState = signal<'hidden' | 'visible'>('hidden');

  whatsappNumber = '573107710131';
  message = encodeURIComponent('Hola, me gustaría obtener más información sobre sus servicios contables.');

  onLeftInView() { this.leftState.set('visible') }
  onRightInView() { this.rightState.set('visible') }

  openWhatsApp() {
    window.open(`https://wa.me/${this.whatsappNumber}?text=${this.message}`, '_blank');
  }
}
