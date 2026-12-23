'use client'

import { useActionState } from 'react'
import { Button } from '@/components/common/Button'
import { FormField, Input } from '@/components/common/FormField'
import { login } from '../actions'

export function LoginForm() {
  const [state, formAction, pending] = useActionState(login, null)

  return (
    <form action={formAction} className="space-y-4">
      <FormField label="Password" htmlFor="password">
        <Input type="password" id="password" name="password" required autoFocus autoComplete="current-password" />
      </FormField>
      {state?.error && (
        <p className="text-sm text-red-600" role="alert">
          {state.error}
        </p>
      )}
      <Button type="submit" disabled={pending} className="w-full">
        {pending ? 'Logging in...' : 'Log in'}
      </Button>
    </form>
  )
}
