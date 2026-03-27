import { Router } from 'express'
import { 
  getChildrenHandler, 
  addChildHandler, 
  updateChildHandler, 
  removeChildHandler,
  validateStudentHandler,
  getSchoolsHandler
} from './children.controller'

const router = Router()

// Get all children
router.get('/', getChildrenHandler)

// Validate student ID before adding
router.post('/validate', validateStudentHandler)

// Add new child
router.post('/', addChildHandler)

// Update child settings
router.patch('/:id', updateChildHandler)

// Remove child
router.delete('/:id', removeChildHandler)

// Get available schools (demo)
router.get('/schools', getSchoolsHandler)

export const childrenRouter = router
