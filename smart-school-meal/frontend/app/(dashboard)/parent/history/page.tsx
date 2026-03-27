'use client'

import { useState, useEffect, Suspense } from 'react'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Skeleton, TransactionSkeleton, CardSkeleton } from '@/components/ui/skeleton'
import { EmptyState } from '@/components/ui/empty-state'
import { Loader2, AlertCircle, Search, ArrowLeft } from 'lucide-react'
import { Header } from '@/components/header'

interface Transaction {
  id: string
  childId: string
  type: 'TOP_UP' | 'PURCHASE' | 'REFUND' | 'CASHBACK'
  amount: number
  description: string
  balanceAfter: number
  createdAt: number
}

interface Child {
  id: string
  name: string
}

function HistoryContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const initialChildId = searchParams.get('child')
  
  const [user, setUser] = useState<{ name: string } | null>(null)
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [children, setChildren] = useState<Child[]>([])
  const [selectedChild, setSelectedChild] = useState<string>(initialChildId || 'all')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const userData = localStorage.getItem('user')
    if (userData) {
      setUser(JSON.parse(userData))
    }
    
    Promise.all([
      fetch('http://localhost:3001/api/children').then(r => r.json()),
      fetch('http://localhost:3001/api/transactions').then(r => r.json())
    ])
      .then(([childrenData, txData]) => {
        if (childrenData.success) setChildren(childrenData.data || [])
        if (txData.success) setTransactions(txData.data || [])
      })
      .catch(() => setError('Не удалось загрузить данные'))
      .finally(() => setLoading(false))
  }, [])

  useEffect(() => {
    setLoading(true)
    setError(null)
    
    const url = selectedChild === 'all' 
      ? 'http://localhost:3001/api/transactions'
      : `http://localhost:3001/api/transactions?childId=${selectedChild}`
    
    fetch(url)
      .then(res => res.json())
      .then(data => {
        if (data.success) setTransactions(data.data || [])
        else setError('Ошибка загрузки')
      })
      .catch(() => setError('Сервер недоступен'))
      .finally(() => setLoading(false))
  }, [selectedChild])

  const formatAmount = (amount: number, type: string) => {
    const prefix = type === 'TOP_UP' || type === 'CASHBACK' ? '+' : '-'
    return `${prefix}${new Intl.NumberFormat('uz-UZ').format(amount)} UZS`
  }

  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp)
    const now = new Date()
    const isToday = date.toDateString() === now.toDateString()
    
    if (isToday) {
      return `Сегодня, ${date.toLocaleTimeString('uz-UZ', { hour: '2-digit', minute: '2-digit' })}`
    }
    
    const yesterday = new Date(now)
    yesterday.setDate(yesterday.getDate() - 1)
    if (date.toDateString() === yesterday.toDateString()) {
      return `Вчера, ${date.toLocaleTimeString('uz-UZ', { hour: '2-digit', minute: '2-digit' })}`
    }
    
    return date.toLocaleDateString('uz-UZ', { 
      day: 'numeric', 
      month: 'short',
      hour: '2-digit', 
      minute: '2-digit' 
    })
  }

  const getChildName = (childId: string) => {
    const child = children.find(c => c.id === childId)
    return child?.name || 'Ребёнок'
  }

  const totalSpent = transactions
    .filter(t => t.type === 'PURCHASE')
    .reduce((acc, t) => acc + t.amount, 0)

  const totalReceived = transactions
    .filter(t => t.type === 'TOP_UP')
    .reduce((acc, t) => acc + t.amount, 0)

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Header userName={user?.name} />
        <main className="container mx-auto px-4 py-8 max-w-xl space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <CardSkeleton />
            <CardSkeleton />
          </div>
          <Skeleton className="h-12 w-full" />
          {[1, 2, 3].map(i => <TransactionSkeleton key={i} />)}
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Header userName={user?.name} />
      
      <main className="container mx-auto px-4 py-8 max-w-xl space-y-6">
        {error && (
          <div className="bg-destructive/10 text-destructive p-4 rounded-lg mb-4 flex items-center gap-3">
            <AlertCircle className="h-5 w-5" />
            <div className="flex-1">
              <p className="font-medium">Ошибка</p>
              <p className="text-sm">{error}</p>
            </div>
            <Button variant="outline" size="sm" onClick={() => window.location.reload()}>
              Повторить
            </Button>
          </div>
        )}

        <div className="grid grid-cols-2 gap-4 mb-6">
          <Card>
            <CardContent className="pt-4">
              <p className="text-sm text-muted-foreground">Потрачено</p>
              <p className="text-xl font-bold text-destructive">
                -{new Intl.NumberFormat('uz-UZ').format(totalSpent)} UZS
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-4">
              <p className="text-sm text-muted-foreground">Пополнено</p>
              <p className="text-xl font-bold text-green-600">
                +{new Intl.NumberFormat('uz-UZ').format(totalReceived)} UZS
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="relative mb-4">
          <select
            value={selectedChild}
            onChange={(e) => setSelectedChild(e.target.value)}
            className="w-full p-3 border rounded-lg bg-background"
          >
            <option value="all">Все дети</option>
            {children.map((child) => (
              <option key={child.id} value={child.id}>{child.name}</option>
            ))}
          </select>
        </div>

        {transactions.length === 0 && !error && (
          <EmptyState
            icon={Search}
            title="Нет транзакций"
            description="Добавьте ребёнка и пополните баланс, чтобы увидеть историю"
            actionLabel="Добавить ребёнка"
            onAction={() => router.push('/parent/children/add')}
          />
        )}

        {transactions.length > 0 && (
          <div className="space-y-2">
            {transactions.map((tx) => (
              <Card key={tx.id} className="hover:shadow-md transition-all">
                <CardContent className="py-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        tx.type === 'PURCHASE' ? 'bg-primary/10' : 'bg-green-100'
                      }`}>
                        {tx.type === 'PURCHASE' ? '🍽️' : '💰'}
                      </div>
                      <div>
                        <p className="font-medium">{tx.description || (tx.type === 'PURCHASE' ? 'Покупка' : 'Пополнение')}</p>
                        <p className="text-sm text-muted-foreground">
                          {selectedChild === 'all' && getChildName(tx.childId)} • {formatDate(tx.createdAt)}
                        </p>
                      </div>
                    </div>
                    <p className={`font-bold ${tx.type === 'PURCHASE' ? 'text-destructive' : 'text-green-600'}`}>
                      {formatAmount(tx.amount, tx.type)}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}

export default function HistoryPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>}>
      <HistoryContent />
    </Suspense>
  )
}