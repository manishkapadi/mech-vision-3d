import Link from 'next/link'
import { ChevronRight, Paperclip } from 'lucide-react'
import { Container } from '@/components/layout/Container'
import { Section } from '@/components/layout/Section'
import { Button } from '@/components/common/Button'
import { ENQUIRY_STATUSES, formatDateTime, serviceLabel, type EnquiryStatus } from '@/lib/enquiry-rules'
import { requireAdmin } from '@/lib/server/admin-auth'
import { ADMIN_PAGE_SIZE, listEnquiries } from '@/lib/server/enquiries'
import { StatusBadge } from './StatusBadge'

export default async function AdminEnquiriesPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string; page?: string }>
}) {
  await requireAdmin()

  const params = await searchParams
  const status = ENQUIRY_STATUSES.includes(params.status as EnquiryStatus)
    ? (params.status as EnquiryStatus)
    : undefined
  const page = Math.max(1, Number.parseInt(params.page ?? '1', 10) || 1)
  const { enquiries, total } = await listEnquiries({ status, page })
  const totalPages = Math.max(1, Math.ceil(total / ADMIN_PAGE_SIZE))

  const href = (next: { status?: EnquiryStatus; page?: number }) => {
    const query = new URLSearchParams()
    if (next.status) query.set('status', next.status)
    if (next.page && next.page > 1) query.set('page', String(next.page))
    const qs = query.toString()
    return qs ? `/admin?${qs}` : '/admin'
  }

  return (
    <Section background="primary">
      <Container>
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-sm text-text-secondary">
              {total} {total === 1 ? 'enquiry' : 'enquiries'}
              {status && <span className="capitalize"> · {status}</span>}
            </p>
            <nav className="flex flex-wrap gap-2 text-sm">
              {[undefined, ...ENQUIRY_STATUSES].map((option) => (
                <Button
                  key={option ?? 'all'}
                  href={href({ status: option })}
                  variant={status === option ? 'primary' : 'outline'}
                  size="small"
                  className="capitalize"
                >
                  {option ?? 'All'}
                </Button>
              ))}
            </nav>
          </div>

          {enquiries.length === 0 ? (
            <div className="bg-background-secondary rounded-lg p-12 text-center text-text-secondary">
              No enquiries yet.
            </div>
          ) : (
            <div className="bg-background-secondary rounded-lg overflow-x-auto shadow-sm">
              <table className="w-full text-sm">
                <thead className="text-left text-text-secondary border-b border-border">
                  <tr>
                    <th className="px-4 py-3 font-medium">Received</th>
                    <th className="px-4 py-3 font-medium">Name</th>
                    <th className="px-4 py-3 font-medium">City</th>
                    <th className="px-4 py-3 font-medium">Contact</th>
                    <th className="px-4 py-3 font-medium">Service</th>
                    <th className="px-4 py-3 font-medium">Status</th>
                    <th className="px-4 py-3" />
                  </tr>
                </thead>
                <tbody>
                  {enquiries.map((enquiry) => (
                    <tr key={enquiry.id} className="relative border-b border-border last:border-0 hover:bg-background-primary">
                      <td className="px-4 py-3 whitespace-nowrap text-text-secondary">
                        {formatDateTime(enquiry.created_at)}
                      </td>
                      <td className="px-4 py-3">
                        <Link
                          href={`/admin/enquiries/${enquiry.id}`}
                          className="font-medium text-text-primary hover:text-accent-primary after:absolute after:inset-0"
                        >
                          {enquiry.name}
                        </Link>
                        {enquiry.company && <div className="text-xs text-text-secondary">{enquiry.company}</div>}
                      </td>
                      <td className="px-4 py-3 text-text-secondary">{enquiry.city || '—'}</td>
                      <td className="px-4 py-3 text-text-secondary">
                        <div>{enquiry.email}</div>
                        {enquiry.phone && <div className="text-xs">{enquiry.phone}</div>}
                      </td>
                      <td className="px-4 py-3 text-text-secondary">
                        {serviceLabel(enquiry.service)}
                        {enquiry.files.length > 0 && (
                          <span className="ml-2 inline-flex items-center gap-1 text-xs">
                            <Paperclip className="w-3 h-3" />
                            {enquiry.files.length}
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        <StatusBadge status={enquiry.status} />
                      </td>
                      <td className="px-4 py-3 text-right">
                        <span className="inline-flex items-center gap-1 text-accent-primary font-medium whitespace-nowrap">
                          View
                          <ChevronRight className="w-4 h-4" />
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {totalPages > 1 && (
            <div className="flex items-center justify-between text-sm text-text-secondary">
              <span>
                Page {page} of {totalPages}
              </span>
              <div className="flex gap-2">
                {page > 1 && (
                  <Button href={href({ status, page: page - 1 })} variant="outline" size="small">
                    Previous
                  </Button>
                )}
                {page < totalPages && (
                  <Button href={href({ status, page: page + 1 })} variant="outline" size="small">
                    Next
                  </Button>
                )}
              </div>
            </div>
          )}
        </div>
      </Container>
    </Section>
  )
}
