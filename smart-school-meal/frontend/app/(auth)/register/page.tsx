'use client'

import { useState, useCallback } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Utensils, ArrowLeft, ArrowRight, Loader2, Check } from 'lucide-react'

type Step = 1 | 2 | 3 | 4

export default function RegisterPage() {
  const router = useRouter()
  const [step, setStep] = useState<Step>(1)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [otpSent, setOtpSent] = useState(false)
  const [otpVerified, setOtpVerified] = useState(false)

  // Form data
  const [phone, setPhone] = useState('')
  const [rawPhone, setRawPhone] = useState('')
  const [otp, setOtp] = useState('')
  const [name, setName] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  // Phone formatting
  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    
    // Allow only numbers after +
    const cleaned = value.replace(/[^\d+]/g, '')
    
    // Ensure it starts with +998
    if (!cleaned.startsWith('+998')) {
      if (cleaned.startsWith('998')) {
        setPhone('+998' + cleaned.slice(3))
        setRawPhone('+998' + cleaned.slice(3))
      } else if (cleaned.startsWith('8')) {
        setPhone('+998' + cleaned.slice(1))
        setRawPhone('+998' + cleaned.slice(1))
      } else {
        setPhone('')
        setRawPhone('')
      }
      return
    }
    
    // Format: +998 XX XXX XX XX
    const numbers = cleaned.slice(4)
    if (numbers.length <= 2) {
      setPhone('+998 ' + numbers)
    } else if (numbers.length <= 5) {
      setPhone('+998 ' + numbers.slice(0, 2) + ' ' + numbers.slice(2))
    } else if (numbers.length <= 7) {
      setPhone('+998 ' + numbers.slice(0, 2) + ' ' + numbers.slice(2, 5) + ' ' + numbers.slice(5))
    } else {
      setPhone('+998 ' + numbers.slice(0, 2) + ' ' + numbers.slice(2, 5) + ' ' + numbers.slice(5, 7) + ' ' + numbers.slice(7, 9))
    }
    setRawPhone(cleaned)
  }

  const getCleanPhone = () => {
    return rawPhone || phone.replace(/\s/g, '')
  }

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault()
    
    const cleanPhone = getCleanPhone()
    if (cleanPhone.length !== 13) {
      setError('Введите номер телефона полностью (+998 XX XXX XX XX)')
      return
    }
    
    setLoading(true)
    setError('')

    try {
      const response = await fetch('http://localhost:3001/api/auth/send-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone: cleanPhone }),
      })

      const data = await response.json()

      if (data.success) {
        setOtpSent(true)
        setStep(2)
        // Show OTP in dev mode
        if (data.data.code) {
          setOtp(data.data.code)
        }
      } else {
        setError(data.error?.message || 'Ошибка отправки')
      }
    } catch {
      setError('Сервер недоступен. Убедитесь что backend запущен.')
    } finally {
      setLoading(false)
    }
  }

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (otp.length !== 6) {
      setError('Введите 6-значный код')
      return
    }
    
    setLoading(true)
    setError('')

    try {
      const response = await fetch('http://localhost:3001/api/auth/verify-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone: getCleanPhone(), code: otp }),
      })

      const data = await response.json()

      if (data.success) {
        setOtpVerified(true)
        setStep(3)
      } else {
        setError(data.error?.message || 'Неверный код')
      }
    } catch {
      setError('Сервер недоступен')
    } finally {
      setLoading(false)
    }
  }

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    if (password.length < 6) {
      setError('Пароль должен быть минимум 6 символов')
      setLoading(false)
      return
    }

    if (password !== confirmPassword) {
      setError('Пароли не совпадают')
      setLoading(false)
      return
    }

    if (name.length < 2) {
      setError('Введите имя (минимум 2 символа)')
      setLoading(false)
      return
    }

    try {
      const response = await fetch('http://localhost:3001/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          phone: getCleanPhone(), 
          password, 
          name 
        }),
      })

      const data = await response.json()

      if (data.success) {
        localStorage.setItem('accessToken', data.data.accessToken)
        localStorage.setItem('refreshToken', data.data.refreshToken)
        localStorage.setItem('user', JSON.stringify(data.data.user))
        setStep(4)
      } else {
        setError(data.error?.message || 'Ошибка регистрации')
      }
    } catch {
      setError('Сервер недоступен')
    } finally {
      setLoading(false)
    }
  }

  const resetForm = () => {
    setStep(1)
    setPhone('')
    setRawPhone('')
    setOtp('')
    setName('')
    setPassword('')
    setConfirmPassword('')
    setOtpSent(false)
    setOtpVerified(false)
    setError('')
  }

  const StepIndicator = () => (
    <div className="flex items-center justify-center gap-2 mb-6">
      {[1, 2, 3].map((s) => (
        <div
          key={s}
          className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors ${
            step >= s ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
          }`}
        >
          {step > s ? <Check className="w-4 h-4" /> : s}
        </div>
      ))}
    </div>
  )

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-primary/10 to-background p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-1">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <Utensils className="w-6 h-6 text-white" />
            </div>
            <span className="font-bold text-xl">Smart School Meal</span>
          </div>
          <CardTitle className="text-2xl">Регистрация</CardTitle>
          <CardDescription>
            {step === 1 && 'Введите номер телефона'}
            {step === 2 && 'Введите код из SMS'}
            {step === 3 && 'Заполните данные'}
            {step === 4 && 'Регистрация завершена!'}
          </CardDescription>
        </CardHeader>

        <CardContent>
          {step < 4 && <StepIndicator />}

          {error && (
            <div className="bg-destructive/10 text-destructive text-sm p-3 rounded-md mb-4">
              {error}
            </div>
          )}

          {/* Step 1: Phone */}
          {step === 1 && (
            <form onSubmit={handleSendOtp} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="phone">Телефон</Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="+998 90 123 45 67"
                  value={phone}
                  onChange={handlePhoneChange}
                  autoComplete="tel"
                  required
                />
                <p className="text-xs text-muted-foreground">
                  Пример: +998 90 123 45 67
                </p>
              </div>
              <Button type="submit" className="w-full" disabled={loading || phone.length < 13}>
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Отправка...
                  </>
                ) : (
                  <>
                    Отправить код
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </>
                )}
              </Button>
            </form>
          )}

          {/* Step 2: OTP */}
          {step === 2 && (
            <form onSubmit={handleVerifyOtp} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="otp">Код из SMS</Label>
                <Input
                  id="otp"
                  type="text"
                  inputMode="numeric"
                  placeholder="000000"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  className="text-center text-2xl tracking-[0.5em]"
                  autoComplete="one-time-code"
                  required
                />
                <p className="text-sm text-muted-foreground text-center">
                  Код отправлен на {phone}
                </p>
                {otp && (
                  <p className="text-sm text-green-600 text-center font-medium">
                    DEV: ваш код - {otp}
                  </p>
                )}
              </div>
              <Button type="submit" className="w-full" disabled={loading || otp.length !== 6}>
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Проверка...
                  </>
                ) : (
                  'Подтвердить'
                )}
              </Button>
              <Button
                type="button"
                variant="ghost"
                className="w-full"
                onClick={resetForm}
              >
                <ArrowLeft className="mr-2 h-4 w-4" />
                Изменить номер
              </Button>
            </form>
          )}

          {/* Step 3: User Data */}
          {step === 3 && (
            <form onSubmit={handleRegister} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Ваше имя</Label>
                <Input
                  id="name"
                  type="text"
                  placeholder="Иван Иванов"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  autoComplete="name"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Пароль</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Минимум 6 символов"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="new-password"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="confirmPassword">Подтвердите пароль</Label>
                <Input
                  id="confirmPassword"
                  type="password"
                  placeholder="Повторите пароль"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  autoComplete="new-password"
                  required
                />
              </div>
              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Регистрация...
                  </>
                ) : (
                  'Зарегистрироваться'
                )}
              </Button>
            </form>
          )}

          {/* Step 4: Success */}
          {step === 4 && (
            <div className="text-center space-y-4 py-6">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                <Check className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold">Добро пожаловать!</h3>
              <p className="text-muted-foreground">
                Аккаунт успешно создан. Теперь вы можете добавить ребёнка и начать пользоваться системой.
              </p>
              <Button onClick={() => router.push('/parent')} className="w-full gap-2">
                Перейти в кабинет
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          )}
        </CardContent>

        {step < 4 && (
          <CardFooter className="flex justify-center">
            <p className="text-sm text-muted-foreground">
              Уже есть аккаунт?{' '}
              <Link href="/login" className="text-primary hover:underline">
                Войти
              </Link>
            </p>
          </CardFooter>
        )}
      </Card>
    </div>
  )
}
