import { z } from 'zod'

export const SendOtpDto = z.object({
  phone: z.string().regex(/^\+998[0-9]{9}$/, 'Invalid phone number'),
})

export const VerifyOtpDto = z.object({
  phone: z.string().regex(/^\+998[0-9]{9}$/),
  code: z.string().length(6),
})

export const LoginDto = z.object({
  phone: z.string().regex(/^\+998[0-9]{9}$/),
  password: z.string().min(6),
})

export const RegisterDto = z.object({
  phone: z.string().regex(/^\+998[0-9]{9}$/),
  password: z.string().min(6),
  name: z.string().min(2),
})
