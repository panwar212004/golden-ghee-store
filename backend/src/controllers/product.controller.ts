import { Request, Response } from 'express';
import { productService } from '../services/product.service';

export class ProductController {
  async getAllProducts(req: Request, res: Response) {
    try {
      const products = await productService.getAllProducts();
      res.json({ success: true, data: products });
    } catch (error: any) {
      console.error('Error fetching products:', error);
      res.status(500).json({ success: false, error: error.message });
    }
  }

  async getProductById(req: Request, res: Response) {
    try {
      const id = req.params.id as string;
      const product = await productService.getProductById(id);

      if (!product) {
        return res.status(404).json({ success: false, error: 'Product not found' });
      }

      res.json({ success: true, data: product });
    } catch (error: any) {
      console.error('Error fetching product:', error);
      res.status(500).json({ success: false, error: error.message });
    }
  }

  async createProduct(req: Request, res: Response) {
    try {
      const product = await productService.createProduct(req.body);
      res.status(201).json({ success: true, data: product });
    } catch (error: any) {
      console.error('Error creating product:', error);
      res.status(500).json({ success: false, error: error.message });
    }
  }

  async updateProduct(req: Request, res: Response) {
    try {
      const id = req.params.id as string;
      const product = await productService.updateProduct(id, req.body);
      res.json({ success: true, data: product });
    } catch (error: any) {
      console.error('Error updating product:', error);
      res.status(500).json({ success: false, error: error.message });
    }
  }

  async deleteProduct(req: Request, res: Response) {
    try {
      const id = req.params.id as string;
      await productService.deleteProduct(id);
      res.json({ success: true, message: 'Product deleted successfully' });
    } catch (error: any) {
      console.error('Error deleting product:', error);
      res.status(500).json({ success: false, error: error.message });
    }
  }

  async getVariants(req: Request, res: Response) {
    try {
      const productId = req.params.productId as string;
      const variants = await productService.getVariantsByProductId(productId);
      res.json({ success: true, data: variants });
    } catch (error: any) {
      console.error('Error fetching variants:', error);
      res.status(500).json({ success: false, error: error.message });
    }
  }

  async createVariant(req: Request, res: Response) {
    try {
      const variant = await productService.createVariant(req.body);
      res.status(201).json({ success: true, data: variant });
    } catch (error: any) {
      console.error('Error creating variant:', error);
      res.status(500).json({ success: false, error: error.message });
    }
  }

  async updateVariant(req: Request, res: Response) {
    try {
      const id = req.params.id as string;
      const variant = await productService.updateVariant(id, req.body);
      res.json({ success: true, data: variant });
    } catch (error: any) {
      console.error('Error updating variant:', error);
      res.status(500).json({ success: false, error: error.message });
    }
  }

  async deleteVariant(req: Request, res: Response) {
    try {
      const id = req.params.id as string;
      await productService.deleteVariant(id);
      res.json({ success: true, message: 'Variant deleted successfully' });
    } catch (error: any) {
      console.error('Error deleting variant:', error);
      res.status(500).json({ success: false, error: error.message });
    }
  }
}

export const productController = new ProductController();
