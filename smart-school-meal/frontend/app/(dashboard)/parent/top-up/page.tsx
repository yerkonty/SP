'use client'

import { useEffect, useState, Suspense } from 'react'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { ArrowLeft, Loader2, CreditCard, Smartphone, AlertCircle, CheckCircle } from 'lucide-react'
import { Header } from '@/components/header'

interface Child {
  id: string
  name: string
  studentId: string
  className: string
  schoolName: string
}

function TopUpContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const childId = searchParams.get('child')

  const [user, setUser] = useState<{ name: string } | null>(null)
  const [children, setChildren] = useState<Child[]>([])
  const [loading, setLoading] = useState(true)
  const [amount, setAmount] = useState('')
  const [selectedChild, setSelectedChild] = useState('')
  const [processing, setProcessing] = useState(false)
  const [paymentMethod, setPaymentMethod] = useState<'payme' | 'click'>('payme')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  useEffect(() => {
    const userData = localStorage.getItem('user')
    if (userData) {
      setUser(JSON.parse(userData))
    }
    
    fetch('http://localhost:3001/api/children')
      .then(res => res.json())
      .then(data => {
        if (data.success && data.data) {
          setChildren(data.data)
          if (childId) {
            const found = data.data.find((c: Child) => c.id === childId)
            if (found) setSelectedChild(childId)
          }
        }
      })
      .catch(() => {
        setError('Не удалось загрузить детей')
      })
      .finally(() => setLoading(false))
  }, [childId])

  const handleTopUp = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedChild || !amount) return

    setProcessing(true)
    setError('')
    setSuccess(false)

    try {
      const response = await fetch('http://localhost:3001/api/payments/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          childId: selectedChild,
          amount: parseInt(amount),
          method: paymentMethod,
        }),
      })

      const data = await response.json()

      if (data.success) {
        setSuccess(true)
        setTimeout(() => router.push('/parent'), 2000)
      } else {
        setError(data.error?.message || 'Ошибка платежа')
      }
    } catch (err) {
      setError('Сервер недоступен')
    } finally {
      setProcessing(false)
    }
  }

  const quickAmounts = ['50000', '100000', '200000']

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Header userName={user?.name} />
      
      <main className="container mx-auto px-4 py-8 max-w-md">
        <div className="flex items-center gap-4 mb-6">
          <Button variant="ghost" size="icon" asChild>
            <Link href="/parent">
              <ArrowLeft className="h-5 w-5" />
            </Link>
          </Button>
          <h1 className="text-xl font-semibold">Пополнить баланс</h1>
        </div>

        {/* Messages */}
        {error && (
          <div className="bg-destructive/10 text-destructive text-sm p-4 rounded-lg mb-4 flex items-center gap-2">
            <AlertCircle className="h-4 w-4 flex-shrink-0" />
            {error}
          </div>
        )}
        {success && (
          <div className="bg-green-100 text-green-700 text-sm p-4 rounded-lg mb-4 flex items-center gap-2">
            <CheckCircle className="h-4 w-4 flex-shrink-0" />
            Платёж создан! Перенаправляем...
          </div>
        )}

        <form onSubmit={handleTopUp} className="space-y-6">
          {/* Child Selection */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Выберите ребёнка</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {children.length === 0 ? (
                <p className="text-muted-foreground text-center py-4">
                  Нет добавленных детей. Добавьте ребёнка в профиле.
                </p>
              ) : (
                children.map((child) => (
                  <label
                    key={child.id}
                    className={`flex items-center gap-3 p-3 border rounded-lg cursor-pointer hover:bg-muted/50 ${selectedChild === child.id ? 'border-primary bg-primary/5' : ''}`}
                  >
                    <input
                      type="radio"
                      name="child"
                      value={child.id}
                      checked={selectedChild === child.id}
                      onChange={(e) => setSelectedChild(e.target.value)}
                      className="h-4 w-4"
                    />
                    <div>
                      <p className="font-medium">{child.name}</p>
                      <p className="text-sm text-muted-foreground">{child.schoolName} • {child.className}</p>
                    </div>
                  </label>
                ))
              )}
            </CardContent>
          </Card>

          {/* Amount */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Сумма пополнения</CardTitle>
              <CardDescription>Минимум 10,000 UZS</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Input
                type="number"
                placeholder="Введите сумму"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                min="10000"
                className="text-xl text-center"
                required
              />
              <div className="flex gap-2">
                {quickAmounts.map((q) => (
                  <Button
                    key={q}
                    type="button"
                    variant="outline"
                    className="flex-1"
                    onClick={() => setAmount(q)}
                  >
                    {parseInt(q).toLocaleString()}
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Payment Method */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Способ оплаты</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <label className="flex items-center gap-3 p-4 border rounded-lg cursor-pointer hover:bg-muted/50">
                <input
                  type="radio"
                  name="method"
                  value="payme"
                  checked={paymentMethod === 'payme'}
                  onChange={() => setPaymentMethod('payme')}
                  className="h-4 w-4"
                />
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold text-sm">P</span>
                  </div>
                  <div>
                    <p className="font-medium">Payme</p>
                    <p className="text-sm text-muted-foreground">Без комиссии</p>
                  </div>
                </div>
              </label>
              <label className="flex items-center gap-3 p-4 border rounded-lg cursor-pointer hover:bg-muted/50">
                <input
                  type="radio"
                  name="method"
                  value="click"
                  checked={paymentMethod === 'click'}
                  onChange={() => setPaymentMethod('click')}
                  className="h-4 w-4"
                />
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold text-sm">C</span>
                  </div>
                  <div>
                    <p className="font-medium">Click</p>
                    <p className="text-sm text-muted-foreground">Без комиссии</p>
                  </div>
                </div>
              </label>
            </CardContent>
          </Card>

          {/* Submit */}
          <Button
            type="submit"
            size="lg"
            className="w-full"
            disabled={processing || !selectedChild || !amount || children.length === 0}
          >
            {processing && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Пополнить через {paymentMethod === 'payme' ? 'Payme' : 'Click'}
          </Button>
        </form>
      </main>
    </div>
  )
}

export default function TopUpPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>}>
      <TopUpContent />
    </Suspense>
  )
}
