import { Users, UserCheck, AlertCircle, DollarSign, TrendingUp, Calendar } from 'lucide-react'
import { mockClients, mockNotifications } from '../data/mockData'
import { Link } from 'react-router-dom'
import { useState, useEffect } from 'react'
import type { Client } from '../types'

export default function Dashboard() {
  const [clients, setClients] = useState<Client[]>([])

  useEffect(() => {
    const storedClients = localStorage.getItem('clients')
    if (!storedClients) {
      localStorage.setItem('clients', JSON.stringify(mockClients))
      setClients(mockClients)
    } else {
      setClients(JSON.parse(storedClients))
    }
  }, [])

  const stats = {
    totalClients: clients.length,
    activeSubscriptions: clients.filter(c => c.status === 'Active').length,
    expiringSoon: clients.filter(c => c.status === 'Expiring Soon').length,
    monthlyRevenue: clients.reduce((sum, c) => sum + c.lastPayment, 0),
  }

  const recentClients = clients.slice(0, 5)
  const urgentNotifications = mockNotifications.filter(n => !n.read).slice(0, 3)

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-1">Welcome back! Here's your gym overview</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Total Clients */}
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Clients</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">{stats.totalClients}</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Users className="w-6 h-6 text-blue-600" />
            </div>
          </div>
          <div className="mt-4 flex items-center text-sm text-green-600">
            <TrendingUp className="w-4 h-4 mr-1" />
            <span>+12% from last month</span>
          </div>
        </div>

        {/* Active Subscriptions */}
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Active Subscriptions</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">{stats.activeSubscriptions}</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <UserCheck className="w-6 h-6 text-green-600" />
            </div>
          </div>
          <div className="mt-4 flex items-center text-sm text-gray-500">
            <Calendar className="w-4 h-4 mr-1" />
            <span>{((stats.activeSubscriptions / stats.totalClients) * 100).toFixed(0)}% of total</span>
          </div>
        </div>

        {/* Expiring Soon */}
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Expiring Soon</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">{stats.expiringSoon}</p>
            </div>
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
              <AlertCircle className="w-6 h-6 text-yellow-600" />
            </div>
          </div>
          <div className="mt-4">
            <Link to="/clients" className="text-sm text-primary-600 hover:text-primary-700 font-medium">
              View details →
            </Link>
          </div>
        </div>

        {/* Monthly Revenue */}
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Monthly Revenue</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">${stats.monthlyRevenue}</p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-purple-600" />
            </div>
          </div>
          <div className="mt-4 flex items-center text-sm text-green-600">
            <TrendingUp className="w-4 h-4 mr-1" />
            <span>+8% from last month</span>
          </div>
        </div>
      </div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Clients */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-gray-900">Recent Clients</h2>
            <Link to="/clients" className="text-sm text-primary-600 hover:text-primary-700 font-medium">
              View all
            </Link>
          </div>
          <div className="space-y-4">
            {recentClients.map(client => (
              <div key={client.id} className="flex items-center gap-4 p-3 hover:bg-gray-50 rounded-lg transition-colors">
                <img
                  src={client.photo}
                  alt={client.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-gray-900">{client.name}</p>
                  <p className="text-sm text-gray-500">{client.subscriptionType} Plan</p>
                </div>
                <span className={`badge-${
                  client.status === 'Active' ? 'success' :
                  client.status === 'Expiring Soon' ? 'warning' :
                  'danger'
                }`}>
                  {client.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Urgent Notifications */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-gray-900">Urgent Notifications</h2>
            <span className="badge-danger">{urgentNotifications.length} New</span>
          </div>
          <div className="space-y-4">
            {urgentNotifications.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                <AlertCircle className="w-12 h-12 mx-auto mb-2 text-gray-400" />
                <p>No urgent notifications</p>
              </div>
            ) : (
              urgentNotifications.map(notification => (
                <div key={notification.id} className="p-4 bg-red-50 border border-red-200 rounded-lg">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-red-600 mt-0.5" />
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">{notification.clientName}</p>
                      <p className="text-sm text-gray-600 mt-1">{notification.message}</p>
                      <p className="text-xs text-gray-500 mt-2">{notification.date}</p>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
