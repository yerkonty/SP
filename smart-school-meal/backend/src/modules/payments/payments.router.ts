import { Router } from 'express'
import { paymentsController } from './payments.controller'

const router = Router()

router.post('/create', paymentsController.create)
router.get('/:id', paymentsController.get)
router.post('/callback/payme', paymentsController.callbackPayme)
router.post('/callback/click', paymentsController.callbackClick)

export const paymentsRouter = router
