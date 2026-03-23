import { Router } from 'express'
import { menuController } from './menu.controller'

const router = Router()

router.get('/:schoolId', menuController.getMenu)
router.post('/', menuController.create)
router.patch('/:id', menuController.update)
router.delete('/:id', menuController.delete)

export const menuRouter = router
