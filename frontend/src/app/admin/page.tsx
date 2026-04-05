'use client';

import { useEffect, useState } from 'react';
import AdminLayout from '@/components/admin/AdminLayout';
import { supabase } from '@/lib/supabase/client';
import Link from 'next/link';

interface DashboardStats {
  totalProducts: number;
  totalCategories: number;
  pendingReviews: number;
  approvedReviews: number;
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<DashboardStats>({
    totalProducts: 0,
    totalCategories: 0,
    pendingReviews: 0,
    approvedReviews: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const [productsRes, categoriesRes, pendingReviewsRes, approvedReviewsRes] = await Promise.all([
        supabase.from('products').select('id', { count: 'exact', head: true }),
        supabase.from('categories').select('id', { count: 'exact', head: true }),
        supabase.from('reviews').select('id', { count: 'exact', head: true }).eq('is_approved', false),
        supabase.from('reviews').select('id', { count: 'exact', head: true }).eq('is_approved', true),
      ]);

      setStats({
        totalProducts: productsRes.count || 0,
        totalCategories: categoriesRes.count || 0,
        pendingReviews: pendingReviewsRes.count || 0,
        approvedReviews: approvedReviewsRes.count || 0,
      });
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const statCards = [
    { title: 'Total Products', value: stats.totalProducts, icon: '📦', href: '/admin/products', color: 'bg-blue-500' },
    { title: 'Categories', value: stats.totalCategories, icon: '📁', href: '/admin/categories', color: 'bg-green-500' },
    { title: 'Pending Reviews', value: stats.pendingReviews, icon: '⏳', href: '/admin/reviews?status=pending', color: 'bg-yellow-500' },
    { title: 'Approved Reviews', value: stats.approvedReviews, icon: '✅', href: '/admin/reviews?status=approved', color: 'bg-purple-500' },
  ];

  return (
    <AdminLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-1">Welcome to Golden Ghee Store Admin Panel</p>
        </div>

        {loading ? (
          <div className="flex justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-amber-600"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {statCards.map((card) => (
              <Link key={card.title} href={card.href}>
                <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition cursor-pointer">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-500 text-sm">{card.title}</p>
                      <p className="text-3xl font-bold text-gray-900 mt-1">{card.value}</p>
                    </div>
                    <div className={`${card.color} text-white text-2xl p-3 rounded-full`}>
                      {card.icon}
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}

        {/* Quick Actions */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Quick Actions</h2>
          <div className="flex flex-wrap gap-4">
            <Link href="/admin/products" className="bg-amber-600 text-white px-4 py-2 rounded-lg hover:bg-amber-700 transition">
              ➕ Add Product
            </Link>
            <Link href="/admin/categories" className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition">
              ➕ Add Category
            </Link>
            <Link href="/admin/reviews?status=pending" className="bg-yellow-600 text-white px-4 py-2 rounded-lg hover:bg-yellow-700 transition">
              📝 Review Pending
            </Link>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
