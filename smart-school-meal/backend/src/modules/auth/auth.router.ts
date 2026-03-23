import { Router } from 'express'
import { sendOtp, verifyOtp, register, login, refresh, logout } from './auth.controller'

const router = Router()

router.post('/send-otp', sendOtp)
router.post('/verify-otp', verifyOtp)
router.post('/register', register)
router.post('/login', login)
router.post('/refresh', refresh)
router.post('/logout', logout)

export const authRouter = router
