import { cn } from '@/lib/utils'
import type { EnquiryStatus } from '@/lib/enquiry-rules'

const STYLES: Record<EnquiryStatus, string> = {
  new: 'bg-blue-50 text-blue-700 border-blue-200',
  contacted: 'bg-amber-50 text-amber-700 border-amber-200',
  closed: 'bg-gray-100 text-gray-600 border-gray-200',
}

export function StatusBadge({ status }: { status: EnquiryStatus }) {
  return (
    <span className={cn('inline-block px-2.5 py-0.5 text-xs font-medium border rounded-full capitalize', STYLES[status])}>
      {status}
    </span>
  )
}
