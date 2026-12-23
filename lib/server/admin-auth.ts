import 'server-only'
import { createHash, createHmac, timingSafeEqual } from 'node:crypto'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { requireEnv } from './env'

const COOKIE_NAME = 'mv_admin_session'
const SESSION_HOURS = 8

function sign(value: string) {
  const secret = requireEnv('ADMIN_SESSION_SECRET')
  if (secret.length < 32) throw new Error('ADMIN_SESSION_SECRET must be at least 32 characters.')
  return createHmac('sha256', secret).update(value).digest('base64url')
}

function safeEqual(a: string, b: string) {
  const hashA = createHash('sha256').update(a).digest()
  const hashB = createHash('sha256').update(b).digest()
  return timingSafeEqual(hashA, hashB)
}

export function isCorrectPassword(password: string) {
  return safeEqual(password, requireEnv('ADMIN_PASSWORD'))
}

export async function startAdminSession() {
  const expiresAt = Date.now() + SESSION_HOURS * 60 * 60 * 1000
  const payload = String(expiresAt)
  ;(await cookies()).set(COOKIE_NAME, `${payload}.${sign(payload)}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    expires: new Date(expiresAt),
  })
}

export async function endAdminSession() {
  ;(await cookies()).delete(COOKIE_NAME)
}

export async function isAdmin() {
  const token = (await cookies()).get(COOKIE_NAME)?.value
  if (!token) return false
  const [payload, signature] = token.split('.')
  if (!payload || !signature || !safeEqual(signature, sign(payload))) return false
  return Number(payload) > Date.now()
}

export async function requireAdmin() {
  if (!(await isAdmin())) redirect('/admin/login')
}
