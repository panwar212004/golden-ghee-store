'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ShoppingCart, ImageOff } from 'lucide-react';
import { ProductWithDetails } from '@/types';
import { formatPrice, getDiscountPercentage } from '@/lib/utils';

// Fallback products when API is not available
const fallbackProducts: ProductWithDetails[] = [
  {
    id: '1',
    name: 'Classic A2 Ghee',
    description: 'Traditional Bilona method ghee from A2 cow milk',
    base_price: 599,
    image_url: null,
    is_active: true,
    is_bestseller: true,
    category_id: null,
    created_at: '',
    updated_at: '',
    categories: { id: '1', name: 'A2 Cow Ghee', description: null },
    product_variants: [{ id: 'v1', product_id: '1', name: 'Regular', weight: '500ml', price: 599, mrp: 799, sku: null, stock_quantity: 50, is_active: true }],
  },
  {
    id: '2',
    name: 'Premium Buffalo Ghee',
    description: 'Rich & aromatic ghee from pure buffalo milk',
    base_price: 699,
    image_url: null,
    is_active: true,
    is_bestseller: false,
    category_id: null,
    created_at: '',
    updated_at: '',
    categories: { id: '2', name: 'Buffalo Ghee', description: null },
    product_variants: [{ id: 'v2', product_id: '2', name: 'Regular', weight: '500ml', price: 699, mrp: 899, sku: null, stock_quantity: 30, is_active: true }],
  },
  {
    id: '3',
    name: 'Herbal Infused Ghee',
    description: 'Classic ghee infused with 21 Ayurvedic herbs',
    base_price: 449,
    image_url: null,
    is_active: true,
    is_bestseller: false,
    category_id: null,
    created_at: '',
    updated_at: '',
    categories: { id: '3', name: 'Flavored Ghee', description: null },
    product_variants: [{ id: 'v3', product_id: '3', name: 'Regular', weight: '250ml', price: 449, mrp: 549, sku: null, stock_quantity: 20, is_active: true }],
  },
  {
    id: '4',
    name: 'Family Pack',
    description: 'Value pack of our classic A2 Ghee for families',
    base_price: 1999,
    image_url: null,
    is_active: true,
    is_bestseller: false,
    category_id: null,
    created_at: '',
    updated_at: '',
    categories: { id: '1', name: 'A2 Cow Ghee', description: null },
    product_variants: [{ id: 'v4', product_id: '4', name: 'Family', weight: '2L', price: 1999, mrp: 2499, sku: null, stock_quantity: 15, is_active: true }],
  },
];

export default function Products() {
  const [products, setProducts] = useState<ProductWithDetails[]>(fallbackProducts);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/products`);
        const data = await res.json();
        if (data.success && data.data?.length > 0) {
          setProducts(data.data);
        }
      } catch (error) {
        console.log('Using fallback products');
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const getLowestPrice = (product: ProductWithDetails) => {
    if (product.product_variants?.length > 0) {
      return Math.min(...product.product_variants.map((v) => v.price));
    }
    return product.base_price;
  };

  const getLowestMrp = (product: ProductWithDetails) => {
    if (product.product_variants?.length > 0) {
      const mrps = product.product_variants.filter((v) => v.mrp).map((v) => v.mrp!);
      return mrps.length > 0 ? Math.min(...mrps) : null;
    }
    return null;
  };

  if (loading) {
    return (
      <section id="products" className="py-24 bg-secondary/30">
        <div className="container px-6">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
            <p className="mt-4 text-muted-foreground">Loading products...</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="products" className="py-24 bg-secondary/30">
      <div className="container px-6">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 mb-4 text-sm font-medium tracking-wider uppercase bg-primary/10 text-primary rounded-full">
            Our Products
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
            Pure Ghee Collection
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Crafted with love using traditional methods passed down through generations
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => {
            const lowestPrice = getLowestPrice(product);
            const lowestMrp = getLowestMrp(product);
            const discount = getDiscountPercentage(lowestPrice, lowestMrp);
            const defaultVariant = product.product_variants?.[0];

            return (
              <Card
                key={product.id}
                className="group bg-card border border-gray-200 hover:border-primary/30 transition-all duration-300 hover:shadow-xl hover:shadow-primary/5 overflow-hidden cursor-pointer"
              >
                <CardContent className="p-0">
                  {/* Product Image */}
                  <div className="relative h-48 bg-gradient-to-br from-primary/5 to-accent/10 flex items-center justify-center overflow-hidden">
                    {product.image_url ? (
                      <img
                        src={product.image_url}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    ) : (
                      <div className="flex flex-col items-center justify-center text-muted-foreground">
                        <ImageOff className="w-12 h-12 mb-2 opacity-50" />
                        <span className="text-xs">No image</span>
                      </div>
                    )}
                    {product.is_bestseller && (
                      <span className="absolute top-4 left-4 px-3 py-1 text-xs font-semibold bg-primary text-primary-foreground rounded-full">
                        Bestseller
                      </span>
                    )}
                    {discount > 0 && (
                      <span className="absolute top-4 right-4 px-2 py-1 text-xs font-semibold bg-destructive text-destructive-foreground rounded-full">
                        {discount}% OFF
                      </span>
                    )}
                  </div>

                  {/* Product Info */}
                  <div className="p-6">
                    {product.categories && (
                      <span className="text-xs text-primary font-medium uppercase tracking-wider">
                        {product.categories.name}
                      </span>
                    )}

                    <h3 className="font-serif text-xl font-semibold text-foreground mb-1 mt-1">
                      {product.name}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                      {product.description}
                    </p>

                    <div className="flex items-baseline gap-2 mb-4">
                      <span className="text-2xl font-bold text-primary">
                        {formatPrice(lowestPrice)}
                      </span>
                      {lowestMrp && lowestMrp > lowestPrice && (
                        <span className="text-sm text-muted-foreground line-through">
                          {formatPrice(lowestMrp)}
                        </span>
                      )}
                      {defaultVariant && (
                        <span className="text-sm text-muted-foreground">
                          / {defaultVariant.weight}
                        </span>
                      )}
                    </div>

                    <Button variant="default" className="w-full mt-4 group-hover:bg-primary/90">
                      <ShoppingCart className="w-4 h-4 mr-2" />
                      View Options
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
