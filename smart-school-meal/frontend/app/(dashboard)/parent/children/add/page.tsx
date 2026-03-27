'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Loader2, Check, AlertCircle, User, GraduationCap, Building } from 'lucide-react'
import { Header } from '@/components/header'

interface StudentData {
  studentId: string
  name: string
  className: string
  schoolId: string
  schoolName: string
}

const demoIds = ['150234', '150892', '150456', '150789']

export default function AddChildPage() {
  const router = useRouter()
  
  const [user, setUser] = useState<{ name: string } | null>(null)
  const [studentId, setStudentId] = useState('')
  const [loading, setLoading] = useState(false)
  const [validating, setValidating] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [studentData, setStudentData] = useState<StudentData | null>(null)
  const [dailyLimit, setDailyLimit] = useState('')
  const [cardNumber, setCardNumber] = useState('')

  useEffect(() => {
    const userData = localStorage.getItem('user')
    if (userData) {
      setUser(JSON.parse(userData))
    }
  }, [])

  const handleValidate = async () => {
    if (!studentId) {
      setError('Введите ID ученика')
      return
    }

    setValidating(true)
    setError('')
    setSuccess('')

    try {
      const response = await fetch('http://localhost:3001/api/children/validate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ studentId }),
      })

      const data = await response.json()

      if (data.success) {
        setStudentData(data.data)
        setSuccess('Ученик найден! Данные подтверждены.')
      } else {
        setError(data.error?.message || 'Ученик не найден')
        setStudentData(null)
      }
    } catch {
      setError('Сервер недоступен')
      setStudentData(null)
    } finally {
      setValidating(false)
    }
  }

  const handleSubmit = async () => {
    if (!studentData) {
      setError('Сначала проверьте ID ученика')
      return
    }

    setLoading(true)
    setError('')

    try {
      const response = await fetch('http://localhost:3001/api/children', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          studentId: studentData.studentId,
          balance: 0,
          dailyLimit: dailyLimit ? parseInt(dailyLimit) : null,
          cardNumber: cardNumber || null,
        }),
      })

      const data = await response.json()

      if (data.success) {
        const existing = JSON.parse(localStorage.getItem('children') || '[]')
        localStorage.setItem('children', JSON.stringify([...existing, data.data]))
        router.push('/parent')
      } else {
        setError(data.error?.message || 'Ошибка добавления')
      }
    } catch {
      setError('Сервер недоступен')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Header userName={user?.name} />
      
      <main className="container mx-auto px-4 py-8 max-w-xl">
        <div className="flex items-center gap-4 mb-6">
          <Button variant="ghost" size="icon" asChild>
            <Link href="/parent">←</Link>
          </Button>
          <h1 className="text-xl font-semibold">Добавить ребёнка</h1>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Добавление ребёнка</CardTitle>
            <CardDescription>
              Введите ID ученика из школьной системы
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Error Alert */}
            {error && (
              <div className="bg-destructive/10 text-destructive p-4 rounded-lg flex items-start gap-3">
                <AlertCircle className="h-5 w-5 mt-0.5" />
                <div>
                  <p className="font-medium">Ошибка</p>
                  <p className="text-sm">{error}</p>
                </div>
              </div>
            )}

            {/* Success Alert */}
            {success && (
              <div className="bg-green-100 text-green-700 p-4 rounded-lg flex items-start gap-3">
                <Check className="h-5 w-5 mt-0.5" />
                <div>
                  <p className="font-medium">Ученик найден</p>
                  <p className="text-sm">{success}</p>
                </div>
              </div>
            )}

            {/* Student ID Input */}
            <div className="space-y-2">
              <Label htmlFor="studentId">ID ученика</Label>
              <div className="flex gap-2">
                <Input
                  id="studentId"
                  type="text"
                  placeholder="Например: 150234"
                  value={studentId}
                  onChange={(e) => {
                    setStudentId(e.target.value.replace(/\D/g, '').slice(0, 6))
                    setStudentData(null)
                    setError('')
                    setSuccess('')
                  }}
                  className="text-lg tracking-widest"
                />
                <Button 
                  type="button" 
                  onClick={handleValidate} 
                  disabled={validating || studentId.length < 6}
                  variant="secondary"
                >
                  {validating ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Проверить'}
                </Button>
              </div>
              <div className="text-xs text-muted-foreground">
                <p>Тестовые ID:</p>
                <div className="flex flex-wrap gap-2 mt-1">
                  {demoIds.map((id) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setStudentId(id)}
                      className="bg-muted px-2 py-1 rounded hover:bg-muted/80 transition-colors"
                    >
                      {id}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Student Data Display */}
            {studentData && (
              <div className="bg-green-50 border border-green-200 rounded-lg p-4 space-y-3">
                <div className="flex items-center gap-2 text-green-700 font-medium">
                  <Check className="h-5 w-5" />
                  Данные подтверждены
                </div>
                <div className="grid gap-2 text-sm">
                  <div className="flex items-center gap-2">
                    <User className="h-4 w-4 text-muted-foreground" />
                    <span className="font-medium">{studentData.name}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <GraduationCap className="h-4 w-4 text-muted-foreground" />
                    <span>Класс: {studentData.className}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Building className="h-4 w-4 text-muted-foreground" />
                    <span>{studentData.schoolName}</span>
                  </div>
                </div>
              </div>
            )}

            {/* Optional Settings */}
            {studentData && (
              <div className="space-y-4 pt-4 border-t">
                <h3 className="font-medium">Дополнительные настройки</h3>
                
                <div className="space-y-2">
                  <Label htmlFor="dailyLimit">Дневной лимит (UZS)</Label>
                  <Input
                    id="dailyLimit"
                    type="number"
                    placeholder="Например: 50000"
                    value={dailyLimit}
                    onChange={(e) => setDailyLimit(e.target.value)}
                  />
                  <p className="text-xs text-muted-foreground">
                    Оставьте пустым без ограничений
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="cardNumber">Номер карты</Label>
                  <Input
                    id="cardNumber"
                    type="text"
                    placeholder="XXXX XXXX XXXX XXXX"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value.replace(/\s/g, '').slice(0, 16))}
                  />
                </div>
              </div>
            )}

            {/* Submit Button */}
            <Button 
              onClick={handleSubmit} 
              disabled={loading || !studentData}
              className="w-full"
              size="lg"
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Добавление...
                </>
              ) : (
                'Добавить ребёнка'
              )}
            </Button>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}