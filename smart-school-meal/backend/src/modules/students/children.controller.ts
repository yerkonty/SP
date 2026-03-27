import { Request, Response } from 'express'
import { getChildren, addChild, updateChild, removeChild, validateStudentId, getDemoSchools } from './children.service'

export async function getChildrenHandler(req: Request, res: Response) {
  const parentId = (req as any).user?.id || 'demo-parent'
  
  const children = await getChildren(parentId)
  
  res.json({
    success: true,
    data: children,
  })
}

export async function addChildHandler(req: Request, res: Response) {
  const parentId = (req as any).user?.id || 'demo-parent'
  const { studentId, balance, dailyLimit, cardNumber } = req.body
  
  if (!studentId) {
    res.status(400).json({
      success: false,
      error: { message: 'ID ученика обязателен' }
    })
    return
  }
  
  try {
    const child = await addChild(parentId, {
      studentId,
      balance: balance || 0,
      dailyLimit: dailyLimit || null,
      cardNumber: cardNumber || null,
    })
    
    res.status(201).json({
      success: true,
      data: child,
    })
  } catch (error: any) {
    res.status(400).json({
      success: false,
      error: { message: error.message }
    })
  }
}

export async function updateChildHandler(req: Request, res: Response) {
  const parentId = (req as any).user?.id || 'demo-parent'
  const { id } = req.params
  const { dailyLimit, isActive } = req.body
  
  try {
    const child = await updateChild(parentId, id, { dailyLimit, isActive })
    
    res.json({
      success: true,
      data: child,
    })
  } catch (error: any) {
    res.status(400).json({
      success: false,
      error: { message: error.message }
    })
  }
}

export async function removeChildHandler(req: Request, res: Response) {
  const parentId = (req as any).user?.id || 'demo-parent'
  const { id } = req.params
  
  try {
    await removeChild(parentId, id)
    
    res.json({
      success: true,
      data: { message: 'Ребёнок удалён' },
    })
  } catch (error: any) {
    res.status(400).json({
      success: false,
      error: { message: error.message }
    })
  }
}

export async function validateStudentHandler(req: Request, res: Response) {
  const { studentId } = req.body
  
  if (!studentId) {
    res.status(400).json({
      success: false,
      error: { message: 'ID ученика обязателен' }
    })
    return
  }
  
  const result = await validateStudentId(studentId)
  
  if (!result.valid) {
    res.status(400).json({
      success: false,
      error: { message: result.message }
    })
    return
  }
  
  res.json({
    success: true,
    data: result.student,
  })
}

export async function getSchoolsHandler(req: Request, res: Response) {
  const schools = getDemoSchools()
  
  res.json({
    success: true,
    data: schools,
  })
}
