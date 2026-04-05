'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useCartStore } from '@/store/cart';
import { useAuthStore } from '@/store/auth';
import AddressSelector from '@/components/cart/AddressSelector';

export default function CartPage() {
  const { items, removeFromCart, updateQuantity, totalPrice, clearCart } = useCartStore();
  const { user, addresses } = useAuthStore();
  const [selectedAddressId, setSelectedAddressId] = useState<string | null>(
    addresses.find(a => a.is_default)?.id || addresses[0]?.id || null
  );
  const [step, setStep] = useState<'cart' | 'address' | 'payment'>('cart');

  const shippingCost = totalPrice() > 500 ? 0 : 50;
  const grandTotal = totalPrice() + shippingCost;

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-amber-50 pt-20">
        <div className="max-w-4xl mx-auto px-4 py-16 text-center">
          <div className="bg-white rounded-2xl shadow-lg p-12">
            <div className="text-6xl mb-6">🛒</div>
            <h1 className="text-2xl font-bold text-gray-800 mb-4">Your Cart is Empty</h1>
            <p className="text-gray-600 mb-8">
              Looks like you haven&apos;t added any products yet. Explore our collection of pure, traditional ghee.
            </p>
            <Link
              href="/products"
              className="inline-block bg-amber-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-amber-600 transition-colors"
            >
              Browse Products
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-amber-50 pt-20">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-center gap-4">
            {['cart', 'address', 'payment'].map((s, i) => (
              <div key={s} className="flex items-center">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                    step === s
                      ? 'bg-amber-500 text-white'
                      : ['cart', 'address', 'payment'].indexOf(step) > i
                      ? 'bg-green-500 text-white'
                      : 'bg-gray-200 text-gray-500'
                  }`}
                >
                  {['cart', 'address', 'payment'].indexOf(step) > i ? '✓' : i + 1}
                </div>
                <span className={`ml-2 font-medium capitalize ${step === s ? 'text-amber-600' : 'text-gray-500'}`}>
                  {s}
                </span>
                {i < 2 && <div className="w-16 h-1 mx-4 bg-gray-200 rounded" />}
              </div>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {step === 'cart' && (
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
                <div className="p-6 border-b border-gray-100">
                  <div className="flex items-center justify-between">
                    <h1 className="text-2xl font-bold text-gray-800">Shopping Cart</h1>
                    <button
                      onClick={clearCart}
                      className="text-red-500 hover:text-red-600 text-sm font-medium"
                    >
                      Clear All
                    </button>
                  </div>
                </div>

                <div className="divide-y divide-gray-100">
                  {items.map((item) => (
                    <div key={item.variantId} className="p-6 flex gap-6">
                      <div className="w-24 h-24 bg-amber-100 rounded-xl flex items-center justify-center overflow-hidden">
                        {item.imageUrl ? (
                          <Image
                            src={item.imageUrl}
                            alt={item.name}
                            width={96}
                            height={96}
                            className="object-cover"
                          />
                        ) : (
                          <span className="text-4xl">🫙</span>
                        )}
                      </div>

                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-800">{item.name}</h3>
                        <p className="text-sm text-gray-500">
                          {item.variantName} • {item.weight}
                        </p>
                        <p className="text-amber-600 font-bold mt-1">₹{item.price}</p>
                      </div>

                      <div className="flex flex-col items-end gap-3">
                        <button
                          onClick={() => removeFromCart(item.variantId)}
                          className="text-gray-400 hover:text-red-500 transition-colors"
                        >
                          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        </button>

                        <div className="flex items-center border border-gray-200 rounded-lg">
                          <button
                            onClick={() => updateQuantity(item.variantId, item.quantity - 1)}
                            className="px-3 py-1 text-gray-600 hover:bg-gray-100 transition-colors"
                          >
                            -
                          </button>
                          <span className="px-4 py-1 font-medium">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.variantId, item.quantity + 1)}
                            className="px-3 py-1 text-gray-600 hover:bg-gray-100 transition-colors"
                          >
                            +
                          </button>
                        </div>

                        <p className="font-bold text-gray-800">₹{item.price * item.quantity}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {step === 'address' && (
              <AddressSelector
                selectedId={selectedAddressId}
                onSelect={setSelectedAddressId}
              />
            )}

            {step === 'payment' && (
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <h2 className="text-xl font-bold text-gray-800 mb-6">Payment Method</h2>
                <div className="space-y-4">
                  <label className="flex items-center p-4 border-2 border-amber-500 rounded-xl cursor-pointer bg-amber-50">
                    <input type="radio" name="payment" defaultChecked className="text-amber-500" />
                    <span className="ml-3 font-medium">Cash on Delivery</span>
                  </label>
                  <label className="flex items-center p-4 border border-gray-200 rounded-xl cursor-pointer hover:border-amber-300 transition-colors opacity-50">
                    <input type="radio" name="payment" disabled className="text-amber-500" />
                    <span className="ml-3 font-medium">Online Payment (Coming Soon)</span>
                  </label>
                </div>
              </div>
            )}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-24">
              <h2 className="text-xl font-bold text-gray-800 mb-6">Order Summary</h2>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal ({items.length} items)</span>
                  <span className="font-medium">₹{totalPrice()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Shipping</span>
                  <span className={shippingCost === 0 ? 'text-green-600 font-medium' : 'font-medium'}>
                    {shippingCost === 0 ? 'FREE' : `₹${shippingCost}`}
                  </span>
                </div>
                {shippingCost > 0 && (
                  <p className="text-xs text-amber-600">
                    Add ₹{500 - totalPrice()} more for free shipping!
                  </p>
                )}
                <div className="border-t pt-3 mt-3">
                  <div className="flex justify-between text-lg font-bold">
                    <span>Total</span>
                    <span className="text-amber-600">₹{grandTotal}</span>
                  </div>
                </div>
              </div>

              {step === 'cart' && (
                <button
                  onClick={() => {
                    if (!user) {
                      window.location.href = '/auth';
                    } else {
                      setStep('address');
                    }
                  }}
                  className="w-full mt-6 bg-amber-500 text-white py-3 rounded-xl font-semibold hover:bg-amber-600 transition-colors"
                >
                  {user ? 'Continue to Address' : 'Login to Continue'}
                </button>
              )}

              {step === 'address' && (
                <div className="space-y-3 mt-6">
                  <button
                    onClick={() => setStep('payment')}
                    disabled={!selectedAddressId}
                    className="w-full bg-amber-500 text-white py-3 rounded-xl font-semibold hover:bg-amber-600 transition-colors disabled:opacity-50"
                  >
                    Continue to Payment
                  </button>
                  <button
                    onClick={() => setStep('cart')}
                    className="w-full border border-gray-300 py-3 rounded-xl font-medium hover:bg-gray-50 transition-colors"
                  >
                    Back to Cart
                  </button>
                </div>
              )}

              {step === 'payment' && (
                <div className="space-y-3 mt-6">
                  <button
                    className="w-full bg-green-600 text-white py-3 rounded-xl font-semibold hover:bg-green-700 transition-colors"
                  >
                    Place Order
                  </button>
                  <button
                    onClick={() => setStep('address')}
                    className="w-full border border-gray-300 py-3 rounded-xl font-medium hover:bg-gray-50 transition-colors"
                  >
                    Back to Address
                  </button>
                </div>
              )}

              <div className="mt-6 pt-6 border-t">
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <span>🔒</span>
                  <span>Secure checkout powered by Supabase</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
