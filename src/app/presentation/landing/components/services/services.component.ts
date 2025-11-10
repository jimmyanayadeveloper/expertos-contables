import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

interface ServiceCard {
  icon: string;
  title: string;
  description: string;
  color: string;
}

@Component({
  selector: 'app-services',
  imports: [CommonModule],
  templateUrl: './services.component.html',
  styleUrl: './services.component.css'
})
export class ServicesComponent {
  services: ServiceCard[] = [
    {
      icon: 'fa-solid fa-file-invoice-dollar',
      title: 'Declaraciones de Renta',
      description: 'Preparación y presentación de declaraciones de renta...',
      color: 'bg-blue-500'
    },
    {
      icon: 'fa-solid fa-users',
      title: 'Gestión de Nómina',
      description: 'Administración completa de nómina...',
      color: 'bg-green-500'
    },
    {
      icon: 'fa-solid fa-calculator',
      title: 'Contabilidad Integral',
      description: 'Servicios contables completos...',
      color: 'bg-orange-500'
    },
    {
      icon: 'fa-solid fa-question-circle',
      title: 'Consultas DIAN',
      description: 'Asesoría especializada ante la DIAN...',
      color: 'bg-indigo-500'
    }
  ];
}
