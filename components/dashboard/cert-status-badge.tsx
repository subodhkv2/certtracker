import { Badge } from '@/components/ui/badge'
import { type CertStatus, getDaysUntilExpiry } from '@/types'

interface CertStatusBadgeProps {
  status: CertStatus
  expiryDate: string
}

export function CertStatusBadge({ status, expiryDate }: CertStatusBadgeProps) {
  const days = getDaysUntilExpiry(expiryDate)

  if (status === 'expired') {
    return (
      <Badge variant="destructive">
        Expired {Math.abs(days)} days ago
      </Badge>
    )
  }

  if (status === 'expiring_soon') {
    return (
      <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">
        Expires in {days} days
      </Badge>
    )
  }

  return (
    <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
      Valid ({days} days)
    </Badge>
  )
}
