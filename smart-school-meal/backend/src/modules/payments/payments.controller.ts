import { Request, Response } from 'express'

class PaymentsController {
  async create(req: Request, res: Response) {
    const { childId, amount, method } = req.body
    
    // TODO: Integrate with Payme/Click API
    const payment = {
      id: `pay_${Date.now()}`,
      childId,
      amount,
      method,
      status: 'pending',
      createdAt: new Date(),
    }
    
    res.status(201).json({
      success: true,
      data: {
        paymentId: payment.id,
        amount,
        paymentUrl: `https://payme.uz/example?amount=${amount}`, // Demo URL
      },
    })
  }

  async get(req: Request, res: Response) {
    const { id } = req.params
    
    res.json({
      success: true,
      data: {
        id,
        status: 'pending',
      },
    })
  }

  async callbackPayme(req: Request, res: Response) {
    console.log('[Payme Callback]', req.body)
    res.json({ success: true })
  }

  async callbackClick(req: Request, res: Response) {
    console.log('[Click Callback]', req.body)
    res.json({ success: true })
  }
}

export const paymentsController = new PaymentsController()
