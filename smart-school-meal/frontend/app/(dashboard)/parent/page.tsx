'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Utensils, Plus, CreditCard, History, Settings, LogOut, User, Loader2 } from 'lucide-react'

interface Child {
  id: string
  name: string
  studentId: string
  className: string
  balance: string
  school: { name: string }
}

export default function ParentDashboard() {
  const router = useRouter()
  const [user, setUser] = useState<{ name: string; phone: string } | null>(null)
  const [children, setChildren] = useState<Child[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const userData = localStorage.getItem('user')
    if (!userData) {
      router.push('/login')
      return
    }
    setUser(JSON.parse(userData))

    // Demo children data
    setChildren([
      {
        id: '1',
        name: 'Амина Каримова',
        studentId: '150234',
        className: '3-Б',
        balance: '45000',
        school: { name: 'Школа №15' },
      },
      {
        id: '2',
        name: 'Бехзод Каримов',
        studentId: '150892',
        className: '7-А',
        balance: '80000',
        school: { name: 'Школа №15' },
      },
    ])
    setLoading(false)
  }, [router])

  const handleLogout = () => {
    localStorage.removeItem('accessToken')
    localStorage.removeItem('refreshToken')
    localStorage.removeItem('user')
    router.push('/login')
  }

  const formatBalance = (balance: string) => {
    return new Intl.NumberFormat('uz-UZ').format(parseInt(balance)) + ' UZS'
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-white sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <Utensils className="w-6 h-6 text-white" />
            </div>
            <span className="font-bold text-xl">Smart School Meal</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <User className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm font-medium">{user?.name}</span>
            </div>
            <Button variant="ghost" size="icon" onClick={handleLogout}>
              <LogOut className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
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
                {formatBalance(children.reduce((acc, c) => acc + parseInt(c.balance), 0).toString())}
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
              <div className="text-3xl font-bold text-green-600">2</div>
              <p className="text-sm text-muted-foreground">Транзакций сегодня</p>
            </CardContent>
          </Card>
        </div>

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
            <Card>
              <CardContent className="py-12 text-center">
                <p className="text-muted-foreground mb-4">У вас пока нет добавленных детей</p>
                <Button asChild>
                  <Link href="/parent/children/add">
                    <Plus className="h-4 w-4 mr-2" />
                    Добавить ребёнка
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {children.map((child) => (
                <Card key={child.id}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle>{child.name}</CardTitle>
                        <CardDescription>
                          {child.school.name} • {child.className}
                        </CardDescription>
                      </div>
                      <Badge variant={parseInt(child.balance) < 10000 ? 'destructive' : 'secondary'}>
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
                        parseInt(child.balance) < 10000 
                          ? 'bg-destructive/10 text-destructive' 
                          : 'bg-green-100 text-green-600'
                      }`}>
                        {parseInt(child.balance) < 10000 ? 'Пополните' : 'Активен'}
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
                    <p className="text-sm text-muted-foreground">Амина Каримова • 14:32</p>
                  </div>
                </div>
                <p className="font-medium text-destructive">-8,500 UZS</p>
              </div>
              <div className="flex items-center justify-between py-3 border-b">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <Utensils className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium">Обед</p>
                    <p className="text-sm text-muted-foreground">Бехзод Каримов • 13:15</p>
                  </div>
                </div>
                <p className="font-medium text-destructive">-12,000 UZS</p>
              </div>
              <div className="flex items-center justify-between py-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                    <Plus className="h-5 w-5 text-green-600" />
                  </div>
                  <div>
                    <p className="font-medium">Пополнение</p>
                    <p className="text-sm text-muted-foreground">Амина Каримова • 08:00</p>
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
