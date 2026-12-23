'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { ENQUIRY_STATUSES, type EnquiryStatus } from '@/lib/enquiry-rules'
import {
  endAdminSession,
  isAdmin,
  isCorrectPassword,
  startAdminSession,
} from '@/lib/server/admin-auth'
import { updateEnquiryStatus } from '@/lib/server/enquiries'

export async function login(_prev: { error: string } | null, formData: FormData) {
  const password = String(formData.get('password') ?? '')
  if (!password || !isCorrectPassword(password)) {
    // Slows down password guessing.
    await new Promise((resolve) => setTimeout(resolve, 1000))
    return { error: 'Incorrect password.' }
  }
  await startAdminSession()
  redirect('/admin')
}

export async function logout() {
  await endAdminSession()
  redirect('/admin/login')
}

export async function setEnquiryStatus(
  id: string,
  status: EnquiryStatus
): Promise<{ ok: true } | { ok: false; error: string }> {
  if (!(await isAdmin())) redirect('/admin/login')

  if (typeof id !== 'string' || !/^[0-9a-f-]{36}$/.test(id) || !ENQUIRY_STATUSES.includes(status)) {
    return { ok: false, error: 'Invalid status.' }
  }

  try {
    await updateEnquiryStatus(id, status)
  } catch (error) {
    console.error(error)
    return { ok: false, error: 'Could not update status. Please try again.' }
  }
  revalidatePath('/admin')
  revalidatePath(`/admin/enquiries/${id}`)
  return { ok: true }
}
