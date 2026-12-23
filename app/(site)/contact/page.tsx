'use client'

import { useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import { Container } from '@/components/layout/Container'
import { Section } from '@/components/layout/Section'
import { SectionHeading } from '@/components/common/SectionHeading'
import { Button } from '@/components/common/Button'
import { FormField, Input, Select, Textarea } from '@/components/common/FormField'
import { Mail, Phone, MapPin, Upload, FileText, Image as ImageIcon, X } from 'lucide-react'
import { siteConfig } from '@/config/site'
import { services } from '@/data/services'
import {
  ENQUIRY_BUCKET,
  FIELD_LIMITS,
  MAX_FILES,
  MAX_FILE_SIZE,
  formatFileSize,
  isAllowedFileType,
} from '@/lib/enquiry-rules'
import { getSupabaseBrowser } from '@/lib/supabase-browser'
import { prepareEnquiryUploads, submitEnquiry } from './actions'
import { PageHero } from '@/components/common/PageHero'

const SUBMIT_ERROR = 'Something went wrong while sending your enquiry. Please try again or email us directly.'

export default function ContactPage() {
  const [formState, setFormState] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [files, setFiles] = useState<File[]>([])
  const [fileError, setFileError] = useState('')
  const [submitError, setSubmitError] = useState('')

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const selected = Array.from(e.target.files ?? [])
    e.target.value = ''

    const errors: string[] = []
    const accepted: File[] = []
    for (const file of selected) {
      if (!isAllowedFileType(file.type)) {
        errors.push(`${file.name} is not an image or PDF.`)
      } else if (file.size > MAX_FILE_SIZE) {
        errors.push(`${file.name} is larger than 10 MB.`)
      } else {
        accepted.push(file)
      }
    }

    const slots = MAX_FILES - files.length
    if (accepted.length > slots) {
      errors.push(`You can attach up to ${MAX_FILES} files.`)
    }

    setFiles([...files, ...accepted.slice(0, Math.max(slots, 0))])
    setFileError(errors.join(' '))
  }

  const removeFile = (index: number) => {
    setFiles(files.filter((_, i) => i !== index))
    setFileError('')
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (formState === 'submitting') return
    setFormState('submitting')
    setSubmitError('')

    const form = new FormData(e.currentTarget)
    const field = (name: string) => String(form.get(name) ?? '')

    try {
      let enquiryId: string | null = null
      if (files.length > 0) {
        const prepared = await prepareEnquiryUploads(
          files.map((file) => ({ name: file.name, size: file.size, type: file.type }))
        )
        if (!prepared.ok) throw new Error(prepared.error)

        const storage = getSupabaseBrowser().storage.from(ENQUIRY_BUCKET)
        await Promise.all(
          prepared.uploads.map(async (upload, i) => {
            const { error } = await storage.uploadToSignedUrl(upload.path, upload.token, files[i], {
              contentType: files[i].type,
            })
            if (error) throw new Error(`Could not upload ${files[i].name}. Please try again.`)
          })
        )
        enquiryId = prepared.enquiryId
      }

      const result = await submitEnquiry({
        enquiryId,
        name: field('name'),
        email: field('email'),
        phone: field('phone'),
        company: field('company'),
        city: field('city'),
        service: field('service'),
        message: field('message'),
        website: field('website'),
      })
      if (!result.ok) throw new Error(result.error)

      setFiles([])
      setFormState('success')
    } catch (error) {
      setSubmitError(error instanceof Error && error.message ? error.message : SUBMIT_ERROR)
      setFormState('error')
    }
  }

  return (
    <>
      <PageHero
        title="Let's Build"
        highlight="Something Great"
        description="Get in touch to discuss your engineering project requirements. We're here to help turn your concepts into reality."
      />

      <Section background="primary">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Info */}
            <div className="space-y-8">
              <SectionHeading
                title="Get in Touch"
                description="Reach out through any of these channels"
              />

              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-accent-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-accent-primary" />
                  </div>
                  <div>
                    <a
                      href={`mailto:${siteConfig.contact.email}`}
                      className="text-text-secondary hover:text-accent-primary transition-colors"
                    >
                      {siteConfig.contact.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-accent-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-accent-primary" />
                  </div>
                  <div>
                    <a
                      href={`tel:${siteConfig.contact.phone}`}
                      className="text-text-secondary hover:text-accent-primary transition-colors"
                    >
                      {siteConfig.contact.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-accent-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-accent-primary" />
                  </div>
                  <div>
                    <p className="text-text-secondary">
                      {siteConfig.contact.address}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className="bg-background-secondary rounded-lg p-8">
                <h2 className="text-heading-medium font-display font-semibold text-text-primary mb-6">
                  Send us a Message
                </h2>

                {formState === 'success' ? (
                  <div className="bg-green-50 border border-green-200 rounded-lg p-6 text-center">
                    <h3 className="text-lg font-semibold text-green-800 mb-2">
                      Thank You!
                    </h3>
                    <p className="text-green-700">
                      We've received your message and will get back to you soon.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="hidden" aria-hidden="true">
                      <label htmlFor="website">Leave this field empty</label>
                      <input type="text" id="website" name="website" tabIndex={-1} autoComplete="off" />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <FormField label="Name" htmlFor="name" required>
                        <Input
                          type="text"
                          id="name"
                          name="name"
                          required
                          maxLength={FIELD_LIMITS.name}
                          placeholder="Your name"
                        />
                      </FormField>

                      <FormField label="Email" htmlFor="email" required>
                        <Input
                          type="email"
                          id="email"
                          name="email"
                          required
                          maxLength={FIELD_LIMITS.email}
                          placeholder="your@email.com"
                        />
                      </FormField>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <FormField label="Phone" htmlFor="phone" required>
                        <Input
                          type="tel"
                          id="phone"
                          name="phone"
                          required
                          inputMode="numeric"
                          autoComplete="tel-national"
                          pattern="[0-9]{10}"
                          title="Enter a 10-digit mobile number"
                          onInput={(e) => {
                            let digits = e.currentTarget.value.replace(/\D/g, '')
                            // Drops a pasted +91 or leading 0 so "+91 98765 43210" becomes "9876543210".
                            if (digits.length > FIELD_LIMITS.phone) digits = digits.replace(/^(91|0)/, '')
                            e.currentTarget.value = digits.slice(0, FIELD_LIMITS.phone)
                          }}
                          placeholder="10-digit mobile number"
                        />
                      </FormField>

                      <FormField label="Company" htmlFor="company">
                        <Input
                          type="text"
                          id="company"
                          name="company"
                          maxLength={FIELD_LIMITS.company}
                          placeholder="Company name"
                        />
                      </FormField>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <FormField label="City" htmlFor="city">
                        <Input
                          type="text"
                          id="city"
                          name="city"
                          maxLength={FIELD_LIMITS.city}
                          autoComplete="address-level2"
                          placeholder="Your city"
                        />
                      </FormField>

                      <FormField label="Service Required" htmlFor="service">
                        <Select id="service" name="service">
                          <option value="">Select a service</option>
                          {services.map((service) => (
                            <option key={service.id} value={service.slug}>
                              {service.title}
                            </option>
                          ))}
                          <option value="other">Other / General Inquiry</option>
                        </Select>
                      </FormField>
                    </div>

                    <FormField label="Description" htmlFor="message" required>
                      <Textarea
                        id="message"
                        name="message"
                        required
                        maxLength={FIELD_LIMITS.message}
                        rows={6}
                        placeholder="Tell us about your project requirements..."
                      />
                    </FormField>

                    <div>
                      <span className="block text-sm font-medium text-text-primary mb-2">
                        Files
                      </span>
                      <label
                        htmlFor="files"
                        className={`flex flex-col items-center justify-center gap-2 w-full px-4 py-6 border-2 border-dashed border-border rounded-sm text-center transition-colors focus-within:ring-2 focus-within:ring-accent-primary ${
                          files.length >= MAX_FILES
                            ? 'opacity-50 cursor-not-allowed'
                            : 'cursor-pointer hover:border-accent-primary'
                        }`}
                      >
                        <Upload className="w-6 h-6 text-accent-primary" />
                        <span className="text-sm text-text-primary">
                          Click to upload images or PDFs
                        </span>
                        <span className="text-xs text-text-secondary">
                          Up to {MAX_FILES} files, max 10 MB each
                        </span>
                        <input
                          type="file"
                          id="files"
                          name="files"
                          accept="image/*,application/pdf"
                          multiple
                          disabled={files.length >= MAX_FILES}
                          onChange={handleFileChange}
                          className="sr-only"
                        />
                      </label>

                      {fileError && (
                        <p className="mt-2 text-sm text-red-600" role="alert">
                          {fileError}
                        </p>
                      )}

                      {files.length > 0 && (
                        <ul className="mt-3 space-y-2">
                          {files.map((file, index) => (
                            <li
                              key={`${file.name}-${index}`}
                              className="flex items-center gap-3 px-3 py-2 border border-border rounded-sm text-sm"
                            >
                              {file.type === 'application/pdf' ? (
                                <FileText className="w-4 h-4 flex-shrink-0 text-accent-primary" />
                              ) : (
                                <ImageIcon className="w-4 h-4 flex-shrink-0 text-accent-primary" />
                              )}
                              <span className="flex-1 truncate text-text-primary">{file.name}</span>
                              <span className="text-xs text-text-secondary">{formatFileSize(file.size)}</span>
                              <button
                                type="button"
                                onClick={() => removeFile(index)}
                                className="p-1 text-text-secondary hover:text-red-600 transition-colors"
                                aria-label={`Remove ${file.name}`}
                              >
                                <X className="w-4 h-4" />
                              </button>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    {submitError && (
                      <div className="bg-red-50 border border-red-200 rounded-sm px-4 py-3 text-sm text-red-700" role="alert">
                        {submitError}
                      </div>
                    )}

                    <div>
                      <Button
                        type="submit"
                        disabled={formState === 'submitting'}
                        variant="primary"
                        size="large"
                        className="w-full md:w-auto"
                        showArrow
                      >
                        {formState === 'submitting' ? 'Submitting...' : 'Submit'}
                      </Button>
                    </div>

                    <p className="text-sm text-text-secondary">
                      * Required fields. We'll respond to your inquiry within 1-2 business days.
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </>
  )
}
