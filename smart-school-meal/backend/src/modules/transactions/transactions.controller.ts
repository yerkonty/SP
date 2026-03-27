import { Request, Response } from 'express'
import { getTransactions, getTodayStats, addTransaction } from './transactions.service'

export async function getTransactionsHandler(req: Request, res: Response) {
  const childId = req.query.childId as string | undefined
  const limit = parseInt(req.query.limit as string) || 20
  
  const transactions = await getTransactions(childId, limit)
  
  res.json({
    success: true,
    data: transactions,
  })
}

export async function getTodayStatsHandler(req: Request, res: Response) {
  // Get all children IDs from query or use demo
  const childIds = (req.query.childIds as string)?.split(',') || ['child_1', 'child_2']
  
  const stats = getTodayStats(childIds)
  
  res.json({
    success: true,
    data: stats,
  })
}

export async function createTransactionHandler(req: Request, res: Response) {
  const { childId, type, amount, description, balanceBefore, balanceAfter } = req.body
  
  if (!childId || !type || !amount) {
    res.status(400).json({
      success: false,
      error: { message: 'Отсутствуют обязательные поля' }
    })
    return
  }
  
  try {
    const transaction = await addTransaction({
      childId,
      type,
      amount,
      description: description || '',
      balanceBefore: balanceBefore || 0,
      balanceAfter: balanceAfter || amount,
    })
    
    res.status(201).json({
      success: true,
      data: transaction,
    })
  } catch (error: any) {
    res.status(400).json({
      success: false,
      error: { message: error.message }
    })
  }
}
