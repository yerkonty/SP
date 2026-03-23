import { Router } from 'express'
import { usersController } from './users.controller'

const router = Router()

router.get('/me', usersController.getMe)
router.patch('/me', usersController.updateMe)
router.post('/change-password', usersController.changePassword)

export const usersRouter = router
