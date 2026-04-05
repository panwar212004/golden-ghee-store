'use client';

import Image from 'next/image';
import { useCartStore, CartItem as CartItemType } from '@/store/cart';

interface CartItemProps {
  item: CartItemType;
}

export default function CartItem({ item }: CartItemProps) {
  const { updateQuantity, removeItem } = useCartStore();

  const handleQuantityChange = (newQuantity: number) => {
    if (newQuantity < 1) {
      removeItem(item.variant_id);
    } else {
      updateQuantity(item.variant_id, newQuantity);
    }
  };

  return (
    <div className="flex gap-4 p-4 bg-white rounded-xl shadow-sm border border-gray-100">
      {/* Product Image */}
      <div className="relative w-24 h-24 flex-shrink-0 rounded-lg overflow-hidden bg-amber-50">
        {item.image_url ? (
          <Image
            src={item.image_url}
            alt={item.product_name}
            fill
            className="object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-3xl">
            🧈
          </div>
        )}
      </div>

      {/* Product Details */}
      <div className="flex-1 min-w-0">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="font-semibold text-gray-800 truncate">{item.product_name}</h3>
            <p className="text-sm text-gray-500">{item.variant_name}</p>
          </div>
          <button
            onClick={() => removeItem(item.variant_id)}
            className="text-gray-400 hover:text-red-500 transition-colors p-1"
            aria-label="Remove item"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="mt-3 flex items-center justify-between">
          {/* Quantity Controls */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => handleQuantityChange(item.quantity - 1)}
              className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center text-gray-600 hover:border-amber-500 hover:text-amber-600 transition-colors"
            >
              −
            </button>
            <span className="w-8 text-center font-medium">{item.quantity}</span>
            <button
              onClick={() => handleQuantityChange(item.quantity + 1)}
              className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center text-gray-600 hover:border-amber-500 hover:text-amber-600 transition-colors"
            >
              +
            </button>
          </div>

          {/* Price */}
          <div className="text-right">
            <p className="font-bold text-amber-600">₹{(item.price * item.quantity).toLocaleString()}</p>
            {item.quantity > 1 && (
              <p className="text-xs text-gray-500">₹{item.price.toLocaleString()} each</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
