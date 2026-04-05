'use client';

import { useCartStore } from '@/store/cart';

interface OrderSummaryProps {
  onCheckout?: () => void;
  isCheckout?: boolean;
  canProceed?: boolean;
}

export default function OrderSummary({ onCheckout, isCheckout = false, canProceed = true }: OrderSummaryProps) {
  const { items, totalAmount } = useCartStore();
  
  const subtotal = totalAmount();
  const deliveryFee = subtotal >= 500 ? 0 : 50;
  const total = subtotal + deliveryFee;

  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-24">
      <h2 className="text-xl font-bold text-gray-800 mb-6">Order Summary</h2>
      
      <div className="space-y-4">
        <div className="flex justify-between text-gray-600">
          <span>Subtotal ({itemCount} items)</span>
          <span>₹{subtotal.toLocaleString()}</span>
        </div>
        
        <div className="flex justify-between text-gray-600">
          <span>Delivery</span>
          {deliveryFee === 0 ? (
            <span className="text-green-600 font-medium">FREE</span>
          ) : (
            <span>₹{deliveryFee}</span>
          )}
        </div>

        {subtotal < 500 && (
          <div className="bg-amber-50 rounded-lg p-3 text-sm">
            <p className="text-amber-700">
              Add ₹{(500 - subtotal).toLocaleString()} more for FREE delivery!
            </p>
            <div className="mt-2 h-2 bg-amber-200 rounded-full overflow-hidden">
              <div 
                className="h-full bg-amber-500 rounded-full transition-all"
                style={{ width: `${(subtotal / 500) * 100}%` }}
              />
            </div>
          </div>
        )}
        
        <div className="border-t pt-4">
          <div className="flex justify-between items-center">
            <span className="text-lg font-bold text-gray-800">Total</span>
            <span className="text-2xl font-bold text-amber-600">₹{total.toLocaleString()}</span>
          </div>
          <p className="text-xs text-gray-500 mt-1">(Inclusive of all taxes)</p>
        </div>
      </div>

      {!isCheckout && onCheckout && (
        <button
          onClick={onCheckout}
          disabled={items.length === 0}
          className="w-full mt-6 bg-gradient-to-r from-amber-500 to-amber-600 text-white py-4 rounded-xl font-semibold text-lg hover:from-amber-600 hover:to-amber-700 transition-all shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Proceed to Checkout
        </button>
      )}

      {isCheckout && (
        <button
          disabled={!canProceed}
          className="w-full mt-6 bg-gradient-to-r from-green-500 to-green-600 text-white py-4 rounded-xl font-semibold text-lg hover:from-green-600 hover:to-green-700 transition-all shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Place Order • ₹{total.toLocaleString()}
        </button>
      )}

      {/* Trust Badges */}
      <div className="mt-6 pt-6 border-t">
        <div className="grid grid-cols-2 gap-4 text-center text-sm">
          <div className="flex flex-col items-center gap-1">
            <span className="text-2xl">🔒</span>
            <span className="text-gray-600">Secure Payment</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <span className="text-2xl">🚚</span>
            <span className="text-gray-600">Fast Delivery</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <span className="text-2xl">✅</span>
            <span className="text-gray-600">Quality Assured</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <span className="text-2xl">↩️</span>
            <span className="text-gray-600">Easy Returns</span>
          </div>
        </div>
      </div>
    </div>
  );
}
