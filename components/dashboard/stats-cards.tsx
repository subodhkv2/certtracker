'use client'

import { Users, Award, AlertTriangle, XCircle } from 'lucide-react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { AnimatedCounter } from '@/components/ui/motion'
import { StatCard, statTints } from '@/components/dashboard/ui'

interface StatsCardsProps {
  totalEmployees: number
  totalCerts: number
  expiringSoon: number
  expired: number
}

export function StatsCards({ totalEmployees, totalCerts, expiringSoon, expired }: StatsCardsProps) {
  const stats = [
    {
      label: 'Total Employees',
      value: totalEmployees,
      icon: Users,
      tint: statTints.blue,
      href: '/employees',
    },
    {
      label: 'Active Certifications',
      value: totalCerts,
      icon: Award,
      tint: statTints.emerald,
      href: '/certifications',
    },
    {
      label: 'Expiring Soon',
      value: expiringSoon,
      icon: AlertTriangle,
      tint: statTints.amber,
      href: '/certifications',
    },
    {
      label: 'Expired',
      value: expired,
      icon: XCircle,
      tint: statTints.rose,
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
          <Link href={stat.href} className="block h-full">
            <StatCard
              icon={stat.icon}
              tint={stat.tint}
              label={stat.label}
              value={<AnimatedCounter value={stat.value} />}
            />
          </Link>
        </motion.div>
      ))}
    </div>
  )
}
