import 'dotenv/config'
import { z } from 'zod'

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  PORT: z.string().default('3001'),
  
  DATABASE_URL: z.string().default('postgresql://postgres:postgres@localhost:5432/smartschool'),
  REDIS_URL: z.string().optional(),
  
  JWT_SECRET: z.string().default('dev-secret-change-in-production'),
  JWT_EXPIRES_IN: z.string().default('7d'),
  JWT_REFRESH_SECRET: z.string().default('dev-refresh-secret-change-in-production'),
  JWT_REFRESH_EXPIRES_IN: z.string().default('30d'),
  
  OTP_EXPIRES_MINUTES: z.string().default('5'),
  OTP_LENGTH: z.string().default('6'),
  
  SMS_API_KEY: z.string().optional(),
  SMS_SENDER: z.string().default('SmartSchool'),
  SMS_PROVIDER: z.string().default('sms_aero'),
  
  PAYME_MERCHANT_ID: z.string().default(''),
  PAYME_SECRET_KEY: z.string().default(''),
  PAYME_CALLBACK_URL: z.string().default('http://localhost:3001/api/payments/callback/payme'),
  
  CLICK_SERVICE_ID: z.string().default(''),
  CLICK_SECRET_KEY: z.string().default(''),
  CLICK_MERCHANT_USER_ID: z.string().default(''),
  CLICK_CALLBACK_URL: z.string().default('http://localhost:3001/api/payments/callback/click'),
  
  CORS_ORIGIN: z.string().default('http://localhost:3000'),
  FRONTEND_URL: z.string().default('http://localhost:3000'),
})

const { success, data } = envSchema.safeParse(process.env)

if (!success) {
  console.error('❌ Invalid environment variables:')
  console.error(JSON.stringify(data, null, 2))
  process.exit(1)
}

export const env = data

export const isDev = env.NODE_ENV === 'development'
export const isProd = env.NODE_ENV === 'production'
