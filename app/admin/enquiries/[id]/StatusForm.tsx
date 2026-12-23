'use client'

import { useState, useTransition } from 'react'
import { Check, ChevronDown, Loader2 } from 'lucide-react'
import { cn } from '@/lib/utils'
import { ENQUIRY_STATUSES, type EnquiryStatus } from '@/lib/enquiry-rules'
import { Button } from '@/components/common/Button'
import { setEnquiryStatus } from '../../actions'

const DOT_COLORS: Record<EnquiryStatus, string> = {
  new: 'bg-blue-500',
  contacted: 'bg-amber-500',
  closed: 'bg-gray-400',
}

export function StatusForm({ id, status }: { id: string; status: EnquiryStatus }) {
  const [saved, setSaved] = useState(status)
  const [selected, setSelected] = useState(status)
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null)
  const [pending, startTransition] = useTransition()

  const changed = selected !== saved

  const save = () => {
    setMessage(null)
    startTransition(async () => {
      const result = await setEnquiryStatus(id, selected)
      if (result.ok) {
        setSaved(selected)
        setMessage({ type: 'success', text: 'Status updated' })
      } else {
        setMessage({ type: 'error', text: result.error })
      }
    })
  }

  return (
    <div className="pt-6 border-t border-border">
      <label htmlFor="status" className="block text-sm font-semibold text-text-primary mb-3">
        Status
      </label>
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative">
          <span
            className={cn('absolute left-4 top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full pointer-events-none', DOT_COLORS[selected])}
          />
          <select
            id="status"
            value={selected}
            onChange={(e) => {
              setSelected(e.target.value as EnquiryStatus)
              setMessage(null)
            }}
            disabled={pending}
            className="appearance-none min-w-[180px] pl-10 pr-10 py-3 text-base font-medium capitalize text-text-primary bg-background-secondary border border-border rounded-lg shadow-sm cursor-pointer transition-colors hover:border-accent-primary focus:outline-none focus:ring-2 focus:ring-accent-primary/40 focus:border-accent-primary disabled:opacity-60"
          >
            {ENQUIRY_STATUSES.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary pointer-events-none" />
        </div>

        <Button onClick={save} disabled={!changed || pending}>
          {pending && <Loader2 className="w-4 h-4 animate-spin" />}
          {pending ? 'Updating...' : 'Update'}
        </Button>

        {message && (
          <span
            role="status"
            className={cn(
              'inline-flex items-center gap-1.5 text-sm',
              message.type === 'success' ? 'text-green-700' : 'text-red-600'
            )}
          >
            {message.type === 'success' && <Check className="w-4 h-4" />}
            {message.text}
          </span>
        )}
      </div>
    </div>
  )
}
