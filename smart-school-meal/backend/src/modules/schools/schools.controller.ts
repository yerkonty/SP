import { Request, Response } from 'express'
import { prisma } from '../../database/prisma'
import { NotFoundException } from '../../common/filters/http-exception.filter'

class SchoolsController {
  async list(req: Request, res: Response) {
    const schools = await prisma.school.findMany({
      where: { isActive: true },
      orderBy: { name: 'asc' },
    })
    
    res.json({
      success: true,
      data: schools,
    })
  }

  async create(req: Request, res: Response) {
    const { name, address, region, phone } = req.body
    
    const school = await prisma.school.create({
      data: { name, address, region, phone },
    })
    
    res.status(201).json({
      success: true,
      data: school,
    })
  }

  async get(req: Request, res: Response) {
    const { id } = req.params
    
    const school = await prisma.school.findUnique({
      where: { id },
      include: {
        _count: {
          select: { students: true },
        },
      },
    })
    
    if (!school) {
      throw new NotFoundException('School not found')
    }
    
    res.json({
      success: true,
      data: school,
    })
  }

  async update(req: Request, res: Response) {
    const { id } = req.params
    const data = req.body
    
    const school = await prisma.school.update({
      where: { id },
      data,
    })
    
    res.json({
      success: true,
      data: school,
    })
  }

  async delete(req: Request, res: Response) {
    const { id } = req.params
    
    await prisma.school.update({
      where: { id },
      data: { isActive: false },
    })
    
    res.json({
      success: true,
      data: { message: 'School deleted' },
    })
  }
}

export const schoolsController = new SchoolsController()
