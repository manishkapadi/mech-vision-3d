import { services } from '@/data/services'

export const ENQUIRY_BUCKET = 'enquiry-files'
export const MAX_FILES = 3
export const MAX_FILE_SIZE = 10 * 1024 * 1024

export const FIELD_LIMITS = {
  name: 100,
  email: 254,
  phone: 10,
  company: 150,
  city: 100,
  message: 5000,
} as const

export const ENQUIRY_STATUSES = ['new', 'contacted', 'closed'] as const
export type EnquiryStatus = (typeof ENQUIRY_STATUSES)[number]

// SVG is excluded because it can carry scripts.
export function isAllowedFileType(type: string) {
  return (type.startsWith('image/') && type !== 'image/svg+xml') || type === 'application/pdf'
}

export function formatFileSize(bytes: number) {
  return bytes < 1024 * 1024
    ? `${(bytes / 1024).toFixed(0)} KB`
    : `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

export function formatDateTime(iso: string) {
  return new Date(iso).toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata',
    dateStyle: 'medium',
    timeStyle: 'short',
  })
}

export function serviceLabel(slug: string | null) {
  if (!slug) return 'Not specified'
  if (slug === 'other') return 'Other / General Inquiry'
  return services.find((service) => service.slug === slug)?.title ?? slug
}
