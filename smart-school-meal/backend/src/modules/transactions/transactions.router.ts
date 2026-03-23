import { Router } from 'express'
import { transactionsController } from './transactions.controller'

const router = Router()

router.get('/', transactionsController.list)
router.get('/:id', transactionsController.get)

export const transactionsRouter = router
