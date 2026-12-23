'use server'

import { services } from '@/data/services'
import {
  FIELD_LIMITS,
  MAX_FILES,
  MAX_FILE_SIZE,
  isAllowedFileType,
} from '@/lib/enquiry-rules'
import {
  countRecentEnquiries,
  createDownloadUrls,
  createSignedUploads,
  insertEnquiry,
  listUploadedFiles,
  recordEmailResult,
} from '@/lib/server/enquiries'
import { sendAdminNotification, sendVisitorConfirmation } from '@/lib/server/email'

const GENERIC_ERROR = 'Something went wrong while sending your enquiry. Please try again or email us directly.'
const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const PHONE_PATTERN = /^\d{10}$/
const RATE_LIMIT = { count: 3, minutes: 15 }
const ADMIN_LINK_EXPIRY_SECONDS = 7 * 24 * 60 * 60

export interface UploadRequest {
  name: string
  size: number
  type: string
}

export type PrepareUploadsResult =
  | { ok: true; enquiryId: string; uploads: { path: string; token: string }[] }
  | { ok: false; error: string }

export interface EnquiryInput {
  enquiryId: string | null
  name: string
  email: string
  phone: string
  company: string
  city: string
  service: string
  message: string
  website: string
}

export type SubmitEnquiryResult = { ok: true } | { ok: false; error: string }

function safeFileName(name: string) {
  const cleaned = name
    .normalize('NFKD')
    .replace(/[^\w.\-]+/g, '_')
    .replace(/_+/g, '_')
  return cleaned.slice(-100) || 'file'
}

function displayName(storedName: string) {
  return storedName.replace(/^\d+-/, '')
}

export async function prepareEnquiryUploads(files: UploadRequest[]): Promise<PrepareUploadsResult> {
  if (!Array.isArray(files) || files.length === 0 || files.length > MAX_FILES) {
    return { ok: false, error: `You can attach up to ${MAX_FILES} files.` }
  }
  for (const file of files) {
    if (typeof file?.name !== 'string' || typeof file.type !== 'string' || typeof file.size !== 'number') {
      return { ok: false, error: GENERIC_ERROR }
    }
    if (!isAllowedFileType(file.type)) {
      return { ok: false, error: `${file.name} is not an image or PDF.` }
    }
    if (file.size <= 0 || file.size > MAX_FILE_SIZE) {
      return { ok: false, error: `${file.name} must be under 10 MB.` }
    }
  }

  try {
    const enquiryId = crypto.randomUUID()
    const uploads = await createSignedUploads(
      files.map((file, i) => `${enquiryId}/${i + 1}-${safeFileName(file.name)}`)
    )
    return { ok: true, enquiryId, uploads }
  } catch (error) {
    console.error(error)
    return { ok: false, error: GENERIC_ERROR }
  }
}

function clean(value: unknown, maxLength: number) {
  return typeof value === 'string' ? value.trim().slice(0, maxLength + 1) : ''
}

function validate(input: EnquiryInput) {
  const data = {
    name: clean(input.name, FIELD_LIMITS.name),
    email: clean(input.email, FIELD_LIMITS.email).toLowerCase(),
    phone: clean(input.phone, FIELD_LIMITS.phone),
    company: clean(input.company, FIELD_LIMITS.company),
    city: clean(input.city, FIELD_LIMITS.city),
    service: clean(input.service, 100),
    message: clean(input.message, FIELD_LIMITS.message),
  }

  if (!data.name) return { error: 'Please enter your name.' }
  if (!EMAIL_PATTERN.test(data.email)) return { error: 'Please enter a valid email address.' }
  if (!data.message) return { error: 'Please describe your project.' }
  if (!PHONE_PATTERN.test(data.phone)) return { error: 'Please enter a valid 10-digit mobile number.' }
  for (const [field, limit] of Object.entries(FIELD_LIMITS)) {
    if (data[field as keyof typeof FIELD_LIMITS].length > limit) {
      return { error: `${field[0].toUpperCase()}${field.slice(1)} is too long.` }
    }
  }
  if (/[\r\n]/.test(data.name + data.company + data.city)) {
    return { error: 'Please remove line breaks from your name, company and city.' }
  }
  const validServices = ['', 'other', ...services.map((service) => service.slug)]
  if (!validServices.includes(data.service)) return { error: 'Please choose a service from the list.' }

  return { data }
}

export async function submitEnquiry(input: EnquiryInput): Promise<SubmitEnquiryResult> {
  // Hidden field that only bots fill in; pretend success so they don't retry.
  if (input?.website) return { ok: true }

  const { data, error } = validate(input)
  if (!data) return { ok: false, error }

  if (input.enquiryId !== null && !UUID_PATTERN.test(input.enquiryId)) {
    return { ok: false, error: GENERIC_ERROR }
  }

  try {
    if ((await countRecentEnquiries(data.email, RATE_LIMIT.minutes)) >= RATE_LIMIT.count) {
      return { ok: false, error: 'You have sent several enquiries recently. Please wait a few minutes and try again.' }
    }

    const enquiryId = input.enquiryId ?? crypto.randomUUID()
    const uploaded = input.enquiryId ? await listUploadedFiles(enquiryId) : []
    if (
      uploaded.length > MAX_FILES ||
      uploaded.some((file) => file.size > MAX_FILE_SIZE || !isAllowedFileType(file.type))
    ) {
      return { ok: false, error: 'One of your files is not allowed. Please remove it and try again.' }
    }

    const enquiry = await insertEnquiry({
      id: enquiryId,
      name: data.name,
      email: data.email,
      phone: data.phone,
      company: data.company || null,
      city: data.city || null,
      service: data.service || null,
      message: data.message,
      files: uploaded.map((file) => ({
        path: file.path,
        name: displayName(file.storedName),
        size: file.size,
        type: file.type,
      })),
    })

    const [adminResult, visitorResult] = await Promise.allSettled([
      createDownloadUrls(enquiry.files, ADMIN_LINK_EXPIRY_SECONDS).then((files) =>
        sendAdminNotification(enquiry, files)
      ),
      sendVisitorConfirmation(enquiry),
    ])
    const emailErrors = [adminResult, visitorResult]
      .filter((result): result is PromiseRejectedResult => result.status === 'rejected')
      .map((result) => String(result.reason?.message ?? result.reason))
    if (emailErrors.length) console.error('Enquiry email failed', enquiryId, emailErrors)

    await recordEmailResult(enquiryId, {
      adminSent: adminResult.status === 'fulfilled',
      visitorSent: visitorResult.status === 'fulfilled',
      error: emailErrors.join(' | ') || null,
    })

    return { ok: true }
  } catch (error) {
    console.error(error)
    return { ok: false, error: GENERIC_ERROR }
  }
}
