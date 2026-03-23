import { Request, Response } from 'express'

class UsersController {
  async getMe(req: Request, res: Response) {
    res.json({
      success: true,
      data: req.user,
    })
  }

  async updateMe(req: Request, res: Response) {
    res.json({
      success: true,
      data: {},
    })
  }

  async changePassword(req: Request, res: Response) {
    res.json({
      success: true,
      data: { message: 'Password changed' },
    })
  }
}

export const usersController = new UsersController()
