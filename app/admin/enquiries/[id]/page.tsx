import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Container } from '@/components/layout/Container'
import { Section } from '@/components/layout/Section'
import { ArrowLeft, Download, ExternalLink, FileText, Mail, Phone } from 'lucide-react'
import {
  formatDateTime,
  formatFileSize,
  serviceLabel,
} from '@/lib/enquiry-rules'
import { Button } from '@/components/common/Button'
import { requireAdmin } from '@/lib/server/admin-auth'
import { createFileLinks, getEnquiry } from '@/lib/server/enquiries'
import { StatusBadge } from '../../StatusBadge'
import { StatusForm } from './StatusForm'

const DOWNLOAD_LINK_SECONDS = 60 * 60

export default async function AdminEnquiryPage({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin()

  const { id } = await params
  if (!/^[0-9a-f-]{36}$/.test(id)) notFound()
  const enquiry = await getEnquiry(id)
  if (!enquiry) notFound()

  const files = await createFileLinks(enquiry.files, DOWNLOAD_LINK_SECONDS)

  const details = [
    ['Received', `${formatDateTime(enquiry.created_at)} IST`],
    ['Email', enquiry.email],
    ['Phone', enquiry.phone || 'Not provided'],
    ['Company', enquiry.company || 'Not provided'],
    ['City', enquiry.city || 'Not provided'],
    ['Service', serviceLabel(enquiry.service)],
  ]

  const emailIssues = [
    !enquiry.admin_email_sent && 'notification to you',
    !enquiry.visitor_email_sent && 'confirmation to the visitor',
  ].filter(Boolean)

  return (
    <Section background="primary">
      <Container size="narrow">
        <div className="space-y-6">
          <Link href="/admin" className="inline-flex items-center gap-2 text-sm text-text-secondary hover:text-accent-primary">
            <ArrowLeft className="w-4 h-4" />
            All enquiries
          </Link>

          <div className="bg-background-secondary rounded-lg p-6 md:p-8 shadow-sm space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div>
                <h1 className="text-2xl font-display font-semibold text-text-primary">{enquiry.name}</h1>
                <div className="mt-2">
                  <StatusBadge status={enquiry.status} />
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button href={`mailto:${enquiry.email}`} size="small">
                  <Mail className="w-4 h-4" />
                  Reply by email
                </Button>
                {enquiry.phone && (
                  <Button href={`tel:+91${enquiry.phone}`} variant="outline" size="small">
                    <Phone className="w-4 h-4" />
                    Call
                  </Button>
                )}
              </div>
            </div>

            {emailIssues.length > 0 && (
              <div className="bg-amber-50 border border-amber-200 rounded-sm px-4 py-3 text-sm text-amber-800">
                Email not sent: {emailIssues.join(' and ')}.
                {enquiry.email_error && <div className="mt-1 text-xs text-amber-700">{enquiry.email_error}</div>}
              </div>
            )}

            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 text-sm">
              {details.map(([label, value]) => (
                <div key={label}>
                  <dt className="text-text-secondary">{label}</dt>
                  <dd className="text-text-primary mt-0.5 break-words">{value}</dd>
                </div>
              ))}
            </dl>

            <div>
              <h2 className="text-sm font-semibold text-text-primary mb-2">Description</h2>
              <p className="text-sm text-text-primary whitespace-pre-wrap leading-relaxed">{enquiry.message}</p>
            </div>

            <div>
              <h2 className="text-sm font-semibold text-text-primary mb-3">
                Files {files.length > 0 && <span className="font-normal text-text-secondary">({files.length})</span>}
              </h2>
              {files.length === 0 ? (
                <p className="text-sm text-text-secondary">No files attached.</p>
              ) : (
                <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {files.map((file) => (
                    <li key={file.path} className="border border-border rounded-lg overflow-hidden flex flex-col">
                      <a
                        href={file.viewUrl ?? undefined}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block aspect-[4/3] bg-background-primary"
                        aria-label={`Open ${file.name}`}
                      >
                        {file.type.startsWith('image/') && file.viewUrl ? (
                          // eslint-disable-next-line @next/next/no-img-element -- short-lived signed URLs, nothing to optimise
                          <img src={file.viewUrl} alt={file.name} className="w-full h-full object-contain" />
                        ) : (
                          <span className="w-full h-full flex flex-col items-center justify-center gap-2 text-text-secondary">
                            <FileText className="w-10 h-10 text-accent-primary" />
                            <span className="text-xs uppercase tracking-wide">PDF</span>
                          </span>
                        )}
                      </a>
                      <div className="p-3 border-t border-border space-y-3">
                        <div className="flex items-center justify-between gap-2 text-sm">
                          <span className="text-text-primary truncate" title={file.name}>
                            {file.name}
                          </span>
                          <span className="text-xs text-text-secondary whitespace-nowrap">{formatFileSize(file.size)}</span>
                        </div>
                        <div className="flex gap-2">
                          {file.viewUrl && (
                            <Button href={file.viewUrl} external variant="outline" size="small" className="flex-1">
                              <ExternalLink className="w-4 h-4" />
                              Open
                            </Button>
                          )}
                          {file.downloadUrl && (
                            <Button href={file.downloadUrl} size="small" className="flex-1">
                              <Download className="w-4 h-4" />
                              Download
                            </Button>
                          )}
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <StatusForm id={enquiry.id} status={enquiry.status} />
          </div>
        </div>
      </Container>
    </Section>
  )
}
