import React from 'react';
import { getEnquiriesAdmin } from '@/lib/data/products';
import { EnquiriesPipeline } from '@/components/admin/EnquiriesPipeline';

export default async function AdminEnquiriesPage() {
  const enquiries = await getEnquiriesAdmin();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-white font-heading">
          Procurement & Defense Inquiries Pipeline
        </h1>
        <p className="text-xs text-slate-400 font-sub mt-1">
          Review, track, and update incoming platform requests, custom defense configurations, and DGCA training enrollments.
        </p>
      </div>

      <EnquiriesPipeline initialEnquiries={enquiries} />
    </div>
  );
}