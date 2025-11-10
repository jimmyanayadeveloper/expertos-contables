import { CommonModule } from '@angular/common';
import { Component, computed, signal } from '@angular/core';
import { carouselTransition } from '../../../../shared/animations/animations';
import { CarouselComponent } from '../../shared/components/carousel/carousel.component';


interface TeamMember {
  name: string;
  role: string;
  imageUrl: string;
  description: string;
}

@Component({
  selector: 'app-team',
  imports: [CommonModule, CarouselComponent],
  templateUrl: './team.component.html',
  animations: [carouselTransition],
  styleUrl: './team.component.css'
})
export class TeamComponent {

  members = signal<TeamMember[]>([
    {
      name: 'Laura Pérez',
      role: 'Contadora Pública',
      imageUrl: 'https://images.unsplash.com/imageUrl-1595152772835-219674b2a8a6?w=400&q=80',
      description: 'Especialista en impuestos y planeación tributaria con más de 10 años de experiencia.'
    },
    {
      name: 'Carlos Rodríguez',
      role: 'Auditor Financiero',
      imageUrl: 'https://images.unsplash.com/imageUrl-1607746882042-944635dfe10e?w=400&q=80',
      description: 'Experto en auditoría y control interno, enfocado en cumplimiento y transparencia.'
    },
    {
      name: 'Diana López',
      role: 'Asesora Contable',
      imageUrl: 'https://images.unsplash.com/imageUrl-1590080875831-bb6b88bfb0c5?w=400&q=80',
      description: 'Apoya la gestión contable de empresas medianas y grandes, garantizando precisión y cumplimiento.'
    },
    {
      name: 'Andrés Gómez',
      role: 'Consultor Tributario',
      imageUrl: 'https://images.unsplash.com/imageUrl-1529626455594-4ff0802cfb7e?w=400&q=80',
      description: 'Acompaña a clientes en procesos de revisión fiscal y estrategia tributaria integral.'
    },
  ]);

  currentIndexTeam = signal(0);
  previousIndexTeam = signal(0);

  currentMember = computed(() => this.members()[this.currentIndexTeam()]);

  next() {
    this.previousIndexTeam.set(this.currentIndexTeam());
    this.currentIndexTeam.update(i => (i + 1) % this.members().length);
  }

  prev() {
    this.currentIndexTeam.update(i => i === 0 ? this.members().length - 1 : i - 1);
  }

  get direction(): number {
    const diff = this.currentIndexTeam() - this.previousIndexTeam();
    return diff > 0 || (this.currentIndexTeam() === 0 && this.previousIndexTeam() > 0)
      ? 1
      : -1;
  }

}


