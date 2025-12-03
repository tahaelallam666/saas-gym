import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, Mail, Phone, Calendar, DollarSign, User, CreditCard } from 'lucide-react'
import { mockClients } from '../data/mockData'
import { useState, useEffect } from 'react'
import type { Client } from '../types'

export default function ClientDetailPage() {
  const { clientId } = useParams()
  const navigate = useNavigate()
  const [client, setClient] = useState<Client | null>(null)

  useEffect(() => {
    const storedClients = localStorage.getItem('clients')
    const clients = storedClients ? JSON.parse(storedClients) : mockClients
    const foundClient = clients.find((c: Client) => c.id === clientId)
    setClient(foundClient || null)
  }, [clientId])

  if (!client) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-gray-900">Client not found</h2>
        <button onClick={() => navigate('/clients')} className="btn-primary mt-4">
          Back to Clients
        </button>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Back Button */}
      <button
        onClick={() => navigate('/clients')}
        className="flex items-center gap-2 text-gray-600 hover:text-gray-900"
      >
        <ArrowLeft className="w-5 h-5" />
        Back to Clients
      </button>

      {/* Client Header */}
      <div className="card">
        <div className="flex flex-col md:flex-row gap-6">
          <img
            src={client.photo}
            alt={client.name}
            className="w-32 h-32 rounded-full object-cover"
          />
          <div className="flex-1">
            <div className="flex items-start justify-between">
              <div>
                <h1 className="text-3xl font-bold text-gray-900">{client.name}</h1>
                <p className="text-gray-600 mt-1">Member since {client.memberSince}</p>
              </div>
              <span className={`badge-${
                client.status === 'Active' ? 'success' :
                client.status === 'Expiring Soon' ? 'warning' :
                'danger'
              }`}>
                {client.status}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Personal Information */}
        <div className="card">
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <User className="w-5 h-5" />
            Personal Information
          </h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">Full Name</label>
              <p className="text-gray-900">{client.name}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">Age</label>
              <p className="text-gray-900">{client.age} years old</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">Gender</label>
              <p className="text-gray-900">{client.gender}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1 flex items-center gap-2">
                <Mail className="w-4 h-4" />
                Email
              </label>
              <p className="text-gray-900">{client.email}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1 flex items-center gap-2">
                <Phone className="w-4 h-4" />
                Phone
              </label>
              <p className="text-gray-900">{client.phone}</p>
            </div>
          </div>
        </div>

        {/* Subscription Information */}
        <div className="card">
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <CreditCard className="w-5 h-5" />
            Subscription Details
          </h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">Plan Type</label>
              <p className="text-gray-900 font-semibold">{client.subscriptionType}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1 flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                Start Date
              </label>
              <p className="text-gray-900">{client.subscriptionStart}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1 flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                End Date
              </label>
              <p className="text-gray-900">{client.subscriptionEnd}</p>
            </div>
            <div className="pt-4 border-t border-gray-200">
              <label className="block text-sm font-medium text-gray-600 mb-1">Status</label>
              <span className={`badge-${
                client.status === 'Active' ? 'success' :
                client.status === 'Expiring Soon' ? 'warning' :
                'danger'
              }`}>
                {client.status}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Billing Information */}
      <div className="card">
        <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
          <DollarSign className="w-5 h-5" />
          Billing Information
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-4 bg-blue-50 rounded-lg">
            <p className="text-sm text-gray-600 mb-1">Last Payment</p>
            <p className="text-2xl font-bold text-blue-600">${client.lastPayment}</p>
          </div>
          <div className="p-4 bg-green-50 rounded-lg">
            <p className="text-sm text-gray-600 mb-1">Total Paid</p>
            <p className="text-2xl font-bold text-green-600">${client.totalPaid}</p>
          </div>
          <div className="p-4 bg-purple-50 rounded-lg">
            <p className="text-sm text-gray-600 mb-1">Payment Method</p>
            <p className="text-lg font-semibold text-purple-600">Credit Card</p>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-4">
        <button className="btn-primary">Renew Subscription</button>
        <button className="btn-secondary">Edit Client</button>
        <button className="btn-secondary">Send Message</button>
      </div>
    </div>
  )
}
