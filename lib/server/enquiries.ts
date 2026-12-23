import 'server-only'
import { getSupabaseAdmin } from './supabase'
import { ENQUIRY_BUCKET, type EnquiryStatus } from '@/lib/enquiry-rules'

export interface EnquiryFile {
  path: string
  name: string
  size: number
  type: string
}

export interface Enquiry {
  id: string
  created_at: string
  name: string
  email: string
  phone: string | null
  company: string | null
  city: string | null
  service: string | null
  message: string
  files: EnquiryFile[]
  status: EnquiryStatus
  admin_email_sent: boolean
  visitor_email_sent: boolean
  email_error: string | null
}

export type NewEnquiry = Pick<
  Enquiry,
  'id' | 'name' | 'email' | 'phone' | 'company' | 'city' | 'service' | 'message' | 'files'
>

export const ADMIN_PAGE_SIZE = 25

export async function insertEnquiry(enquiry: NewEnquiry): Promise<Enquiry> {
  const { data, error } = await getSupabaseAdmin()
    .from('enquiries')
    .insert(enquiry)
    .select()
    .single()
  if (error) throw new Error(`Failed to save enquiry: ${error.message}`)
  return data as Enquiry
}

export async function recordEmailResult(
  id: string,
  result: { adminSent: boolean; visitorSent: boolean; error: string | null }
) {
  const { error } = await getSupabaseAdmin()
    .from('enquiries')
    .update({
      admin_email_sent: result.adminSent,
      visitor_email_sent: result.visitorSent,
      email_error: result.error,
    })
    .eq('id', id)
  if (error) console.error('Failed to record email result', id, error.message)
}

export async function countRecentEnquiries(email: string, sinceMinutes: number) {
  const since = new Date(Date.now() - sinceMinutes * 60_000).toISOString()
  const { count, error } = await getSupabaseAdmin()
    .from('enquiries')
    .select('id', { count: 'exact', head: true })
    .eq('email', email)
    .gte('created_at', since)
  if (error) throw new Error(`Failed to check recent enquiries: ${error.message}`)
  return count ?? 0
}

export async function listEnquiries(options: { status?: EnquiryStatus; page: number }) {
  const from = (options.page - 1) * ADMIN_PAGE_SIZE
  let query = getSupabaseAdmin()
    .from('enquiries')
    .select('*', { count: 'exact' })
    .order('created_at', { ascending: false })
    .range(from, from + ADMIN_PAGE_SIZE - 1)
  if (options.status) query = query.eq('status', options.status)

  const { data, count, error } = await query
  if (error) throw new Error(`Failed to load enquiries: ${error.message}`)
  return { enquiries: (data ?? []) as Enquiry[], total: count ?? 0 }
}

export async function getEnquiry(id: string): Promise<Enquiry | null> {
  const { data, error } = await getSupabaseAdmin()
    .from('enquiries')
    .select('*')
    .eq('id', id)
    .maybeSingle()
  if (error) throw new Error(`Failed to load enquiry: ${error.message}`)
  return data as Enquiry | null
}

export async function updateEnquiryStatus(id: string, status: EnquiryStatus) {
  const { error } = await getSupabaseAdmin()
    .from('enquiries')
    .update({ status })
    .eq('id', id)
  if (error) throw new Error(`Failed to update status: ${error.message}`)
}

export async function listUploadedFiles(enquiryId: string) {
  const { data, error } = await getSupabaseAdmin()
    .storage.from(ENQUIRY_BUCKET)
    .list(enquiryId, { limit: 100 })
  if (error) throw new Error(`Failed to list uploaded files: ${error.message}`)
  return data
    .filter((object) => object.id !== null)
    .map((object) => ({
      path: `${enquiryId}/${object.name}`,
      storedName: object.name,
      size: Number(object.metadata?.size ?? 0),
      type: String(object.metadata?.mimetype ?? ''),
    }))
}

export async function createSignedUploads(paths: string[]) {
  const storage = getSupabaseAdmin().storage.from(ENQUIRY_BUCKET)
  return Promise.all(
    paths.map(async (path) => {
      const { data, error } = await storage.createSignedUploadUrl(path)
      if (error) throw new Error(`Failed to prepare upload: ${error.message}`)
      return { path: data.path, token: data.token }
    })
  )
}

export async function createFileLinks(files: EnquiryFile[], expiresInSeconds: number) {
  const storage = getSupabaseAdmin().storage.from(ENQUIRY_BUCKET)
  return Promise.all(
    files.map(async (file) => {
      const [view, download] = await Promise.all([
        storage.createSignedUrl(file.path, expiresInSeconds),
        storage.createSignedUrl(file.path, expiresInSeconds, { download: file.name }),
      ])
      return {
        ...file,
        viewUrl: view.data?.signedUrl ?? null,
        downloadUrl: download.data?.signedUrl ?? null,
      }
    })
  )
}

export async function createDownloadUrls(files: EnquiryFile[], expiresInSeconds: number) {
  if (files.length === 0) return []
  const { data, error } = await getSupabaseAdmin()
    .storage.from(ENQUIRY_BUCKET)
    .createSignedUrls(
      files.map((file) => file.path),
      expiresInSeconds
    )
  if (error) throw new Error(`Failed to create download links: ${error.message}`)
  return files.map((file, i) => ({ ...file, url: data[i]?.signedUrl ?? null }))
}
