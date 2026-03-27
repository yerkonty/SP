'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { StatsSkeleton, ListSkeleton, CardSkeleton } from '@/components/ui/skeleton'
import { EmptyState } from '@/components/ui/empty-state'
import { Header } from '@/components/header'
import { Utensils, Plus, CreditCard, History, Settings, Loader2, ShoppingCart, AlertCircle, Users } from 'lucide-react'

interface Child {
  id: string
  name: string
  studentId: string
  className: string
  balance: number
  schoolName: string
}

export default function ParentDashboard() {
  const router = useRouter()
  const [user, setUser] = useState<{ name: string; phone: string } | null>(null)
  const [children, setChildren] = useState<Child[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const userData = localStorage.getItem('user')
    if (!userData) {
      router.push('/login')
      return
    }
    setUser(JSON.parse(userData))

    // Fetch children from API
    fetch('http://localhost:3001/api/children')
      .then(res => {
        if (!res.ok) throw new Error('Server error')
        return res.json()
      })
      .then(data => {
        if (data.success && data.data) {
          setChildren(data.data)
        }
      })
      .catch((err) => {
        setError('Не удалось загрузить данные')
        console.error(err)
      })
      .finally(() => setLoading(false))
  }, [router])

  const formatBalance = (balance: number) => {
    return new Intl.NumberFormat('uz-UZ').format(balance) + ' UZS'
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Header userName="Загрузка..." />
        <main className="container mx-auto px-4 py-8 space-y-8">
          <StatsSkeleton />
          <CardSkeleton />
          <CardSkeleton />
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Header userName={user?.name} />

      <main className="container mx-auto px-4 py-8">
        {/* Error Message */}
        {error && (
          <div className="bg-destructive/10 text-destructive text-sm p-4 rounded-lg mb-6 flex items-center gap-2">
            <AlertCircle className="h-4 w-4 flex-shrink-0" />
            {error}
          </div>
        )}
        {/* Welcome */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold mb-2">Добро пожаловать, {user?.name}!</h1>
          <p className="text-muted-foreground">Управляйте питанием ваших детей</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Card>
            <CardContent className="pt-6">
              <div className="text-3xl font-bold text-primary">
                {formatBalance(children.reduce((acc, c) => acc + c.balance, 0))}
              </div>
              <p className="text-sm text-muted-foreground">Общий баланс</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-3xl font-bold">{children.length}</div>
              <p className="text-sm text-muted-foreground">Детей добавлено</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-3xl font-bold text-green-600">
                {children.filter(c => c.balance > 10000).length}
              </div>
              <p className="text-sm text-muted-foreground">Активных карт</p>
            </CardContent>
          </Card>
        </div>

        {/* POS Button */}
        {children.length > 0 && (
          <div className="mb-8">
            <Link href="/parent/pos">
              <Card className="bg-gradient-to-r from-primary to-blue-600 text-primary-foreground cursor-pointer hover:shadow-lg transition-shadow">
                <CardContent className="py-6 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center">
                      <ShoppingCart className="w-8 h-8" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold">Оплата в столовой</h3>
                      <p className="opacity-80">Симулятор терминала для тестирования</p>
                    </div>
                  </div>
                  <div className="bg-white/20 px-4 py-2 rounded-lg">
                    Открыть →
                  </div>
                </CardContent>
              </Card>
            </Link>
          </div>
        )}

        {/* Children */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold">Мои дети</h2>
            <Button asChild>
              <Link href="/parent/children/add">
                <Plus className="h-4 w-4 mr-2" />
                Добавить ребёнка
              </Link>
            </Button>
          </div>

          {children.length === 0 ? (
            <EmptyState
              icon={Users}
              title="Нет детей"
              description="Добавьте вашего ребёнка, чтобы начать пользоваться системой"
              actionLabel="Добавить ребёнка"
              onAction={() => router.push('/parent/children/add')}
            />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {children.map((child) => (
                <Card key={child.id}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle>{child.name}</CardTitle>
                        <CardDescription>
                          {child.schoolName} • {child.className}
                        </CardDescription>
                      </div>
                      <Badge variant={child.balance < 10000 ? 'destructive' : 'secondary'}>
                        ID: {child.studentId}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <p className="text-sm text-muted-foreground">Баланс</p>
                        <p className="text-2xl font-bold">{formatBalance(child.balance)}</p>
                      </div>
                      <div className={`text-sm px-3 py-1 rounded-full ${
                        child.balance < 10000 
                          ? 'bg-destructive/10 text-destructive' 
                          : 'bg-green-100 text-green-600'
                      }`}>
                        {child.balance < 10000 ? 'Пополните' : 'Активен'}
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button className="flex-1" asChild>
                        <Link href={`/parent/top-up?child=${child.id}`}>
                          <CreditCard className="h-4 w-4 mr-2" />
                          Пополнить
                        </Link>
                      </Button>
                      <Button variant="outline" asChild>
                        <Link href={`/parent/history?child=${child.id}`}>
                          <History className="h-4 w-4" />
                        </Link>
                      </Button>
                      <Button variant="outline" asChild>
                        <Link href={`/parent/children/${child.id}`}>
                          <Settings className="h-4 w-4" />
                        </Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>

        {/* Recent Transactions (Demo) */}
        <Card>
          <CardHeader>
            <CardTitle>Последние покупки</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between py-3 border-b">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <Utensils className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium">Обед</p>
                    <p className="text-sm text-muted-foreground">14:32, Сегодня</p>
                  </div>
                </div>
                <p className="font-medium text-destructive">-8,500 UZS</p>
              </div>
              <div className="flex items-center justify-between py-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                    <Plus className="h-5 w-5 text-green-600" />
                  </div>
                  <div>
                    <p className="font-medium">Пополнение</p>
                    <p className="text-sm text-muted-foreground">08:00, Сегодня</p>
                  </div>
                </div>
                <p className="font-medium text-green-600">+50,000 UZS</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
