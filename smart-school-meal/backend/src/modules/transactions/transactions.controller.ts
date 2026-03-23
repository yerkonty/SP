import { Request, Response } from 'express'
import { prisma } from '../../database/prisma'

class TransactionsController {
  async list(req: Request, res: Response) {
    const { childId, type, startDate, endDate, page = 1, limit = 20 } = req.query
    const userId = req.user?.id || 'demo-user-id'
    
    const where: any = {}
    
    if (childId) {
      where.childId = childId
    } else {
      // Get user's children
      const children = await prisma.child.findMany({
        where: { parentId: userId },
        select: { id: true },
      })
      where.childId = { in: children.map(c => c.id) }
    }
    
    if (type) {
      where.type = type
    }
    
    if (startDate || endDate) {
      where.createdAt = {}
      if (startDate) where.createdAt.gte = new Date(startDate as string)
      if (endDate) where.createdAt.lte = new Date(endDate as string)
    }
    
    const [transactions, total] = await Promise.all([
      prisma.transaction.findMany({
        where,
        include: {
          child: {
            select: { id: true, name: true },
          },
        },
        orderBy: { createdAt: 'desc' },
        skip: (Number(page) - 1) * Number(limit),
        take: Number(limit),
      }),
      prisma.transaction.count({ where }),
    ])
    
    res.json({
      success: true,
      data: {
        transactions,
        pagination: {
          page: Number(page),
          limit: Number(limit),
          total,
          pages: Math.ceil(total / Number(limit)),
        },
      },
    })
  }

  async get(req: Request, res: Response) {
    const { id } = req.params
    
    const transaction = await prisma.transaction.findUnique({
      where: { id },
      include: {
        child: {
          select: { id: true, name: true },
        },
      },
    })
    
    res.json({
      success: true,
      data: transaction,
    })
  }
}

export const transactionsController = new TransactionsController()
