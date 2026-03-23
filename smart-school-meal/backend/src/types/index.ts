// Type definitions for the application

export interface User {
  id: string
  phone: string
  name: string
  role: 'PARENT' | 'SCHOOL_ADMIN' | 'SCHOOL_TEACHER' | 'ADMIN'
  isActive: boolean
  createdAt: Date
  updatedAt: Date
}

export interface Child {
  id: string
  studentId: string
  name: string
  className: string
  schoolId: string
  parentId: string
  balance: number
  dailyLimit?: number
  cardNumber?: string
  isActive: boolean
  createdAt: Date
  updatedAt: Date
}

export interface School {
  id: string
  name: string
  address: string
  region: string
  phone?: string
  isActive: boolean
  plan: string
  studentsLimit: number
  createdAt: Date
  updatedAt: Date
}

export interface Transaction {
  id: string
  childId: string
  type: 'TOP_UP' | 'PURCHASE' | 'REFUND' | 'CASHBACK'
  amount: number
  description?: string
  balanceBefore: number
  balanceAfter: number
  paymentMethod?: string
  externalId?: string
  status: 'PENDING' | 'COMPLETED' | 'FAILED' | 'CANCELLED'
  createdAt: Date
}

export interface MenuItem {
  id: string
  schoolId: string
  name: string
  nameUz: string
  price: number
  category: string
  isActive: boolean
  imageUrl?: string
  sortOrder: number
}

export interface ApiResponse<T = unknown> {
  success: boolean
  data?: T
  error?: {
    message: string
    code?: string
    status?: number
  }
}

export interface PaginationParams {
  page: number
  limit: number
}

export interface PaginatedResponse<T> {
  items: T[]
  pagination: {
    page: number
    limit: number
    total: number
    pages: number
  }
}
