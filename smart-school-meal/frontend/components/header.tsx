'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Utensils, Menu, X, User, LogOut, CreditCard, History, Users, ShoppingCart, Settings } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface HeaderProps {
  userName?: string
  showNav?: boolean
}

export function Header({ userName, showNav = true }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const router = useRouter()

  const handleLogout = () => {
    localStorage.removeItem('accessToken')
    localStorage.removeItem('refreshToken')
    localStorage.removeItem('user')
    router.push('/login')
  }

  const navItems = [
    { href: '/parent', icon: Users, label: 'Дети' },
    { href: '/parent/top-up', icon: CreditCard, label: 'Пополнить' },
    { href: '/parent/history', icon: History, label: 'История' },
    { href: '/parent/pos', icon: ShoppingCart, label: 'Оплата' },
  ]

  return (
    <header className="border-b bg-white sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/parent" className="flex items-center gap-2">
            <div className="w-9 h-9 bg-primary rounded-lg flex items-center justify-center">
              <Utensils className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-lg hidden sm:block">Smart School Meal</span>
          </Link>

          {/* Desktop Navigation */}
          {showNav && (
            <nav className="hidden md:flex items-center gap-6">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          )}

          {/* User Menu (Desktop) */}
          <div className="flex items-center gap-3">
            {userName && (
              <>
                <div className="hidden sm:flex items-center gap-2">
                  <User className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm font-medium">{userName}</span>
                </div>
                <Button variant="ghost" size="icon" onClick={handleLogout} className="hidden sm:flex">
                  <LogOut className="h-5 w-5" />
                </Button>
              </>
            )}

            {/* Mobile Menu Button */}
            {showNav && (
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </Button>
            )}
          </div>
        </div>

        {/* Mobile Navigation */}
        {showNav && mobileMenuOpen && (
          <div className="md:hidden border-t py-4 space-y-2">
            {userName && (
              <div className="flex items-center gap-2 px-4 py-2 border-b mb-2">
                <User className="h-4 w-4 text-muted-foreground" />
                <span className="font-medium">{userName}</span>
              </div>
            )}
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center gap-3 px-4 py-3 text-sm font-medium hover:bg-muted rounded-lg transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                <item.icon className="h-5 w-5" />
                {item.label}
              </Link>
            ))}
            <button
              onClick={handleLogout}
              className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-destructive hover:bg-destructive/10 rounded-lg transition-colors w-full"
            >
              <LogOut className="h-5 w-5" />
              Выйти
            </button>
          </div>
        )}
      </div>
    </header>
  )
}
