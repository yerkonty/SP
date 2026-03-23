import { Request, Response } from 'express'
import { prisma } from '../../database/prisma'
import { NotFoundException } from '../../common/filters/http-exception.filter'

class ChildrenController {
  async list(req: Request, res: Response) {
    // TODO: Get user from auth middleware
    const userId = req.user?.id || 'demo-user-id'
    
    const children = await prisma.child.findMany({
      where: { parentId: userId },
      include: {
        school: {
          select: { id: true, name: true },
        },
      },
    })
    
    res.json({
      success: true,
      data: children,
    })
  }

  async create(req: Request, res: Response) {
    const { studentId, name, className, schoolId } = req.body
    const parentId = req.user?.id || 'demo-user-id'
    
    const child = await prisma.child.create({
      data: {
        studentId,
        name,
        className,
        schoolId,
        parentId,
      },
    })
    
    res.status(201).json({
      success: true,
      data: child,
    })
  }

  async get(req: Request, res: Response) {
    const { id } = req.params
    
    const child = await prisma.child.findUnique({
      where: { id },
      include: {
        school: true,
        transactions: {
          orderBy: { createdAt: 'desc' },
          take: 10,
        },
      },
    })
    
    if (!child) {
      throw new NotFoundException('Child not found')
    }
    
    res.json({
      success: true,
      data: child,
    })
  }

  async update(req: Request, res: Response) {
    const { id } = req.params
    const { dailyLimit } = req.body
    
    const child = await prisma.child.update({
      where: { id },
      data: { dailyLimit },
    })
    
    res.json({
      success: true,
      data: child,
    })
  }

  async delete(req: Request, res: Response) {
    const { id } = req.params
    
    await prisma.child.update({
      where: { id },
      data: { isActive: false },
    })
    
    res.json({
      success: true,
      data: { message: 'Child removed' },
    })
  }
}

export const childrenController = new ChildrenController()
