import { Router } from 'express';
import productRoutes from './product.routes';
import categoryRoutes from './category.routes';
import variantRoutes from './variant.routes';

const router = Router();

// API Routes
router.use('/products', productRoutes);
router.use('/categories', categoryRoutes);
router.use('/variants', variantRoutes);

// Health check
router.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

export default router;
