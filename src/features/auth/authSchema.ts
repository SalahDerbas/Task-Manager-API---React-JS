import { z } from 'zod'

// The same rules as auth.schemas.ts in the API.
const email = z.string().trim().pipe(z.email('Write a valid email address'))

export const loginSchema = z.object({
  email,
  // No length rule here: a wrong password is the API's answer, not a form error.
  password: z.string().min(1, 'Write your password'),
})

export const registerSchema = z.object({
  name: z.string().trim().min(2, 'Write at least 2 characters').max(100, 'Use at most 100 characters'),
  email,
  // ≈ Password::min(8)->letters()->numbers()
  password: z
    .string()
    .min(8, 'Use at least 8 characters')
    .max(128, 'Use at most 128 characters')
    .regex(/[A-Za-z]/, 'Add at least one letter')
    .regex(/\d/, 'Add at least one number'),
})

export type LoginValues = z.infer<typeof loginSchema>
export type RegisterValues = z.infer<typeof registerSchema>
