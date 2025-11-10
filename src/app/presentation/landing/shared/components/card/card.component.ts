import { Component, Input } from '@angular/core';

export interface InfoCard {
  id?: string;
  title?: string;
  role?: string;
  subtitle?: string;
  imageUrl?: string;
  description?: string;
  link?: string;
  extraData?: any;
}

@Component({
  selector: 'app-card',
  imports: [],
  templateUrl: './card.component.html',
  styleUrl: './card.component.css'
})
export class CardComponent {
  @Input({ required: true }) data!: InfoCard;
}
