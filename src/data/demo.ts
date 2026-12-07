import type { Appointment, Business } from '../types'

export const businesses: Business[] = [
  { id: 'cafe-aurora', name: 'Café Aurora', slug: 'cafe-aurora', type: 'Cafetería', accent: '#a66b4f', status: 'Activo' },
  { id: 'navaja', name: 'Navaja Studio', slug: 'navaja-studio', type: 'Barbería', accent: '#64748b', status: 'Activo' },
  { id: 'luma', name: 'Luma Beauty', slug: 'luma-beauty', type: 'Estética', accent: '#c084a5', status: 'En configuración' },
]

export const appointments: Appointment[] = [
  { id: 'C-1042', customer: 'Emma Wilson', service: 'Latte + pan artesanal', time: '09:30', businessId: 'cafe-aurora', status: 'Confirmada' },
  { id: 'C-1043', customer: 'Noah Bennett', service: 'Corte clásico', time: '10:00', businessId: 'navaja', status: 'Pendiente' },
  { id: 'C-1044', customer: 'Olivia Carter', service: 'Diseño de uñas', time: '11:30', businessId: 'luma', status: 'Confirmada' },
  { id: 'C-1045', customer: 'Mia Brooks', service: 'Pedido para recoger', time: '12:00', businessId: 'cafe-aurora', status: 'Completada' },
]

export const formatNumber = (value: number) =>
  new Intl.NumberFormat('es-MX').format(value)
