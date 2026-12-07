/**
 * Drosky Hub domain contract — v1 prototype.
 * These interfaces describe the records intended for the future API/database.
 * The current public demo stores fictional records in browser localStorage only.
 */
export type BusinessCategory =
  | 'food_beverage'
  | 'beauty_services'
  | 'wellness_fitness'

export type BusinessStatus = 'setup' | 'active' | 'suspended' | 'closed'
export type BillingCycle = 'monthly' | 'annual' | 'custom'
export type ModuleKey =
  | 'catalog' | 'orders' | 'tables' | 'appointments' | 'customers'
  | 'loyalty' | 'promotions' | 'hours' | 'public_page' | 'social'
  | 'tickets' | 'cash_closing' | 'analytics' | 'subscriptions'
  | 'class_schedule' | 'reviews_events'

export interface Business {
  id: string
  legal_name?: string
  display_name: string
  category: BusinessCategory
  subcategory: string
  owner_name: string
  owner_email: string
  owner_phone: string
  status: BusinessStatus
  timezone: string
  address?: string
  brand: { logo_url?: string; cover_url?: string; primary_color: string; secondary_color?: string; background_color?: string; text_color?: string; design_notes?: string; status: 'not_started' | 'requested' | 'in_review' | 'published' }
  public_page: { slug: string; custom_domain?: string; domain_status: 'drosky_subdomain' | 'custom_pending' | 'custom_active' }
  social: { instagram?: string; facebook?: string; tiktok?: string; whatsapp?: string; website?: string }
  business_hours: BusinessHours[]
  created_at: string
  updated_at: string
}

export interface BusinessHours {
  weekday: number
  opens_at?: string
  closes_at?: string
  is_closed: boolean
}

export interface Plan {
  id: string
  name: string
  description: string
  base_price: number
  currency: 'MXN'
  billing_cycle: BillingCycle
  included_modules: ModuleKey[]
  is_active: boolean
}

export interface BusinessModuleGrant {
  business_id: string
  module: ModuleKey
  enabled: boolean
  pricing: 'included' | 'complimentary' | 'add_on'
  add_on_price: number
  granted_by: string
  updated_at: string
}

export interface BusinessSubscription {
  id: string
  business_id: string
  plan_id: string
  starts_at: string
  billing_date: string
  next_due_at: string
  status: 'trial' | 'active' | 'past_due' | 'suspended' | 'cancelled'
  agreed_base_price: number
  add_on_total: number
  currency: 'MXN'
}

export interface SubscriptionPaymentRecord {
  id: string
  subscription_id: string
  business_id: string
  amount: number
  currency: 'MXN'
  received_at: string
  covered_from: string
  covered_until: string
  method_label: string
  external_reference?: string
  recorded_by: string
  // Manual record only. Drosky does not process or hold this payment.
}

export interface InfrastructureCost {
  id: string
  provider: string
  service_name: string
  category: 'hosting' | 'database' | 'storage' | 'domain' | 'email' | 'messaging' | 'other'
  amount: number
  currency: 'MXN'
  billing_cycle: BillingCycle
  next_due_at: string
  status: 'due' | 'paid'
}

export interface CatalogItem {
  id: string
  business_id: string
  name: string
  description: string
  category: string
  item_type: 'product' | 'service' | 'membership'
  price: number
  duration_minutes?: number
  image_url?: string
  is_active: boolean
  sort_order: number
}

export interface Customer {
  id: string
  business_id: string
  name: string
  phone: string
  email?: string
  visits_count: number
  loyalty_points: number
  created_at: string
}

export interface LoyaltyProgram {
  id: string
  business_id: string
  enabled: boolean
  earning_mode: 'visits' | 'points'
  visits_required?: number
  points_required?: number
  points_per_currency_unit?: number
  reward_description: string
  terms?: string
}

export interface Appointment {
  id: string
  business_id: string
  customer_id?: string
  customer_name: string
  customer_phone: string
  service_item_id: string
  service_name_snapshot: string
  service_price_snapshot: number
  starts_at: string
  ends_at: string
  status: 'pending' | 'proposed' | 'confirmed' | 'completed' | 'cancelled'
  source: 'public_page' | 'business_manual'
  proposed_starts_at?: string
  internal_note?: string
  visit_registered_at?: string
  status_history: { status: string; changed_at: string; changed_by: string; note?: string }[]
}

export interface OrderTicket {
  id: string
  business_id: string
  customer_id?: string
  customer_name: string
  customer_phone?: string
  channel: 'online' | 'dine_in' | 'takeaway' | 'in_person'
  table_label?: string
  status: 'open' | 'closed' | 'cancelled'
  items: OrderTicketLine[]
  subtotal: number
  discount_total: number
  total: number
  opened_at: string
  closed_at?: string
  visit_registered_at?: string
  // Account/ticket total only. No payment processing or bank reconciliation.
}

export interface OrderTicketLine {
  id: string
  catalog_item_id?: string
  name_snapshot: string
  unit_price_snapshot: number
  quantity: number
  notes?: string
}

export interface Promotion {
  id: string
  business_id: string
  name: string
  description: string
  starts_at?: string
  ends_at?: string
  status: 'draft' | 'scheduled' | 'active' | 'paused' | 'expired'
}

export interface CashClosing {
  id: string
  business_id: string
  period_starts_at: string
  period_ends_at: string
  closed_ticket_count: number
  recorded_total: number
  currency: 'MXN'
  created_at: string
  created_by: string
  // Operational summary only; it is not bank/cash custody reconciliation.
}

export interface BusinessChangeRequest {
  id: string
  business_id: string
  requested_by: string
  category: 'catalog_photos' | 'catalog_content' | 'branding' | 'social_management' | 'other'
  description: string
  brand_proposal?: { logo_file_id?: string; primary_color: string; secondary_color?: string; background_color?: string; text_color?: string; design_notes?: string }
  status: 'pending' | 'in_review' | 'completed' | 'rejected'
  created_at: string
}

export interface BusinessServiceRequest {
  id: string
  business_id: string
  service: 'social_media_management' | 'domain_purchase' | 'design_support' | 'other'
  status: 'requested' | 'quoted' | 'accepted' | 'in_progress' | 'completed'
  quoted_price?: number
  notes?: string
}
