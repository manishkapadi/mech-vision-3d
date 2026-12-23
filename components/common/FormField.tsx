import type { InputHTMLAttributes, SelectHTMLAttributes, TextareaHTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

const fieldStyles =
  'w-full px-4 py-3 border border-border rounded-sm focus:outline-none focus:ring-2 focus:ring-accent-primary focus:border-transparent'

interface FormFieldProps {
  label: string
  htmlFor: string
  required?: boolean
  children: React.ReactNode
}

export function FormField({ label, htmlFor, required = false, children }: FormFieldProps) {
  return (
    <div>
      <label htmlFor={htmlFor} className="block text-sm font-medium text-text-primary mb-2">
        {label}
        {required && ' *'}
      </label>
      {children}
    </div>
  )
}

export function Input({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return <input className={cn(fieldStyles, className)} {...props} />
}

export function Textarea({ className, ...props }: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea className={cn(fieldStyles, 'resize-none', className)} {...props} />
}

export function Select({ className, ...props }: SelectHTMLAttributes<HTMLSelectElement>) {
  return <select className={cn(fieldStyles, className)} {...props} />
}
