// In-memory transaction storage for demo
const transactionsStore: Transaction[] = [
  {
    id: 't1',
    childId: 'child_1',
    type: 'PURCHASE',
    amount: 8500,
    description: 'Обед',
    balanceBefore: 53500,
    balanceAfter: 45000,
    createdAt: Date.now() - 2 * 60 * 60 * 1000,
  },
  {
    id: 't2',
    childId: 'child_1',
    type: 'TOP_UP',
    amount: 50000,
    description: 'Пополнение через Payme',
    balanceBefore: 3500,
    balanceAfter: 53500,
    createdAt: Date.now() - 8 * 60 * 60 * 1000,
  },
  {
    id: 't3',
    childId: 'child_2',
    type: 'PURCHASE',
    amount: 12000,
    description: 'Обед + компот',
    balanceBefore: 92000,
    balanceAfter: 80000,
    createdAt: Date.now() - 3 * 60 * 60 * 1000,
  },
  {
    id: 't4',
    childId: 'child_1',
    type: 'PURCHASE',
    amount: 7500,
    description: 'Завтрак',
    balanceBefore: 42500,
    balanceAfter: 35000,
    createdAt: Date.now() - 24 * 60 * 60 * 1000,
  },
]

export interface Transaction {
  id: string
  childId: string
  type: 'TOP_UP' | 'PURCHASE' | 'REFUND' | 'CASHBACK'
  amount: number
  description: string
  balanceBefore: number
  balanceAfter: number
  createdAt: number
}

export async function getTransactions(childId?: string, limit = 20): Promise<Transaction[]> {
  let transactions = [...transactionsStore].sort((a, b) => b.createdAt - a.createdAt)
  
  if (childId) {
    transactions = transactions.filter(t => t.childId === childId)
  }
  
  return transactions.slice(0, limit)
}

export async function addTransaction(data: Omit<Transaction, 'id' | 'createdAt'>): Promise<Transaction> {
  const transaction: Transaction = {
    ...data,
    id: `t_${Date.now()}`,
    createdAt: Date.now(),
  }
  transactionsStore.unshift(transaction)
  return transaction
}

export function getTodayTransactions(): Transaction[] {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const todayStart = today.getTime()
  
  return transactionsStore.filter(t => t.createdAt >= todayStart)
}

export function getTodayStats(childIds: string[]) {
  const todayTransactions = transactionsStore.filter(t => 
    childIds.includes(t.childId) && t.createdAt >= Date.now() - 24 * 60 * 60 * 1000
  )
  
  const purchases = todayTransactions.filter(t => t.type === 'PURCHASE')
  const topUps = todayTransactions.filter(t => t.type === 'TOP_UP')
  
  return {
    purchaseCount: purchases.length,
    purchaseAmount: purchases.reduce((acc, t) => acc + t.amount, 0),
    topUpCount: topUps.length,
    topUpAmount: topUps.reduce((acc, t) => acc + t.amount, 0),
  }
}
