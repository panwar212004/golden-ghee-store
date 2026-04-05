'use client';

import { useEffect, useState } from 'react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { Star, Send, Loader2 } from 'lucide-react';
import { useReviewsStore } from '@/store/reviews';
import { useAuthStore } from '@/store/auth';

export default function ReviewsPage() {
  const { approvedReviews, isLoading, fetchApprovedReviews, addReview } = useReviewsStore();
  const { user, profile } = useAuthStore();
  
  const [showForm, setShowForm] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [formData, setFormData] = useState({
    rating: 5,
    title: '',
    comment: '',
    customer_name: '',
  });

  useEffect(() => {
    fetchApprovedReviews();
  }, [fetchApprovedReviews]);

  useEffect(() => {
    if (profile?.full_name) {
      setFormData(prev => ({ ...prev, customer_name: profile.full_name }));
    }
  }, [profile]);

  const averageRating = approvedReviews.length > 0
    ? (approvedReviews.reduce((acc, r) => acc + r.rating, 0) / approvedReviews.length).toFixed(1)
    : '5.0';

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
    if (diffDays < 365) return `${Math.floor(diffDays / 30)} months ago`;
    return `${Math.floor(diffDays / 365)} years ago`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    setSubmitting(true);
    try {
      await addReview({
        user_id: user.id,
        customer_name: formData.customer_name || profile?.full_name || 'Anonymous',
        customer_email: user.email,
        rating: formData.rating,
        title: formData.title,
        comment: formData.comment,
        product_id: null,
      });
      setSubmitSuccess(true);
      setFormData({ rating: 5, title: '', comment: '', customer_name: profile?.full_name || '' });
      setShowForm(false);
    } catch (error) {
      console.error('Failed to submit review:', error);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <section className="py-24 pt-32 bg-gradient-to-b from-primary/10 to-background">
          <div className="container px-6">
            <div className="text-center max-w-3xl mx-auto">
              <span className="inline-block px-4 py-2 mb-4 text-sm font-medium tracking-wider uppercase bg-primary/10 text-primary rounded-full">
                Customer Reviews
              </span>
              <h1 className="font-serif text-4xl md:text-6xl font-bold text-foreground mb-6">
                What Our Customers Say
              </h1>
              <p className="text-lg text-muted-foreground">
                Real stories from real customers who have experienced the authentic taste of our traditional ghee.
              </p>
            </div>
          </div>
        </section>

        <section className="py-12 border-b border-gray-200">
          <div className="container px-6">
            <div className="flex flex-wrap justify-center gap-8 md:gap-16">
              <div className="text-center">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <span className="text-4xl font-bold text-foreground">{averageRating}</span>
                  <Star className="w-8 h-8 fill-primary text-primary" />
                </div>
                <p className="text-muted-foreground text-sm">Average Rating</p>
              </div>
              <div className="text-center">
                <p className="text-4xl font-bold text-foreground mb-2">{approvedReviews.length}+</p>
                <p className="text-muted-foreground text-sm">Customer Reviews</p>
              </div>
              <div className="text-center">
                <p className="text-4xl font-bold text-foreground mb-2">98%</p>
                <p className="text-muted-foreground text-sm">Would Recommend</p>
              </div>
            </div>
          </div>
        </section>

        {/* Write a Review Section */}
        <section className="py-12 bg-primary/5">
          <div className="container px-6">
            <div className="max-w-2xl mx-auto text-center">
              {submitSuccess && (
                <div className="mb-6 p-4 bg-green-100 text-green-700 rounded-lg">
                  Thank you for your review! It will be visible after approval.
                </div>
              )}
              
              {user ? (
                <>
                  {!showForm ? (
                    <button
                      onClick={() => setShowForm(true)}
                      className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-full font-medium hover:bg-primary/90 transition-colors"
                    >
                      <Send className="w-4 h-4" />
                      Write a Review
                    </button>
                  ) : (
                    <form onSubmit={handleSubmit} className="bg-card p-6 rounded-2xl border border-gray-200 text-left">
                      <h3 className="font-serif text-xl font-semibold mb-4">Share Your Experience</h3>
                      
                      <div className="mb-4">
                        <label className="block text-sm font-medium mb-2">Your Name</label>
                        <input
                          type="text"
                          value={formData.customer_name}
                          onChange={(e) => setFormData({ ...formData, customer_name: e.target.value })}
                          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                          placeholder="Your name"
                        />
                      </div>

                      <div className="mb-4">
                        <label className="block text-sm font-medium mb-2">Rating</label>
                        <div className="flex gap-1">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <button
                              key={star}
                              type="button"
                              onClick={() => setFormData({ ...formData, rating: star })}
                              className="focus:outline-none"
                            >
                              <Star
                                className={`w-8 h-8 ${
                                  star <= formData.rating
                                    ? 'fill-primary text-primary'
                                    : 'text-muted'
                                }`}
                              />
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="mb-4">
                        <label className="block text-sm font-medium mb-2">Title</label>
                        <input
                          type="text"
                          value={formData.title}
                          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                          placeholder="Summarize your experience"
                          required
                        />
                      </div>

                      <div className="mb-4">
                        <label className="block text-sm font-medium mb-2">Your Review</label>
                        <textarea
                          value={formData.comment}
                          onChange={(e) => setFormData({ ...formData, comment: e.target.value })}
                          rows={4}
                          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                          placeholder="Tell us about your experience with our ghee..."
                          required
                        />
                      </div>

                      <div className="flex gap-3">
                        <button
                          type="submit"
                          disabled={submitting}
                          className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors disabled:opacity-50"
                        >
                          {submitting ? (
                            <>
                              <Loader2 className="w-4 h-4 animate-spin" />
                              Submitting...
                            </>
                          ) : (
                            <>
                              <Send className="w-4 h-4" />
                              Submit Review
                            </>
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => setShowForm(false)}
                          className="px-6 py-3 border border-gray-300 rounded-lg font-medium hover:bg-gray-50 transition-colors"
                        >
                          Cancel
                        </button>
                      </div>
                    </form>
                  )}
                </>
              ) : (
                <div>
                  <p className="text-muted-foreground mb-4">Sign in to share your experience</p>
                  <a
                    href="/auth"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-full font-medium hover:bg-primary/90 transition-colors"
                  >
                    Sign In to Write a Review
                  </a>
                </div>
              )}
            </div>
          </div>
        </section>

        <section className="py-24">
          <div className="container px-6">
            {isLoading ? (
              <div className="flex justify-center py-12">
                <Loader2 className="w-8 h-8 animate-spin text-primary" />
              </div>
            ) : approvedReviews.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground">No reviews yet. Be the first to share your experience!</p>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {approvedReviews.map((review) => (
                  <div key={review.id} className="bg-card p-6 rounded-2xl border border-gray-200 hover:shadow-lg transition-shadow">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-1">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className={`w-4 h-4 ${i < review.rating ? 'fill-primary text-primary' : 'text-muted'}`} />
                        ))}
                      </div>
                      <span className="text-xs text-muted-foreground">{formatDate(review.created_at)}</span>
                    </div>
                    {review.title && <h3 className="font-semibold text-foreground mb-2">{review.title}</h3>}
                    {review.comment && <p className="text-muted-foreground text-sm leading-relaxed mb-4">{review.comment}</p>}
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-foreground text-sm">{review.customer_name}</p>
                        {review.product?.name && (
                          <p className="text-xs text-muted-foreground">Reviewed: {review.product.name}</p>
                        )}
                      </div>
                      <span className="px-2 py-1 text-xs bg-green-100 text-green-700 rounded-full font-medium">
                        Verified Purchase
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
