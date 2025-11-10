import { animate, style, transition, trigger, state, group, query } from '@angular/animations';

export const fadeInUp = trigger('fadeInUp', [
  state('hidden', style({ opacity: 0, transform: 'translateY(24px)' })),
  state('visible', style({ opacity: 1, transform: 'translateY(0)' })),
  transition('hidden => visible', animate('600ms 80ms ease-out'))
]);

export const fadeIn = trigger('fadeIn', [
  state('hidden', style({ opacity: 0 })),
  state('visible', style({ opacity: 1 })),
  transition('hidden => visible', animate('500ms 40ms ease-out'))
]);

export const slideInLeft = trigger('slideInLeft', [
  state('hidden', style({ opacity: 0, transform: 'translateX(-32px)' })),
  state('visible', style({ opacity: 1, transform: 'translateX(0)' })),
  transition('hidden => visible', animate('600ms 80ms ease-out'))
]);

export const slideInRight = trigger('slideInRight', [
  state('hidden', style({ opacity: 0, transform: 'translateX(32px)' })),
  state('visible', style({ opacity: 1, transform: 'translateX(0)' })),
  transition('hidden => visible', animate('600ms 80ms ease-out'))
])

export const carouselTransition = trigger('carouselTransition', [
  // 👉 Dirección hacia adelante (next)
  transition(':increment', [
    group([
      // Elemento que entra
      query(
        ':enter',
        [
          style({
            opacity: 0,
            transform: 'translateX(100px) scale(0.95)',
            position: 'absolute',
            width: '100%',
          }),
          animate(
            '850ms cubic-bezier(0.16, 1, 0.3, 1)',
            style({
              opacity: 1,
              transform: 'translateX(0) scale(1)',
            })
          ),
        ],
        { optional: true }
      ),
      // Elemento que sale
      query(
        ':leave',
        [
          style({
            opacity: 1,
            transform: 'translateX(0) scale(1)',
            position: 'absolute',
            width: '100%',
          }),
          animate(
            '750ms cubic-bezier(0.16, 1, 0.3, 1)',
            style({
              opacity: 0,
              transform: 'translateX(-100px) scale(0.98)',
            })
          ),
        ],
        { optional: true }
      ),
    ]),
  ]),

  // 👈 Dirección hacia atrás (prev)
  transition(':decrement', [
    group([
      query(
        ':enter',
        [
          style({
            opacity: 0,
            transform: 'translateX(-100px) scale(0.95)',
            position: 'absolute',
            width: '100%',
          }),
          animate(
            '850ms cubic-bezier(0.16, 1, 0.3, 1)',
            style({
              opacity: 1,
              transform: 'translateX(0) scale(1)',
            })
          ),
        ],
        { optional: true }
      ),
      query(
        ':leave',
        [
          style({
            opacity: 1,
            transform: 'translateX(0) scale(1)',
            position: 'absolute',
            width: '100%',
          }),
          animate(
            '750ms cubic-bezier(0.16, 1, 0.3, 1)',
            style({
              opacity: 0,
              transform: 'translateX(100px) scale(0.98)',
            })
          ),
        ],
        { optional: true }
      ),
    ]),
  ]),
]);


