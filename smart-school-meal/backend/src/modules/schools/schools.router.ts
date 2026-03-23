import { Router } from 'express'
import { schoolsController } from './schools.controller'

const router = Router()

router.get('/', schoolsController.list)
router.post('/', schoolsController.create)
router.get('/:id', schoolsController.get)
router.patch('/:id', schoolsController.update)
router.delete('/:id', schoolsController.delete)

export const schoolsRouter = router
