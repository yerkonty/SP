import { env } from '../../config/env'
import { generateOTP } from '../../lib/otp'

export async function generateOtp(): Promise<string> {
  const length = parseInt(env.OTP_LENGTH || '6', 10)
  return generateOTP(length)
}

export async function sendSms(phone: string, message: string): Promise<void> {
  console.log(`[SMS] To: ${phone}, Message: ${message}`)
}
