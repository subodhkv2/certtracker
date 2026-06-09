'use client'

import { Card, CardContent } from '@/components/ui/card'
import { Users, Award, AlertTriangle, XCircle } from 'lucide-react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { AnimatedCounter } from '@/components/ui/motion'

interface StatsCardsProps {
  totalEmployees: number
  totalCerts: number
  expiringSoon: number
  expired: number
}

const GRADIENT_BORDERS = [
  'from-blue-500 to-cyan-400',
  'from-green-500 to-emerald-400',
  'from-yellow-500 to-amber-400',
  'from-red-500 to-rose-400',
]

export function StatsCards({ totalEmployees, totalCerts, expiringSoon, expired }: StatsCardsProps) {
  const stats = [
    {
      label: 'Total Employees',
      value: totalEmployees,
      icon: Users,
      color: 'text-blue-600',
      bg: 'bg-blue-50 dark:bg-blue-500/10',
      href: '/employees',
    },
    {
      label: 'Active Certifications',
      value: totalCerts,
      icon: Award,
      color: 'text-green-600',
      bg: 'bg-green-50 dark:bg-green-500/10',
      href: '/certifications',
    },
    {
      label: 'Expiring Soon',
      value: expiringSoon,
      icon: AlertTriangle,
      color: 'text-yellow-600',
      bg: 'bg-yellow-50 dark:bg-yellow-500/10',
      href: '/certifications',
    },
    {
      label: 'Expired',
      value: expired,
      icon: XCircle,
      color: 'text-red-600',
      bg: 'bg-red-50 dark:bg-red-500/10',
      href: '/certifications',
    },
  ]

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, i) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: i * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
          whileHover={{ y: -4, transition: { duration: 0.2 } }}
        >
          <Link href={stat.href}>
            <Card className="relative overflow-hidden bg-white dark:bg-slate-900 hover:shadow-md transition-all duration-200 cursor-pointer group border-gray-200 dark:border-white/10">
              <div className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r ${GRADIENT_BORDERS[i]}`} />
              <CardContent className="p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">{stat.label}</p>
                    <AnimatedCounter
                      value={stat.value}
                      className="text-3xl font-bold text-gray-900 dark:text-white mt-1 block"
                    />
                  </div>
                  <div className={`${stat.bg} p-3 rounded-xl transition-transform duration-300 group-hover:scale-110`}>
                    <stat.icon className={`h-6 w-6 ${stat.color}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>
        </motion.div>
      ))}
    </div>
  )
}
