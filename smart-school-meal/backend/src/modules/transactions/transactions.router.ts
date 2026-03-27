import { Router } from 'express'
import { getTransactionsHandler, getTodayStatsHandler, createTransactionHandler } from './transactions.controller'

const router = Router()

router.get('/', getTransactionsHandler)
router.get('/today', getTodayStatsHandler)
router.post('/', createTransactionHandler)

export const transactionsRouter = router
