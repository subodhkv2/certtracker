import { Card, CardContent } from '@/components/ui/card'
import { Users, Award, AlertTriangle, XCircle } from 'lucide-react'
import Link from 'next/link'

interface StatsCardsProps {
  totalEmployees: number
  totalCerts: number
  expiringSoon: number
  expired: number
}

const ANIMATION_DELAYS = ['delay-0', 'delay-75', 'delay-150', 'delay-[200ms]']

export function StatsCards({ totalEmployees, totalCerts, expiringSoon, expired }: StatsCardsProps) {
  const stats = [
    {
      label: 'Total Employees',
      value: totalEmployees,
      icon: Users,
      color: 'text-blue-600',
      bg: 'bg-blue-50',
      href: '/employees',
    },
    {
      label: 'Active Certifications',
      value: totalCerts,
      icon: Award,
      color: 'text-green-600',
      bg: 'bg-green-50',
      href: '/certifications',
    },
    {
      label: 'Expiring Soon',
      value: expiringSoon,
      icon: AlertTriangle,
      color: 'text-yellow-600',
      bg: 'bg-yellow-50',
      href: '/certifications',
    },
    {
      label: 'Expired',
      value: expired,
      icon: XCircle,
      color: 'text-red-600',
      bg: 'bg-red-50',
      href: '/certifications',
    },
  ]

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, i) => (
        <Link key={stat.label} href={stat.href}>
          <Card className={`hover:shadow-md hover:border-blue-200/50 transition-all duration-300 cursor-pointer group animate-in fade-in slide-in-from-bottom-4 duration-500 fill-mode-both ${ANIMATION_DELAYS[i]}`}>
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">{stat.label}</p>
                  <p className="text-3xl font-bold text-gray-900 mt-1">{stat.value}</p>
                </div>
                <div className={`${stat.bg} p-3 rounded-lg transition-transform duration-300 group-hover:scale-110`}>
                  <stat.icon className={`h-6 w-6 ${stat.color}`} />
                </div>
              </div>
            </CardContent>
          </Card>
        </Link>
      ))}
    </div>
  )
}
