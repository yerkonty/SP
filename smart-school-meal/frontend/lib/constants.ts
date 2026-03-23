export const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'

export const API_ENDPOINTS = {
  // Auth
  auth: {
    sendOtp: '/api/auth/send-otp',
    verifyOtp: '/api/auth/verify-otp',
    login: '/api/auth/login',
    refresh: '/api/auth/refresh',
    logout: '/api/auth/logout',
  },
  
  // Users
  users: {
    me: '/api/users/me',
    update: '/api/users/me',
    changePassword: '/api/users/change-password',
  },
  
  // Children
  children: {
    list: '/api/children',
    create: '/api/children',
    get: (id: string) => `/api/children/${id}`,
    update: (id: string) => `/api/children/${id}`,
    delete: (id: string) => `/api/children/${id}`,
  },
  
  // Schools
  schools: {
    list: '/api/schools',
    create: '/api/schools',
    get: (id: string) => `/api/schools/${id}`,
    update: (id: string) => `/api/schools/${id}`,
    delete: (id: string) => `/api/schools/${id}`,
  },
  
  // Payments
  payments: {
    create: '/api/payments/create',
    get: (id: string) => `/api/payments/${id}`,
    callbackPayme: '/api/payments/callback/payme',
    callbackClick: '/api/payments/callback/click',
  },
  
  // Transactions
  transactions: {
    list: '/api/transactions',
    get: (id: string) => `/api/transactions/${id}`,
  },
  
  // Menu
  menu: {
    get: (schoolId: string) => `/api/menu/${schoolId}`,
    create: '/api/menu',
    update: (id: string) => `/api/menu/${id}`,
    delete: (id: string) => `/api/menu/${id}`,
  },
}

export const PAYMENT_METHODS = {
  PAYME: 'payme',
  CLICK: 'click',
} as const

export const TRANSACTION_TYPES = {
  TOP_UP: 'TOP_UP',
  PURCHASE: 'PURCHASE',
  REFUND: 'REFUND',
  CASHBACK: 'CASHBACK',
} as const

export const ROLES = {
  PARENT: 'PARENT',
  SCHOOL_ADMIN: 'SCHOOL_ADMIN',
  SCHOOL_TEACHER: 'SCHOOL_TEACHER',
  ADMIN: 'ADMIN',
} as const
