"use client";

import { useParams, useRouter } from "next/navigation";
import {  ArrowLeft } from "lucide-react";

export default function WebinarDetailPage() {
  const { id } = useParams();
  const router = useRouter();

 

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">

      {/* BACK */}
      <button
        onClick={() => router.back()}
        className="inline-flex items-center gap-2 text-sm font-semibold text-gray-600 hover:text-gray-900 mb-6 transition"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Webinars
      </button>

      
    </div>
  );
}
