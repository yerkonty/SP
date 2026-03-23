import { Request, Response } from 'express'
import { generateOtp } from './auth.service'

// Demo OTP storage (in production use Redis or DB)
const demoOtps = new Map<string, { code: string; expires: number }>()

export async function sendOtp(req: Request, res: Response) {
  const { phone } = req.body
  
  if (!phone || !phone.match(/^\+998[0-9]{9}$/)) {
    res.status(400).json({
      success: false,
      error: { message: 'Неверный формат телефона. Пример: +998901234567' }
    })
    return
  }
  
  const code = await generateOtp()
  
  demoOtps.set(phone, {
    code,
    expires: Date.now() + 5 * 60 * 1000
  })
  
  console.log(`[DEV] OTP for ${phone}: ${code}`)
  
  res.json({
    success: true,
    data: {
      message: 'OTP sent successfully',
      code: code,
    },
  })
}

export async function verifyOtp(req: Request, res: Response) {
  const { phone, code } = req.body
  
  const stored = demoOtps.get(phone)
  
  if (!stored || stored.code !== code) {
    res.status(400).json({
      success: false,
      error: { message: 'Неверный код' }
    })
    return
  }
  
  if (stored.expires < Date.now()) {
    res.status(400).json({
      success: false,
      error: { message: 'Код истёк' }
    })
    return
  }
  
  demoOtps.delete(phone)
  
  res.json({
    success: true,
    data: {
      verified: true,
    },
  })
}

export async function register(req: Request, res: Response) {
  const { phone, password, name } = req.body
  
  const user = {
    id: `user_${Date.now()}`,
    phone,
    name,
    role: 'PARENT',
  }
  
  const accessToken = `access_${user.id}_${Date.now()}`
  const refreshToken = `refresh_${user.id}_${Date.now()}`
  
  res.status(201).json({
    success: true,
    data: {
      user,
      accessToken,
      refreshToken,
    },
  })
}

export async function login(req: Request, res: Response) {
  const { phone, password } = req.body
  
  if (!password || password.length < 6) {
    res.status(400).json({
      success: false,
      error: { message: 'Пароль должен быть минимум 6 символов' }
    })
    return
  }
  
  const user = {
    id: `user_${Date.now()}`,
    phone,
    name: 'Demo User',
    role: 'PARENT',
  }
  
  const accessToken = `access_${user.id}_${Date.now()}`
  const refreshToken = `refresh_${user.id}_${Date.now()}`
  
  res.json({
    success: true,
    data: {
      user,
      accessToken,
      refreshToken,
    },
  })
}

export async function refresh(req: Request, res: Response) {
  const accessToken = `access_demo_${Date.now()}`
  const refreshToken = `refresh_demo_${Date.now()}`
  
  res.json({
    success: true,
    data: { accessToken, refreshToken },
  })
}

export async function logout(req: Request, res: Response) {
  res.json({
    success: true,
    data: { message: 'Logged out successfully' },
  })
}
