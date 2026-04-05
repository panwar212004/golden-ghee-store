import { Suspense } from 'react';
import AdminReviewsContent from './AdminReviewsContent';

export default function AdminReviewsPage() {
  return (
    <Suspense fallback={<div className="flex justify-center py-12"><div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-amber-600"></div></div>}>
      <AdminReviewsContent />
    </Suspense>
  );
}
