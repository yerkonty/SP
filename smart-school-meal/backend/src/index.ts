import app from './app'
import { env } from './config/env'
import { prisma } from './database/prisma'

async function main() {
  try {
    // Skip DB connection for now (no database yet)
    console.log('✅ Config loaded')
    
    // Start server
    app.listen(env.PORT, () => {
      console.log(`🚀 Server running on port ${env.PORT}`)
      console.log(`📚 API docs: http://localhost:${env.PORT}/api`)
    })
  } catch (error) {
    console.error('❌ Failed to start server:', error)
    process.exit(1)
  }
}

process.on('SIGINT', () => {
  console.log('\n🛑 Shutting down...')
  process.exit(0)
})

process.on('SIGTERM', () => {
  console.log('\n🛑 Shutting down...')
  process.exit(0)
})

main()
