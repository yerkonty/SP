import { Router } from 'express'
import { childrenController } from './children.controller'

const router = Router()

router.get('/', childrenController.list)
router.post('/', childrenController.create)
router.get('/:id', childrenController.get)
router.patch('/:id', childrenController.update)
router.delete('/:id', childrenController.delete)

export const childrenRouter = router
