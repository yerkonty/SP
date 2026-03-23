'use client'

import { redirect } from 'next/navigation'
import { useEffect } from 'react'

export default function ParentLayout({
  children,
}: {
  children: React.ReactNode
}) {
  useEffect(() => {
    const token = localStorage.getItem('accessToken')
    if (!token) {
      redirect('/login')
    }
  }, [])

  return <>{children}</>
}
