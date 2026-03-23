import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import morgan from 'morgan'
import { env } from './config/env'
import { errorHandler } from './common/filters/http-exception.filter'
import { authRouter } from './modules/auth/auth.router'
import { usersRouter } from './modules/users/users.router'
import { childrenRouter } from './modules/students/children.router'
import { schoolsRouter } from './modules/schools/schools.router'
import { paymentsRouter } from './modules/payments/payments.router'
import { transactionsRouter } from './modules/transactions/transactions.router'
import { menuRouter } from './modules/schools/menu.router'

const app = express()

// Middleware
app.use(helmet())
app.use(cors({
  origin: env.CORS_ORIGIN,
  credentials: true,
}))
app.use(morgan('combined'))
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
})

// API Routes
app.use('/api/auth', authRouter)
app.use('/api/users', usersRouter)
app.use('/api/children', childrenRouter)
app.use('/api/schools', schoolsRouter)
app.use('/api/payments', paymentsRouter)
app.use('/api/transactions', transactionsRouter)
app.use('/api/menu', menuRouter)

// Error handling
app.use(errorHandler)

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: {
      message: 'Route not found',
      status: 404,
    },
  })
})

export default app
