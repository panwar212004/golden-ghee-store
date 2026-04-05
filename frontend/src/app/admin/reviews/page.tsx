'use client';

export const dynamic = 'force-dynamic';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import AdminLayout from '@/components/admin/AdminLayout';
import { supabase } from '@/lib/supabase/client';

interface Review {
  id: string;
  user_id: string;
  product_id: string;
  rating: number;
  comment: string;
  is_approved: boolean;
  is_featured: boolean;
  created_at: string;
  products?: {
    name: string;
  };
}

export default function AdminReviews() {
  const searchParams = useSearchParams();
  const statusFilter = searchParams.get('status') || 'all';
  
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'all' | 'pending' | 'approved'>('all');

  useEffect(() => {
    if (statusFilter === 'pending') setActiveTab('pending');
    else if (statusFilter === 'approved') setActiveTab('approved');
    else setActiveTab('all');
  }, [statusFilter]);

  useEffect(() => {
    fetchReviews();
  }, [activeTab]);

  const fetchReviews = async () => {
    setLoading(true);
    try {
      let query = supabase
        .from('reviews')
        .select(`
          *,
          products (name)
        `)
        .order('created_at', { ascending: false });

      if (activeTab === 'pending') {
        query = query.eq('is_approved', false);
      } else if (activeTab === 'approved') {
        query = query.eq('is_approved', true);
      }

      const { data, error } = await query;

      if (error) throw error;
      setReviews(data || []);
    } catch (error) {
      console.error('Error fetching reviews:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (reviewId: string) => {
    try {
      const { error } = await supabase
        .from('reviews')
        .update({ is_approved: true })
        .eq('id', reviewId);

      if (error) throw error;
      
      // Update local state
      setReviews(reviews.map(r => 
        r.id === reviewId ? { ...r, is_approved: true } : r
      ));
    } catch (error) {
      console.error('Error approving review:', error);
      alert('Error approving review');
    }
  };

  const handleReject = async (reviewId: string) => {
    if (!confirm('Are you sure you want to reject and delete this review?')) return;
    
    try {
      const { error } = await supabase
        .from('reviews')
        .delete()
        .eq('id', reviewId);

      if (error) throw error;
      
      // Remove from local state
      setReviews(reviews.filter(r => r.id !== reviewId));
    } catch (error) {
      console.error('Error rejecting review:', error);
      alert('Error rejecting review');
    }
  };

  const handleToggleFeatured = async (reviewId: string, currentFeatured: boolean) => {
    try {
      const { error } = await supabase
        .from('reviews')
        .update({ is_featured: !currentFeatured })
        .eq('id', reviewId);

      if (error) throw error;
      
      setReviews(reviews.map(r => 
        r.id === reviewId ? { ...r, is_featured: !currentFeatured } : r
      ));
    } catch (error) {
      console.error('Error toggling featured:', error);
      alert('Error updating featured status');
    }
  };

  const renderStars = (rating: number) => {
    return '⭐'.repeat(rating) + '☆'.repeat(5 - rating);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  const tabs = [
    { id: 'all', label: 'All Reviews' },
    { id: 'pending', label: 'Pending' },
    { id: 'approved', label: 'Approved' },
  ];

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Reviews Management</h1>
          <p className="text-gray-600 mt-1">Approve, reject or feature customer reviews</p>
        </div>

        {/* Tabs */}
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as 'all' | 'pending' | 'approved')}
                className={`py-4 px-1 border-b-2 font-medium text-sm transition ${
                  activeTab === tab.id
                    ? 'border-amber-600 text-amber-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {tab.label}
                {tab.id === 'pending' && reviews.filter(r => !r.is_approved).length > 0 && (
                  <span className="ml-2 bg-yellow-100 text-yellow-800 text-xs px-2 py-0.5 rounded-full">
                    {reviews.filter(r => !r.is_approved).length}
                  </span>
                )}
              </button>
            ))}
          </nav>
        </div>

        {/* Reviews List */}
        {loading ? (
          <div className="flex justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-amber-600"></div>
          </div>
        ) : reviews.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-xl shadow">
            <p className="text-gray-500 text-lg">No reviews found</p>
          </div>
        ) : (
          <div className="space-y-4">
            {reviews.map((review) => (
              <div
                key={review.id}
                className={`bg-white rounded-xl shadow-md p-6 border-l-4 ${
                  review.is_approved ? 'border-green-500' : 'border-yellow-500'
                }`}
              >
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                  <div className="flex-1">
                    {/* Product Name */}
                    <p className="text-sm text-gray-500 mb-1">
                      Product: <span className="font-medium text-gray-700">{review.products?.name || 'Unknown'}</span>
                    </p>
                    
                    {/* Rating */}
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-lg">{renderStars(review.rating)}</span>
                      <span className="text-gray-600">({review.rating}/5)</span>
                    </div>

                    {/* Comment */}
                    <p className="text-gray-800 mb-3">{review.comment}</p>

                    {/* Meta */}
                    <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
                      <span>📅 {formatDate(review.created_at)}</span>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        review.is_approved 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {review.is_approved ? '✓ Approved' : '⏳ Pending'}
                      </span>
                      {review.is_featured && (
                        <span className="bg-purple-100 text-purple-800 px-2 py-1 rounded-full text-xs font-medium">
                          ⭐ Featured
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-wrap gap-2">
                    {!review.is_approved && (
                      <button
                        onClick={() => handleApprove(review.id)}
                        className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition text-sm"
                      >
                        ✓ Approve
                      </button>
                    )}
                    <button
                      onClick={() => handleToggleFeatured(review.id, review.is_featured)}
                      className={`px-4 py-2 rounded-lg transition text-sm ${
                        review.is_featured
                          ? 'bg-purple-600 text-white hover:bg-purple-700'
                          : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                      }`}
                    >
                      {review.is_featured ? '★ Featured' : '☆ Feature'}
                    </button>
                    <button
                      onClick={() => handleReject(review.id)}
                      className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition text-sm"
                    >
                      ✕ Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
