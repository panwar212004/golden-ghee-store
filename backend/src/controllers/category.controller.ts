import { Request, Response } from 'express';
import { categoryService } from '../services/category.service';

export class CategoryController {
  async getAllCategories(req: Request, res: Response) {
    try {
      const categories = await categoryService.getAllCategories();
      res.json({ success: true, data: categories });
    } catch (error: any) {
      console.error('Error fetching categories:', error);
      res.status(500).json({ success: false, error: error.message });
    }
  }

  async getCategoryById(req: Request, res: Response) {
    try {
      const id = req.params.id as string;
      const category = await categoryService.getCategoryById(id);

      if (!category) {
        return res.status(404).json({ success: false, error: 'Category not found' });
      }

      res.json({ success: true, data: category });
    } catch (error: any) {
      console.error('Error fetching category:', error);
      res.status(500).json({ success: false, error: error.message });
    }
  }

  async createCategory(req: Request, res: Response) {
    try {
      const category = await categoryService.createCategory(req.body);
      res.status(201).json({ success: true, data: category });
    } catch (error: any) {
      console.error('Error creating category:', error);
      res.status(500).json({ success: false, error: error.message });
    }
  }

  async updateCategory(req: Request, res: Response) {
    try {
      const id = req.params.id as string;
      const category = await categoryService.updateCategory(id, req.body);
      res.json({ success: true, data: category });
    } catch (error: any) {
      console.error('Error updating category:', error);
      res.status(500).json({ success: false, error: error.message });
    }
  }

  async deleteCategory(req: Request, res: Response) {
    try {
      const id = req.params.id as string;
      await categoryService.deleteCategory(id);
      res.json({ success: true, message: 'Category deleted successfully' });
    } catch (error: any) {
      console.error('Error deleting category:', error);
      res.status(500).json({ success: false, error: error.message });
    }
  }
}

export const categoryController = new CategoryController();
