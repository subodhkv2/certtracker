import { Badge } from '@/components/ui/badge'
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
      <Badge variant="destructive" className="gap-1">
        <XCircle className="h-3 w-3" />
        {absDays === 0 ? 'Expired today' : `Expired ${absDays} ${absDays === 1 ? 'day' : 'days'} ago`}
      </Badge>
    )
  }

  if (status === 'expiring_soon') {
    return (
      <Badge className="bg-yellow-100 dark:bg-yellow-500/10 text-yellow-800 dark:text-yellow-300 hover:bg-yellow-100 dark:hover:bg-yellow-500/10 gap-1">
        <AlertTriangle className="h-3 w-3" />
        {days === 0 ? 'Expires today' : `Expires in ${days} ${days === 1 ? 'day' : 'days'}`}
      </Badge>
    )
  }

  return (
    <Badge className="bg-green-100 dark:bg-green-500/10 text-green-800 dark:text-green-300 hover:bg-green-100 dark:hover:bg-green-500/10 gap-1">
      <CheckCircle className="h-3 w-3" />
      Valid ({days} {days === 1 ? 'day' : 'days'})
    </Badge>
  )
}
