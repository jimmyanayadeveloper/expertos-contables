import { ServiceCard } from '../interfaces/service-card.interface';

export const SERVICES_MOCK: ServiceCard[] = [
  {
    icon: 'fa-solid fa-file-invoice-dollar',
    title: 'Declaraciones de Renta',
    description: 'Preparación y presentación de declaraciones de renta para personas naturales y jurídicas.',
    color: 'bg-blue-500'
  },
  {
    icon: 'fa-solid fa-users',
    title: 'Gestión de Nómina',
    description: 'Administración completa de nómina y seguridad social. Cumplimiento garantizado.',
    color: 'bg-green-500'
  },
  {
    icon: 'fa-solid fa-calculator',
    title: 'Contabilidad Integral',
    description: 'Conciliaciones bancarias, estados financieros y reportes gerenciales.',
    color: 'bg-orange-500'
  },
  {
    icon: 'fa-solid fa-question-circle',
    title: 'Consultas DIAN',
    description: 'Acompañamiento en procesos ante la DIAN, requerimientos y asesoría tributaria.',
    color: 'bg-indigo-500'
  }
];
