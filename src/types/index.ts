export interface Client {
  id: string
  name: string
  email: string
  phone: string
  age: number
  gender: 'Male' | 'Female' | 'Other'
  photo?: string
  subscriptionType: 'Monthly' | 'Quarterly' | 'Annual'
  subscriptionStart: string
  subscriptionEnd: string
  status: 'Active' | 'Expiring Soon' | 'Expired'
  lastPayment: number
  totalPaid: number
  memberSince: string
}

export interface DashboardStats {
  totalClients: number
  activeSubscriptions: number
  expiringSoon: number
  monthlyRevenue: number
}

export interface Notification {
  id: string
  clientId: string
  clientName: string
  message: string
  type: 'warning' | 'info' | 'danger'
  date: string
  read: boolean
}
