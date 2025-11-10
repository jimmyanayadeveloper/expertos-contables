import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  imports: [CommonModule],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.css'
})
export class FooterComponent {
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
}
