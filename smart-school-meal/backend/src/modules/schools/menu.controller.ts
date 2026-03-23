import { Request, Response } from 'express'
import { prisma } from '../../database/prisma'

class MenuController {
  async getMenu(req: Request, res: Response) {
    const { schoolId } = req.params
    
    const menuItems = await prisma.menuItem.findMany({
      where: {
        schoolId,
        isActive: true,
      },
      orderBy: [{ category: 'asc' }, { sortOrder: 'asc' }],
    })
    
    res.json({
      success: true,
      data: menuItems,
    })
  }

  async create(req: Request, res: Response) {
    const { schoolId, name, nameUz, price, category, imageUrl } = req.body
    
    const menuItem = await prisma.menuItem.create({
      data: { schoolId, name, nameUz, price, category, imageUrl },
    })
    
    res.status(201).json({
      success: true,
      data: menuItem,
    })
  }

  async update(req: Request, res: Response) {
    const { id } = req.params
    const data = req.body
    
    const menuItem = await prisma.menuItem.update({
      where: { id },
      data,
    })
    
    res.json({
      success: true,
      data: menuItem,
    })
  }

  async delete(req: Request, res: Response) {
    const { id } = req.params
    
    await prisma.menuItem.update({
      where: { id },
      data: { isActive: false },
    })
    
    res.json({
      success: true,
      data: { message: 'Menu item deleted' },
    })
  }
}

export const menuController = new MenuController()
