import { DollarSign, TrendingUp, CreditCard, Calendar } from 'lucide-react'
import { mockClients } from '../data/mockData'

export default function BillingPage() {
  const totalRevenue = mockClients.reduce((sum, client) => sum + client.totalPaid, 0)
  const monthlyRevenue = mockClients.reduce((sum, client) => sum + client.lastPayment, 0)
  const avgRevenuePerClient = (totalRevenue / mockClients.length).toFixed(2)

  // Recent transactions (mock data from clients)
  const recentTransactions = mockClients
    .map(client => ({
      id: client.id,
      clientName: client.name,
      amount: client.lastPayment,
      date: client.subscriptionEnd,
      type: client.subscriptionType,
      status: 'Completed'
    }))
    .slice(0, 10)

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Billing & Revenue</h1>
        <p className="text-gray-600 mt-1">Track your gym's financial performance</p>
      </div>

      {/* Revenue Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Revenue</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">${totalRevenue}</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-green-600" />
            </div>
          </div>
          <div className="mt-4 flex items-center text-sm text-green-600">
            <TrendingUp className="w-4 h-4 mr-1" />
            <span>All time earnings</span>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Monthly Revenue</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">${monthlyRevenue}</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Calendar className="w-6 h-6 text-blue-600" />
            </div>
          </div>
          <div className="mt-4 flex items-center text-sm text-blue-600">
            <TrendingUp className="w-4 h-4 mr-1" />
            <span>+12% from last month</span>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Avg per Client</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">${avgRevenuePerClient}</p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <CreditCard className="w-6 h-6 text-purple-600" />
            </div>
          </div>
          <div className="mt-4 flex items-center text-sm text-gray-500">
            <span>Average revenue per member</span>
          </div>
        </div>
      </div>

      {/* Revenue Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* By Subscription Type */}
        <div className="card">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Revenue by Plan</h2>
          <div className="space-y-4">
            {['Monthly', 'Quarterly', 'Annual'].map(type => {
              const clients = mockClients.filter(c => c.subscriptionType === type)
              const revenue = clients.reduce((sum, c) => sum + c.totalPaid, 0)
              const percentage = ((revenue / totalRevenue) * 100).toFixed(1)
              
              return (
                <div key={type}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700">{type} Plan</span>
                    <span className="text-sm font-bold text-gray-900">${revenue}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-primary-600 h-2 rounded-full"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                  <p className="text-xs text-gray-500 mt-1">{percentage}% of total revenue</p>
                </div>
              )
            })}
          </div>
        </div>

        {/* Payment Status */}
        <div className="card">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Payment Status</h2>
          <div className="space-y-4">
            <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-green-900">Paid Subscriptions</p>
                  <p className="text-sm text-green-600 mt-1">All active memberships</p>
                </div>
                <span className="text-2xl font-bold text-green-600">
                  {mockClients.filter(c => c.status === 'Active').length}
                </span>
              </div>
            </div>
            
            <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-yellow-900">Expiring Soon</p>
                  <p className="text-sm text-yellow-600 mt-1">Renewal reminders sent</p>
                </div>
                <span className="text-2xl font-bold text-yellow-600">
                  {mockClients.filter(c => c.status === 'Expiring Soon').length}
                </span>
              </div>
            </div>
            
            <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-red-900">Expired</p>
                  <p className="text-sm text-red-600 mt-1">Requires attention</p>
                </div>
                <span className="text-2xl font-bold text-red-600">
                  {mockClients.filter(c => c.status === 'Expired').length}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="card">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Recent Transactions</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Client</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Plan Type</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Amount</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Date</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Status</th>
              </tr>
            </thead>
            <tbody>
              {recentTransactions.map(transaction => (
                <tr key={transaction.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-4 px-4">
                    <p className="font-medium text-gray-900">{transaction.clientName}</p>
                  </td>
                  <td className="py-4 px-4">
                    <span className="text-sm text-gray-700">{transaction.type}</span>
                  </td>
                  <td className="py-4 px-4">
                    <span className="text-sm font-bold text-gray-900">${transaction.amount}</span>
                  </td>
                  <td className="py-4 px-4">
                    <span className="text-sm text-gray-700">{transaction.date}</span>
                  </td>
                  <td className="py-4 px-4">
                    <span className="badge-success">{transaction.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
