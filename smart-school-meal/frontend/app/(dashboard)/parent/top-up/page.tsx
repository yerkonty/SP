'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { ArrowLeft, Loader2, CreditCard, Smartphone } from 'lucide-react'

export default function TopUpPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const childId = searchParams.get('child')

  const [amount, setAmount] = useState('')
  const [selectedChild, setSelectedChild] = useState('')
  const [loading, setLoading] = useState(false)
  const [paymentMethod, setPaymentMethod] = useState<'payme' | 'click'>('payme')

  useEffect(() => {
    if (childId) {
      setSelectedChild(childId)
    }
  }, [childId])

  const handleTopUp = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedChild || !amount) return

    setLoading(true)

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
        // In production: redirect to payment gateway
        alert(`Demo: Payment URL would be: ${data.data.paymentUrl}`)
        router.push('/parent')
      }
    } catch (error) {
      console.error('Payment error:', error)
    } finally {
      setLoading(false)
    }
  }

  const quickAmounts = ['50000', '100000', '200000']

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-white sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" asChild>
              <Link href="/parent">
                <ArrowLeft className="h-5 w-5" />
              </Link>
            </Button>
            <h1 className="text-xl font-semibold">Пополнить баланс</h1>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-md">
        <form onSubmit={handleTopUp} className="space-y-6">
          {/* Child Selection */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Выберите ребёнка</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <label className="flex items-center gap-3 p-3 border rounded-lg cursor-pointer hover:bg-muted/50">
                <input
                  type="radio"
                  name="child"
                  value="1"
                  checked={selectedChild === '1'}
                  onChange={(e) => setSelectedChild(e.target.value)}
                  className="h-4 w-4"
                />
                <div>
                  <p className="font-medium">Амина Каримова</p>
                  <p className="text-sm text-muted-foreground">Школа №15 • 3-Б</p>
                </div>
              </label>
              <label className="flex items-center gap-3 p-3 border rounded-lg cursor-pointer hover:bg-muted/50">
                <input
                  type="radio"
                  name="child"
                  value="2"
                  checked={selectedChild === '2'}
                  onChange={(e) => setSelectedChild(e.target.value)}
                  className="h-4 w-4"
                />
                <div>
                  <p className="font-medium">Бехзод Каримов</p>
                  <p className="text-sm text-muted-foreground">Школа №15 • 7-А</p>
                </div>
              </label>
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
            disabled={loading || !selectedChild || !amount}
          >
            {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Пополнить через {paymentMethod === 'payme' ? 'Payme' : 'Click'}
          </Button>
        </form>
      </main>
    </div>
  )
}
