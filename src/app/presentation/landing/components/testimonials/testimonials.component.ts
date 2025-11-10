import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { InViewportDirective } from "../../../../shared/directives/in-viewport.directive";
import { fadeInUp } from '../../../../shared/animations/animations';

interface Testimonial {
  name: string;
  role: string;
  company: string;
  text: string;
  rating: number;
}

@Component({
  selector: 'app-testimonials',
  imports: [CommonModule, InViewportDirective],
  animations: [fadeInUp],
  templateUrl: './testimonials.component.html',
  styleUrl: './testimonials.component.css'
})
export class TestimonialsComponent {

  headerState = signal<'hidden' | 'visible'>('hidden');
  cardStates = [signal('hidden'), signal('hidden'), signal('hidden')];

  onHeaderInView() { this.headerState.set('visible') }
  onCardInView(i: number) { this.cardStates[i].set('visible') }

  testimonials: Testimonial[] = [
    {
      name: 'María González',
      role: 'Gerente General',
      company: 'Comercializadora MG',
      text: 'Excelente servicio. Han manejado nuestra contabilidad por 3 años y siempre están al día con todas las obligaciones tributarias. Muy profesionales.',
      rating: 5
    },
    {
      name: 'Carlos Ramírez',
      role: 'Director Financiero',
      company: 'Industrias CR',
      text: 'La asesoría en declaraciones de renta nos ha ahorrado mucho dinero. Su conocimiento de la normativa tributaria es impresionante.',
      rating: 5
    },
    {
      name: 'Ana Martínez',
      role: 'Propietaria',
      company: 'Boutique Elegancia',
      text: 'Gracias a su gestión de nómina, ya no tengo que preocuparme por liquidaciones ni seguridad social. Todo siempre a tiempo y bien hecho.',
      rating: 5
    }
  ];
}
