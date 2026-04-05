'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuthStore } from '@/store/auth';

interface AdminLayoutProps {
  children: React.ReactNode;
}

export default function AdminLayout({ children }: AdminLayoutProps) {
  const router = useRouter();
  const { user, loading, checkUser } = useAuthStore();

  useEffect(() => {
    checkUser();
  }, [checkUser]);

  useEffect(() => {
    if (!loading && (!user || !user.isAdmin)) {
      router.push('/auth');
    }
  }, [user, loading, router]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-amber-600"></div>
      </div>
    );
  }

  if (!user || !user.isAdmin) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Admin Header */}
      <header className="bg-amber-800 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-8">
              <Link href="/admin" className="text-xl font-bold">
                🧈 Admin Panel
              </Link>
              <nav className="hidden md:flex gap-6">
                <Link href="/admin" className="hover:text-amber-200 transition">
                  Dashboard
                </Link>
                <Link href="/admin/products" className="hover:text-amber-200 transition">
                  Products
                </Link>
                <Link href="/admin/categories" className="hover:text-amber-200 transition">
                  Categories
                </Link>
                <Link href="/admin/reviews" className="hover:text-amber-200 transition">
                  Reviews
                </Link>
                <Link href="/admin/orders" className="hover:text-amber-200 transition">
                  Orders
                </Link>
              </nav>
            </div>
            <div className="flex items-center gap-4">
              <Link href="/" className="text-sm hover:text-amber-200 transition">
                ← Back to Store
              </Link>
              <span className="text-sm text-amber-200">{user.email}</span>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Navigation */}
      <nav className="md:hidden bg-amber-700 text-white px-4 py-2 flex gap-4 overflow-x-auto">
        <Link href="/admin" className="whitespace-nowrap text-sm">Dashboard</Link>
        <Link href="/admin/products" className="whitespace-nowrap text-sm">Products</Link>
        <Link href="/admin/categories" className="whitespace-nowrap text-sm">Categories</Link>
        <Link href="/admin/reviews" className="whitespace-nowrap text-sm">Reviews</Link>
        <Link href="/admin/orders" className="whitespace-nowrap text-sm">Orders</Link>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>
    </div>
  );
}
