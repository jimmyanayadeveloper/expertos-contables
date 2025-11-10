import { CommonModule } from '@angular/common';
import { Component, computed, Input, signal } from '@angular/core';
import { CardComponent } from '../card/card.component';

interface CarouselItem {
  id?: string;
  title?: string;
  subtitle?: string;
  imageUrl?: string;
  description?: string;
  link?: string;
  extraData?: any;
}

@Component({
  selector: 'app-carousel',
  imports: [CommonModule, CardComponent],
  templateUrl: './carousel.component.html',
  styleUrl: './carousel.component.css'
})
export class CarouselComponent {

  @Input({ required: true }) items: CarouselItem[] = [];

  paused = signal(false);

  onEnter() { this.paused.set(true) }
  onLeave() { this.paused.set(false) }

}
