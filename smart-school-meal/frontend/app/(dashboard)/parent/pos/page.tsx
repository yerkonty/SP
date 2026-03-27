'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Header } from '@/components/header'
import { Utensils, Coffee, Apple, Check, Loader2, QrCode, CreditCard, Smartphone, AlertCircle } from 'lucide-react'

interface MenuItem {
  id: string
  name: string
  price: number
  category: string
}

interface Child {
  id: string
  name: string
  balance: number
  studentId: string
}

export default function POSSimulator() {
  const [user, setUser] = useState<{ name: string } | null>(null)
  const [children, setChildren] = useState<Child[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedChild, setSelectedChild] = useState<Child | null>(null)
  const [menuItems, setMenuItems] = useState<MenuItem[]>([])
  const [selectedItems, setSelectedItems] = useState<MenuItem[]>([])
  const [processing, setProcessing] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'qr'>('card')

  useEffect(() => {
    const userData = localStorage.getItem('user')
    if (userData) {
      setUser(JSON.parse(userData))
    }
    
    // Fetch children
    fetch('http://localhost:3001/api/children')
      .then(res => res.json())
      .then(data => {
        if (data.success) setChildren(data.data || [])
      })
      .catch(() => {
        setError('Не удалось загрузить данные')
      })
      .finally(() => setLoading(false))

    // Demo menu
    setMenuItems([
      { id: '1', name: 'Завтрак', price: 5000, category: 'breakfast' },
      { id: '2', name: 'Обед', price: 8500, category: 'lunch' },
      { id: '3', name: 'Полдник', price: 3000, category: 'snack' },
      { id: '4', name: 'Ужин', price: 7000, category: 'dinner' },
      { id: '5', name: 'Компот', price: 1500, category: 'drink' },
      { id: '6', name: 'Салат', price: 4000, category: 'salad' },
    ])
  }, [])

  const total = selectedItems.reduce((acc, item) => acc + item.price, 0)

  const handleSelectItem = (item: MenuItem) => {
    setError('')
    if (!selectedChild) return
    if (selectedChild.balance < total + item.price) {
      setError('Недостаточно средств!')
      return
    }
    setSelectedItems([...selectedItems, item])
  }

  const handleRemoveItem = (index: number) => {
    setSelectedItems(selectedItems.filter((_, i) => i !== index))
  }

  const handlePay = async () => {
    if (!selectedChild || selectedItems.length === 0) return

    setProcessing(true)

    // Simulate payment
    await new Promise(resolve => setTimeout(resolve, 1500))

    // Create transaction
    try {
      await fetch('http://localhost:3001/api/transactions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          childId: selectedChild.id,
          type: 'PURCHASE',
          amount: total,
          description: selectedItems.map(i => i.name).join(', '),
          balanceBefore: selectedChild.balance,
          balanceAfter: selectedChild.balance - total,
        }),
      })
    } catch {}

    setProcessing(false)
    setSuccess(true)
    setSelectedItems([])

    setTimeout(() => {
      setSuccess(false)
      setSelectedChild(null)
    }, 3000)
  }

  const formatBalance = (balance: number) => {
    return new Intl.NumberFormat('uz-UZ').format(balance) + ' UZS'
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 to-background">
      <Header userName={user?.name} />
      <div className="max-w-2xl mx-auto p-4">
        {/* POS Header */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm mb-2">
            <Utensils className="h-5 w-5 text-primary" />
            <span className="font-semibold">Школьная столовая</span>
          </div>
          <h1 className="text-2xl font-bold">Терминал оплаты</h1>
        </div>

        {/* Loading */}
        {loading && (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        )}

        {/* Error Message */}
        {error && !loading && (
          <div className="bg-destructive/10 text-destructive text-sm p-4 rounded-lg mb-6 flex items-center gap-2">
            <AlertCircle className="h-4 w-4 flex-shrink-0" />
            {error}
          </div>
        )}

        {/* Success Message */}
        {success && (
          <Card className="mb-6 border-green-500 bg-green-50">
            <CardContent className="py-8 text-center">
              <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Check className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-xl font-bold text-green-700">Оплата успешна!</h2>
              <p className="text-green-600">Спасибо за покупку!</p>
            </CardContent>
          </Card>
        )}

        {/* Select Child */}
        {!selectedChild && (
          <Card>
            <CardHeader>
              <CardTitle>Выберите ученика</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {children.length === 0 ? (
                <p className="text-muted-foreground text-center py-4">
                  Нет добавленных детей. Добавьте ребёнка в приложении родителя.
                </p>
              ) : (
                children.map((child) => (
                  <Button
                    key={child.id}
                    variant="outline"
                    className="w-full justify-between"
                    onClick={() => setSelectedChild(child)}
                  >
                    <span>{child.name}</span>
                    <span className="text-green-600">{formatBalance(child.balance)}</span>
                  </Button>
                ))
              )}
            </CardContent>
          </Card>
        )}

        {/* Selected Child - Show Menu */}
        {selectedChild && !success && (
          <>
            {/* Child Info Bar */}
            <Card className="mb-4 bg-primary text-primary-foreground">
              <CardContent className="py-3 flex items-center justify-between">
                <div>
                  <p className="font-medium">{selectedChild.name}</p>
                  <p className="text-sm opacity-80">ID: {selectedChild.studentId}</p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold">{formatBalance(selectedChild.balance)}</p>
                  <p className="text-xs opacity-80">Баланс</p>
                </div>
              </CardContent>
            </Card>

            {/* Menu */}
            <Card className="mb-4">
              <CardHeader>
                <CardTitle>Меню</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-2">
                  {menuItems.map((item) => (
                    <Button
                      key={item.id}
                      variant="outline"
                      className="h-auto py-3 flex flex-col items-center"
                      onClick={() => handleSelectItem(item)}
                    >
                      <span className="font-medium">{item.name}</span>
                      <span className="text-sm text-muted-foreground">
                        {formatBalance(item.price)}
                      </span>
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Selected Items */}
            {selectedItems.length > 0 && (
              <Card className="mb-4">
                <CardHeader>
                  <CardTitle>Выбранные блюда</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 mb-4">
                    {selectedItems.map((item, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <span>{item.name}</span>
                        <div className="flex items-center gap-2">
                          <span className="font-medium">{formatBalance(item.price)}</span>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleRemoveItem(index)}
                          >
                            ×
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="border-t pt-3 flex justify-between items-center">
                    <span className="font-bold">Итого:</span>
                    <span className="text-xl font-bold text-primary">{formatBalance(total)}</span>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Payment Method */}
            {selectedItems.length > 0 && (
              <Card className="mb-4">
                <CardHeader>
                  <CardTitle>Способ оплаты</CardTitle>
                </CardHeader>
                <CardContent className="flex gap-2">
                  <Button
                    variant={paymentMethod === 'card' ? 'default' : 'outline'}
                    className="flex-1"
                    onClick={() => setPaymentMethod('card')}
                  >
                    <CreditCard className="mr-2 h-4 w-4" />
                    Карта
                  </Button>
                  <Button
                    variant={paymentMethod === 'qr' ? 'default' : 'outline'}
                    className="flex-1"
                    onClick={() => setPaymentMethod('qr')}
                  >
                    <QrCode className="mr-2 h-4 w-4" />
                    QR-код
                  </Button>
                </CardContent>
              </Card>
            )}

            {/* Pay Button */}
            {selectedItems.length > 0 && (
              <Button
                onClick={handlePay}
                disabled={processing || total > selectedChild.balance}
                className="w-full"
                size="lg"
              >
                {processing ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Обработка...
                  </>
                ) : (
                  <>
                    Оплатить {formatBalance(total)}
                  </>
                )}
              </Button>
            )}

            {/* Change Child */}
            <Button
              variant="ghost"
              className="w-full mt-4"
              onClick={() => setSelectedChild(null)}
            >
              Выбрать другого ученика
            </Button>
          </>
        )}
      </div>
    </div>
  )
}
