import Link from 'next/link'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ArrowRight, CreditCard, Smartphone, Shield, Users, BarChart3, Utensils } from 'lucide-react'

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="border-b">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <Utensils className="w-6 h-6 text-white" />
            </div>
            <span className="font-bold text-xl">Smart School Meal</span>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <Link href="#features" className="text-sm font-medium hover:text-primary">
              Возможности
            </Link>
            <Link href="#how-it-works" className="text-sm font-medium hover:text-primary">
              Как работает
            </Link>
            <Link href="/pricing" className="text-sm font-medium hover:text-primary">
              Цены
            </Link>
            <Link href="/contact" className="text-sm font-medium hover:text-primary">
              Контакты
            </Link>
          </nav>
          <div className="flex items-center gap-4">
            <Link href="/login">
              <Button variant="ghost">Войти</Button>
            </Link>
            <Link href="/register">
              <Button>Начать бесплатно</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
            Оплата школьного питания
            <br />
            <span className="text-primary">стала проще</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
            Контролируйте расходы ребёнка на питание в школе.
            Пополняйте баланс онлайн за 10 секунд.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/register">
              <Button size="lg" className="w-full sm:w-auto gap-2">
                Начать бесплатно <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
            <Link href="#how-it-works">
              <Button size="lg" variant="outline" className="w-full sm:w-auto">
                Узнать больше
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Как это работает</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card>
              <CardContent className="pt-6 text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-primary">1</span>
                </div>
                <h3 className="text-xl font-semibold mb-2">Регистрация</h3>
                <p className="text-muted-foreground">
                  Родитель создаёт аккаунт и добавляет ребёнка по ID ученика
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6 text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-primary">2</span>
                </div>
                <h3 className="text-xl font-semibold mb-2">Пополнение</h3>
                <p className="text-muted-foreground">
                  Пополните баланс через Payme или Click в приложении
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6 text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-primary">3</span>
                </div>
                <h3 className="text-xl font-semibold mb-2">Оплата</h3>
                <p className="text-muted-foreground">
                  Ребёнок оплачивает питание картой или смартфоном в столовой
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Возможности</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card>
              <CardContent className="pt-6">
                <CreditCard className="w-10 h-10 text-primary mb-4" />
                <h3 className="text-lg font-semibold mb-2">Безналичная оплата</h3>
                <p className="text-muted-foreground">
                  Оплата картой, смартфоном или QR-кодом. Больше никаких наличных.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <Smartphone className="w-10 h-10 text-primary mb-4" />
                <h3 className="text-lg font-semibold mb-2">Мобильное приложение</h3>
                <p className="text-muted-foreground">
                  Управляйте балансом, просматривайте историю и настраивайте лимиты.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <Shield className="w-10 h-10 text-primary mb-4" />
                <h3 className="text-lg font-semibold mb-2">Безопасность</h3>
                <p className="text-muted-foreground">
                  Все транзакции защищены. Вы всегда видите, что покупает ребёнок.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <Users className="w-10 h-10 text-primary mb-4" />
                <h3 className="text-lg font-semibold mb-2">Несколько детей</h3>
                <p className="text-muted-foreground">
                  Управляйте балансом всех детей в одной семье из одного приложения.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <BarChart3 className="w-10 h-10 text-primary mb-4" />
                <h3 className="text-lg font-semibold mb-2">Отчёты</h3>
                <p className="text-muted-foreground">
                  Подробная история покупок и расходов за любой период.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <Utensils className="w-10 h-10 text-primary mb-4" />
                <h3 className="text-lg font-semibold mb-2">Меню столовой</h3>
                <p className="text-muted-foreground">
                  Просматривайте ежедневное меню школы и выбирайте блюда заранее.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Готовы начать?</h2>
          <p className="text-xl mb-8 opacity-90">
            Подключите вашу школу к Smart School Meal сегодня
          </p>
          <Link href="/register">
            <Button size="lg" variant="secondary" className="gap-2">
              Начать бесплатно <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <Utensils className="w-5 h-5 text-white" />
                </div>
                <span className="font-bold">Smart School Meal</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Система безналичной оплаты школьного питания в Узбекистане
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Продукт</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="/features">Возможности</Link></li>
                <li><Link href="/pricing">Цены</Link></li>
                <li><Link href="/faq">FAQ</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Компания</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="/about">О нас</Link></li>
                <li><Link href="/contact">Контакты</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Контакты</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>info@smartschool.uz</li>
                <li>+998 XX XXX XX XX</li>
              </ul>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t text-center text-sm text-muted-foreground">
            © 2026 Smart School Meal. Все права защищены.
          </div>
        </div>
      </footer>
    </div>
  )
}
