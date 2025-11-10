import { Component, HostListener, signal } from '@angular/core';

@Component({
  selector: 'app-header',
  imports: [],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {
  private scrolled = signal(false);

  whatsappNumber = '573107710131';
  message = encodeURIComponent('Hola, me gustaría obtener más información sobre sus servicios contables.');

  @HostListener('window:scroll')
  onScroll() {
    this.scrolled.set(window.scrollY > 20);
  }

  isScrolled() {
    return this.scrolled();
  }

  openWhatsApp() {
    window.open(`https://wa.me/${this.whatsappNumber}?text=${this.message}`, '_blank');
  }
}
