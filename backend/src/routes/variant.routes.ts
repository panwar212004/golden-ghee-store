import { Router } from 'express';
import { productController } from '../controllers/product.controller';
import { authenticate, requireAdmin } from '../middleware/auth';

const router = Router();

// Admin routes (protected) - All variant operations require admin
router.post('/', authenticate, requireAdmin, productController.createVariant.bind(productController));
router.put('/:id', authenticate, requireAdmin, productController.updateVariant.bind(productController));
router.delete('/:id', authenticate, requireAdmin, productController.deleteVariant.bind(productController));

export default router;
