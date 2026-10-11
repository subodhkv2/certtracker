import { Badge } from '@/components/dashboard/ui'
import { CheckCircle, AlertTriangle, XCircle } from 'lucide-react'
import { type CertStatus, getDaysUntilExpiry } from '@/types'

interface CertStatusBadgeProps {
  status: CertStatus
  expiryDate: string
}

export function CertStatusBadge({ status, expiryDate }: CertStatusBadgeProps) {
  const days = getDaysUntilExpiry(expiryDate)

  if (status === 'expired') {
    const absDays = Math.abs(days)
    return (
      <Badge color="rose">
        <XCircle className="h-3 w-3" />
        {absDays === 0 ? 'Expired today' : `Expired ${absDays} ${absDays === 1 ? 'day' : 'days'} ago`}
      </Badge>
    )
  }

  if (status === 'expiring_soon') {
    return (
      <Badge color="amber">
        <AlertTriangle className="h-3 w-3" />
        {days === 0 ? 'Expires today' : `Expires in ${days} ${days === 1 ? 'day' : 'days'}`}
      </Badge>
    )
  }

  return (
    <Badge color="emerald">
      <CheckCircle className="h-3 w-3" />
      Valid ({days} {days === 1 ? 'day' : 'days'})
    </Badge>
  )
}
