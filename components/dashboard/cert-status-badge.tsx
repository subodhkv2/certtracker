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
      <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100 gap-1">
        <AlertTriangle className="h-3 w-3" />
        {days === 0 ? 'Expires today' : `Expires in ${days} ${days === 1 ? 'day' : 'days'}`}
      </Badge>
    )
  }

  return (
    <Badge className="bg-green-100 text-green-800 hover:bg-green-100 gap-1">
      <CheckCircle className="h-3 w-3" />
      Valid ({days} {days === 1 ? 'day' : 'days'})
    </Badge>
  )
}
