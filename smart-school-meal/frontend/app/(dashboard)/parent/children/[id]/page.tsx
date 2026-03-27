'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { ArrowLeft, Loader2, Save, Trash2, CreditCard, AlertCircle } from 'lucide-react'
import { Header } from '@/components/header'

interface Child {
  id: string
  name: string
  studentId: string
  className: string
  balance: number
  schoolName: string
  dailyLimit: number | null
  cardNumber: string | null
}

export default function ChildSettingsPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const childId = searchParams.get('id')
  
  const [user, setUser] = useState<{ name: string } | null>(null)
  const [child, setChild] = useState<Child | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  
  const [dailyLimit, setDailyLimit] = useState('')
  const [cardNumber, setCardNumber] = useState('')

  useEffect(() => {
    const userData = localStorage.getItem('user')
    if (userData) {
      setUser(JSON.parse(userData))
    }
    
    fetch('http://localhost:3001/api/children')
      .then(res => res.json())
      .then(data => {
        if (data.success && data.data) {
          const found = data.data.find((c: Child) => c.id === childId)
          if (found) {
            setChild(found)
            setDailyLimit(found.dailyLimit?.toString() || '')
            setCardNumber(found.cardNumber || '')
          }
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [childId])

  const handleSave = async () => {
    if (!child) return
    
    setSaving(true)
    setError('')
    setSuccess('')

    try {
      const response = await fetch(`http://localhost:3001/api/children/${child.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          dailyLimit: dailyLimit ? parseInt(dailyLimit) : null,
        }),
      })

      const data = await response.json()

      if (data.success) {
        setSuccess('Настройки сохранены')
        setTimeout(() => router.push('/parent'), 1500)
      } else {
        setError(data.error?.message || 'Ошибка сохранения')
      }
    } catch {
      setError('Сервер недоступен')
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async () => {
    if (!child || !confirm('Вы уверены, что хотите удалить этого ребёнка?')) return
    
    setSaving(true)

    try {
      const response = await fetch(`http://localhost:3001/api/children/${child.id}`, {
        method: 'DELETE',
      })

      const data = await response.json()

      if (data.success) {
        router.push('/parent')
      } else {
        setError(data.error?.message || 'Ошибка удаления')
      }
    } catch {
      setError('Сервер недоступен')
    } finally {
      setSaving(false)
    }
  }

  const formatBalance = (balance: number) => {
    return new Intl.NumberFormat('uz-UZ').format(balance) + ' UZS'
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Header userName={user?.name} />
        <main className="flex items-center justify-center py-20">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </main>
      </div>
    )
  }

  if (!child) {
    return (
      <div className="min-h-screen bg-background">
        <Header userName={user?.name} />
        <main className="flex items-center justify-center py-20">
          <Card className="w-full max-w-md">
            <CardContent className="py-8 text-center">
              <AlertCircle className="h-12 w-12 text-destructive mx-auto mb-4" />
              <p className="text-destructive">Ребёнок не найден</p>
              <Button asChild className="mt-4">
                <Link href="/parent">Вернуться</Link>
              </Button>
            </CardContent>
          </Card>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Header userName={user?.name} />
      
      <main className="container mx-auto px-4 py-8 max-w-xl">
        <div className="flex items-center gap-4 mb-6">
          <Button variant="ghost" size="icon" asChild>
            <Link href="/parent">
              <ArrowLeft className="h-5 w-5" />
            </Link>
          </Button>
          <h1 className="text-xl font-semibold">Настройки</h1>
        </div>

        {/* Child Info */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>{child.name}</CardTitle>
            <CardDescription>
              {child.schoolName} • Класс {child.className} • ID: {child.studentId}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
              <div className="flex items-center gap-3">
                <CreditCard className="h-5 w-5 text-primary" />
                <div>
                  <p className="text-sm text-muted-foreground">Баланс</p>
                  <p className="text-xl font-bold">{formatBalance(child.balance)}</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Messages */}
        {error && (
          <div className="bg-destructive/10 text-destructive text-sm p-3 rounded-md mb-4 flex items-center gap-2">
            <AlertCircle className="h-4 w-4" />
            {error}
          </div>
        )}
        {success && (
          <div className="bg-green-100 text-green-700 text-sm p-3 rounded-md mb-4 flex items-center gap-2">
            {success}
          </div>
        )}

        {/* Settings */}
        <Card>
          <CardHeader>
            <CardTitle>Настройки</CardTitle>
            <CardDescription>Управление лимитами и картой</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Daily Limit */}
            <div className="space-y-2">
              <Label htmlFor="dailyLimit">Дневной лимит расходов</Label>
              <Input
                id="dailyLimit"
                type="number"
                placeholder="Например: 50000"
                value={dailyLimit}
                onChange={(e) => setDailyLimit(e.target.value)}
              />
              <p className="text-xs text-muted-foreground">
                Максимальная сумма, которую ребёнок может потратить за один день. Оставьте пустым, чтобы убрать ограничение.
              </p>
            </div>

            {/* Card Number */}
            <div className="space-y-2">
              <Label htmlFor="cardNumber">Номер карты</Label>
              <Input
                id="cardNumber"
                type="text"
                placeholder="XXXX XXXX XXXX XXXX"
                value={cardNumber}
                onChange={(e) => setCardNumber(e.target.value.replace(/\s/g, '').slice(0, 16))}
              />
              <p className="text-xs text-muted-foreground">
                Карта для бесконтактной оплаты в школьной столовой
              </p>
            </div>

            {/* Actions */}
            <div className="flex gap-2 pt-4">
              <Button onClick={handleSave} disabled={saving} className="flex-1">
                {saving ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Сохранение...
                  </>
                ) : (
                  <>
                    <Save className="mr-2 h-4 w-4" />
                    Сохранить
                  </>
                )}
              </Button>
              <Button variant="destructive" onClick={handleDelete} disabled={saving}>
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
