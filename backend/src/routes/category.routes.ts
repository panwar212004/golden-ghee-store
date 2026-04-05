import { Router } from 'express';
import { categoryController } from '../controllers/category.controller';
import { authenticate, requireAdmin } from '../middleware/auth';

const router = Router();

// Public routes
router.get('/', categoryController.getAllCategories.bind(categoryController));
router.get('/:id', categoryController.getCategoryById.bind(categoryController));

// Admin routes (protected)
router.post('/', authenticate, requireAdmin, categoryController.createCategory.bind(categoryController));
router.put('/:id', authenticate, requireAdmin, categoryController.updateCategory.bind(categoryController));
router.delete('/:id', authenticate, requireAdmin, categoryController.deleteCategory.bind(categoryController));

export default router;
