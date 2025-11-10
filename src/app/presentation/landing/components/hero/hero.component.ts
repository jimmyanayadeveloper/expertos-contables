import { Component, signal } from '@angular/core';
import { InViewportDirective } from "../../../../shared/directives/in-viewport.directive";
import { fadeInUp, slideInRight } from '../../../../shared/animations/animations';
import { NgOptimizedImage } from '@angular/common';

@Component({
  selector: 'app-hero',
  imports: [InViewportDirective, NgOptimizedImage],
  templateUrl: './hero.component.html',
  animations: [fadeInUp, slideInRight],
  styleUrl: './hero.component.css'
})
export class HeroComponent {
  textState = signal<'hidden' | 'visible'>('hidden');
  imgState = signal<'hidden' | 'visible'>('hidden');

  onTextInView() { this.textState.set('visible') }
  onImgInView() { this.imgState.set('visible') }

  scrollToContact() {
    document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' });
  }

  scrollToServices() {
    document.getElementById('servicios')?.scrollIntoView({ behavior: 'smooth' });
  }
}
