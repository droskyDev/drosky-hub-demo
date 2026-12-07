export type BusinessType = 'Cafetería' | 'Restaurante' | 'Barbería' | 'Estética' | 'Servicios con citas' | 'Otro'
export type AppointmentStatus = 'Confirmada' | 'Pendiente' | 'Completada' | 'Cancelada'

export interface Business {
  id: string
  name: string
  slug: string
  type: BusinessType
  accent: string
  status: 'Activo' | 'En configuración' | 'Suspendido'
  ownerEmail?: string
}

export interface Appointment {
  id: string
  customer: string
  service: string
  time: string
  businessId: string
  status: AppointmentStatus
}