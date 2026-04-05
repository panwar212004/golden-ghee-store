import { Router } from 'express';
import { productController } from '../controllers/product.controller';
import { authenticate, requireAdmin } from '../middleware/auth';

const router = Router();

// Public routes
router.get('/', productController.getAllProducts.bind(productController));
router.get('/:id', productController.getProductById.bind(productController));
router.get('/:productId/variants', productController.getVariants.bind(productController));

// Admin routes (protected)
router.post('/', authenticate, requireAdmin, productController.createProduct.bind(productController));
router.put('/:id', authenticate, requireAdmin, productController.updateProduct.bind(productController));
router.delete('/:id', authenticate, requireAdmin, productController.deleteProduct.bind(productController));

export default router;
