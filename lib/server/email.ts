import 'server-only'
import nodemailer, { type Transporter } from 'nodemailer'
import { requireEnv } from './env'
import { siteConfig } from '@/config/site'
import { formatDateTime, formatFileSize, serviceLabel } from '@/lib/enquiry-rules'
import type { Enquiry, EnquiryFile } from './enquiries'

// Matches the website theme in tailwind.config.ts.
const BRAND = {
  primary: '#2563EB',
  secondary: '#06B6D4',
  tint: '#EFF6FF',
  cyanTint: '#ECFEFF',
  page: '#F7F8FA',
  text: '#15191F',
  muted: '#68717D',
  border: '#E5E7EB',
}
const FONT = "'Segoe UI',Roboto,Helvetica,Arial,sans-serif"

let transporter: Transporter | undefined

function getTransporter() {
  const port = Number(process.env.SMTP_PORT ?? 465)
  transporter ??= nodemailer.createTransport({
    host: requireEnv('SMTP_HOST'),
    port,
    // 465 is implicit TLS; 587 starts plaintext and upgrades via STARTTLS.
    secure: port === 465,
    auth: {
      user: requireEnv('SMTP_USER'),
      pass: requireEnv('SMTP_PASSWORD'),
    },
  })
  return transporter
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function siteUrl() {
  return (process.env.SITE_URL || siteConfig.url).replace(/\/$/, '')
}

function detailRows(enquiry: Enquiry) {
  return [
    ['Name', enquiry.name],
    ['Email', enquiry.email],
    ['Phone', enquiry.phone || 'Not provided'],
    ['Company', enquiry.company || 'Not provided'],
    ['City', enquiry.city || 'Not provided'],
    ['Service', serviceLabel(enquiry.service)],
    ['Submitted', `${formatDateTime(enquiry.created_at)} IST`],
  ] as const
}

function renderText(enquiry: Enquiry) {
  return [
    ...detailRows(enquiry).map(([label, value]) => `${label}: ${value}`),
    '',
    'Description:',
    enquiry.message,
  ].join('\n')
}

function button(href: string, label: string, color: string, textColor = '#ffffff') {
  return `<a href="${escapeHtml(href)}" style="display:inline-block;margin:4px 6px 4px 0;padding:10px 20px;background:${color};color:${textColor};font-family:${FONT};font-size:14px;font-weight:600;text-decoration:none;border:2px solid ${color === '#ffffff' ? textColor : color};border-radius:8px">${label}</a>`
}

function sectionTitle(title: string) {
  return `<tr><td style="padding:28px 32px 10px"><table role="presentation" cellpadding="0" cellspacing="0"><tr>
<td style="width:4px;background:${BRAND.primary};background-image:linear-gradient(180deg,${BRAND.primary},${BRAND.secondary});border-radius:4px">&nbsp;</td>
<td style="padding-left:10px;font-family:${FONT};font-size:13px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:${BRAND.text}">${title}</td>
</tr></table></td></tr>`
}

function detailsGrid(enquiry: Enquiry) {
  const rows = detailRows(enquiry)
  const cells = rows.map(
    ([label, value]) =>
      `<td width="50%" valign="top" style="padding:6px">
<div style="background:${BRAND.page};border:1px solid ${BRAND.border};border-radius:12px;padding:12px 14px">
<div style="font-family:${FONT};font-size:11px;font-weight:700;letter-spacing:1px;text-transform:uppercase;color:${BRAND.primary}">${label}</div>
<div style="margin-top:4px;font-family:${FONT};font-size:15px;color:${BRAND.text};word-break:break-word">${escapeHtml(value)}</div>
</div></td>`
  )
  const pairs: string[] = []
  for (let i = 0; i < cells.length; i += 2) {
    pairs.push(`<tr>${cells[i]}${cells[i + 1] ?? '<td width="50%"></td>'}</tr>`)
  }
  return `<tr><td style="padding:0 26px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0">${pairs.join('')}</table></td></tr>`
}

function descriptionBlock(message: string) {
  return `${sectionTitle('Description')}
<tr><td style="padding:0 32px">
<div style="background:${BRAND.cyanTint};border-left:4px solid ${BRAND.secondary};border-radius:0 12px 12px 0;padding:16px 18px;font-family:${FONT};font-size:15px;line-height:1.65;color:${BRAND.text};white-space:pre-wrap">${escapeHtml(message)}</div>
</td></tr>`
}

function fileList(files: { size: number; url?: string | null }[], title: string) {
  if (files.length === 0) return ''
  const items = files
    .map(
      (file, i) => `<tr><td style="padding:5px 0">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid ${BRAND.border};border-radius:12px"><tr>
<td style="padding:12px 14px;font-family:${FONT};font-size:14px;color:${BRAND.text}">
<span style="display:inline-block;width:8px;height:8px;margin-right:8px;background:${BRAND.secondary};border-radius:50%"></span>File ${i + 1}
<span style="color:${BRAND.muted};font-size:12px">&nbsp;&middot;&nbsp;${formatFileSize(file.size)}</span></td>
${file.url ? `<td align="right" style="padding:8px 12px"><a href="${escapeHtml(file.url)}" style="display:inline-block;padding:7px 14px;background:${BRAND.primary};color:#ffffff;font-family:${FONT};font-size:12px;font-weight:600;text-decoration:none;border-radius:8px">Download</a></td>` : ''}
</tr></table></td></tr>`
    )
    .join('')
  return `${sectionTitle(title)}<tr><td style="padding:0 32px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0">${items}</table></td></tr>`
}

function layout(options: { preheader: string; badge: string; heading: string; intro: string; body: string }) {
  const { name, contact } = siteConfig
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light only"><meta name="supported-color-schemes" content="light"></head>
<body style="margin:0;padding:0;background:${BRAND.page}">
<div style="display:none;max-height:0;overflow:hidden;opacity:0">${escapeHtml(options.preheader)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${BRAND.page}"><tr><td align="center" style="padding:28px 12px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:620px;background:#ffffff;border:1px solid ${BRAND.border};border-radius:20px;overflow:hidden">

<tr><td bgcolor="${BRAND.primary}" style="height:6px;line-height:6px;font-size:0;background:${BRAND.primary};background-image:linear-gradient(90deg,${BRAND.primary},${BRAND.secondary})">&nbsp;</td></tr>
<tr><td style="padding:30px 32px 8px;background:#ffffff">
<div style="font-family:${FONT};font-size:22px;font-weight:800;letter-spacing:2px;color:${BRAND.primary}">MECHVISION <span style="color:${BRAND.secondary}">3D</span></div>
<div style="margin-top:4px;font-family:${FONT};font-size:11px;letter-spacing:3px;color:${BRAND.muted}">FROM VISION TO REALITY</div>
<div style="margin-top:26px"><span style="display:inline-block;padding:6px 14px;background:${BRAND.tint};border-radius:999px;font-family:${FONT};font-size:11px;font-weight:700;letter-spacing:1.5px;color:${BRAND.primary}">${options.badge}</span></div>
<h1 style="margin:14px 0 0;font-family:${FONT};font-size:26px;line-height:1.3;font-weight:700;color:${BRAND.text}">${options.heading}</h1>
<p style="margin:10px 0 0;font-family:${FONT};font-size:15px;line-height:1.6;color:${BRAND.muted}">${options.intro}</p>
</td></tr>

${options.body}

<tr><td style="padding:32px 0 0"></td></tr>
<tr><td bgcolor="${BRAND.page}" style="background:${BRAND.page};border-top:1px solid ${BRAND.border};padding:26px 32px">
<div style="font-family:${FONT};font-size:15px;font-weight:700;color:${BRAND.text}">${escapeHtml(name)}</div>
<div style="margin-top:4px;font-family:${FONT};font-size:12px;color:${BRAND.secondary}">Design Smarter. Build Faster. Innovate Freely.</div>
<div style="margin-top:14px;font-family:${FONT};font-size:13px;line-height:1.8;color:${BRAND.muted}">
<a href="mailto:${escapeHtml(contact.email)}" style="color:${BRAND.primary};text-decoration:none">${escapeHtml(contact.email)}</a><br>
<a href="tel:${escapeHtml(contact.phone.replace(/\s/g, ''))}" style="color:${BRAND.primary};text-decoration:none">${escapeHtml(contact.phone)}</a><br>
${escapeHtml(contact.address)}
</div>
</td></tr>
</table>
</td></tr></table>
</body></html>`
}

function sender() {
  // Zoho rejects a From that isn't the authenticated mailbox or one of its
  // verified aliases, so this must stay tied to SMTP_USER.
  return `"${siteConfig.name}" <${requireEnv('SMTP_USER')}>`
}

export function renderAdminNotification(enquiry: Enquiry, files: (EnquiryFile & { url: string | null })[]) {
  const fileText = files.length
    ? `\n\nAttachments (links valid for 7 days):\n${files
        .map((file, i) => `- File ${i + 1} (${formatFileSize(file.size)}): ${file.url ?? 'link unavailable'}`)
        .join('\n')}`
    : ''

  const actions = [
    button(`mailto:${enquiry.email}`, `Reply to ${escapeHtml(enquiry.name.split(' ')[0])}`, BRAND.primary),
    enquiry.phone ? button(`tel:+91${enquiry.phone}`, 'Call now', BRAND.secondary) : '',
    button(`${siteUrl()}/admin/enquiries/${enquiry.id}`, 'Open in admin', '#ffffff', BRAND.primary),
  ].join('')

  const body = `<tr><td style="padding:24px 32px 0">${actions}</td></tr>
${sectionTitle('Contact details')}
${detailsGrid(enquiry)}
${descriptionBlock(enquiry.message)}
${fileList(files, 'Attachments &middot; links valid for 7 days')}`

  return {
    subject: `New enquiry from ${enquiry.name}`,
    text: `A new visitor has reached out through the website.\n\n${renderText(enquiry)}${fileText}`,
    html: layout({
      preheader: `${enquiry.name} is interested in ${serviceLabel(enquiry.service)}`,
      badge: 'NEW ENQUIRY',
      heading: `${escapeHtml(enquiry.name)} just reached out`,
      intro: `Interested in <strong style="color:${BRAND.text}">${escapeHtml(serviceLabel(enquiry.service))}</strong> &middot; ${escapeHtml(formatDateTime(enquiry.created_at))} IST`,
      body,
    }),
  }
}

export async function sendAdminNotification(enquiry: Enquiry, files: (EnquiryFile & { url: string | null })[]) {
  await getTransporter().sendMail({
    from: sender(),
    to: requireEnv('ENQUIRY_NOTIFY_EMAIL'),
    replyTo: enquiry.email,
    ...renderAdminNotification(enquiry, files),
  })
}

export function renderVisitorConfirmation(enquiry: Enquiry) {
  const firstName = enquiry.name.split(' ')[0]
  const fileText = enquiry.files.length
    ? `\n\nFiles received: ${enquiry.files.length} file${enquiry.files.length === 1 ? '' : 's'}`
    : ''

  const steps = [
    ['1', 'We review', BRAND.primary],
    ['2', 'We connect', BRAND.secondary],
    ['3', 'We build', BRAND.primary],
  ]
  const stepCells = steps
    .map(
      ([num, title, color]) => `<td width="33%" valign="top" style="padding:6px">
<div style="background:${BRAND.tint};border-radius:14px;padding:16px 14px;text-align:center">
<div style="display:inline-block;width:34px;height:34px;line-height:34px;background:${color};color:#ffffff;border-radius:50%;font-family:${FONT};font-size:15px;font-weight:700">${num}</div>
<div style="margin-top:10px;font-family:${FONT};font-size:14px;font-weight:700;color:${BRAND.text}">${title}</div>
</div></td>`
    )
    .join('')

  const body = `${sectionTitle('What happens next')}
<tr><td style="padding:0 26px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>${stepCells}</tr></table></td></tr>
${sectionTitle('Your submission')}
${detailsGrid(enquiry)}
${descriptionBlock(enquiry.message)}
${fileList(enquiry.files, 'Files received')}
<tr><td align="center" style="padding:30px 32px 0">
<p style="margin:0 0 14px;font-family:${FONT};font-size:14px;color:${BRAND.muted}">While you wait, see what we can build for you.</p>
${button(`${siteUrl()}/services`, 'Explore our services', BRAND.primary)}
${button(`${siteUrl()}/portfolio`, 'View our work', '#ffffff', BRAND.primary)}
</td></tr>`

  return {
    subject: `We've received your enquiry - ${siteConfig.name}`,
    text: `Hi ${enquiry.name},\n\nThank you for contacting ${siteConfig.name}. We've received your enquiry and will get back to you within 1-2 business days.\n\nHere is a copy of what you submitted:\n\n${renderText(enquiry)}${fileText}\n\nRegards,\n${siteConfig.name}\n${siteConfig.contact.phone}`,
    html: layout({
      preheader: `Thanks ${firstName}, we'll get back to you within 1-2 business days.`,
      badge: 'ENQUIRY RECEIVED',
      heading: `Thank you, ${escapeHtml(firstName)}!`,
      intro: `We've received your enquiry and our team is already on it. Here's a copy of what you sent us.`,
      body,
    }),
  }
}

export async function sendVisitorConfirmation(enquiry: Enquiry) {
  await getTransporter().sendMail({
    from: sender(),
    to: enquiry.email,
    replyTo: requireEnv('ENQUIRY_NOTIFY_EMAIL'),
    ...renderVisitorConfirmation(enquiry),
  })
}
