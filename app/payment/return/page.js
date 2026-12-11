"use client";

import Link from "next/link";
import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";

function PaymentReturnContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("orderId");

  const [status, setStatus] = useState(orderId ? "loading" : "error");
  const [message, setMessage] = useState(
    orderId
      ? "Checking your payment status..."
      : "Missing payment reference. Please contact support.",
  );

  useEffect(() => {
    if (!orderId) {
      return;
    }

    let isMounted = true;

    async function verifyPayment() {
      try {
        const response = await fetch(
          `/api/payment/status?orderId=${encodeURIComponent(orderId)}`,
        );
        const result = await response.json();

        if (!isMounted) return;

        if (!response.ok || !result.success) {
          setStatus("error");
          setMessage(
            result.message || "Unable to verify your payment status right now.",
          );
          return;
        }

        const paymentStatus = result.data?.status;

        if (paymentStatus === "SUCCESS") {
          setStatus("success");
          setMessage(
            "Your payment was successful and your registration is confirmed.",
          );
          return;
        }

        if (paymentStatus === "PENDING") {
          setStatus("pending");
          setMessage(
            "Your payment is still being processed. Please try again shortly.",
          );
          return;
        }

        setStatus("error");
        setMessage("Your payment could not be completed. Please try again.");
      } catch (error) {
        if (!isMounted) return;

        setStatus("error");
        setMessage("Something went wrong while checking your payment status.");
      }
    }

    verifyPayment();

    return () => {
      isMounted = false;
    };
  }, [orderId]);

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 px-4 py-10 text-white">
      <div className="w-full max-w-xl rounded-2xl border border-slate-700 bg-slate-900 p-6 shadow-2xl shadow-slate-950/50">
        <div className="mb-5 flex items-center justify-center">
          <div
            className={`flex h-16 w-16 items-center justify-center rounded-full text-2xl font-bold ${
              status === "success"
                ? "bg-emerald-500/20 text-emerald-400"
                : status === "error"
                  ? "bg-red-500/20 text-red-400"
                  : "bg-amber-500/20 text-amber-400"
            }`}
          >
            {status === "success" ? "✓" : status === "error" ? "!" : "•"}
          </div>
        </div>

        <h1 className="text-center text-2xl font-semibold">
          {status === "success"
            ? "Payment confirmed"
            : status === "error"
              ? "Payment issue"
              : "Checking payment"}
        </h1>

        <p className="mt-4 text-center text-sm leading-relaxed text-slate-300">
          {message}
        </p>

        {status === "success" ? (
          <div className="mt-6 text-center">
            <Link
              href="/"
              className="inline-flex items-center justify-center rounded-md bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-200"
            >
              Back to homepage
            </Link>
          </div>
        ) : null}
      </div>
    </main>
  );
}

function PaymentReturnFallback() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 px-4 py-10 text-white">
      <div className="w-full max-w-xl rounded-2xl border border-slate-700 bg-slate-900 p-6 shadow-2xl shadow-slate-950/50">
        <div className="mb-5 flex items-center justify-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-amber-500/20 text-2xl font-bold text-amber-400">
            •
          </div>
        </div>

        <h1 className="text-center text-2xl font-semibold">
          Checking payment
        </h1>

        <p className="mt-4 text-center text-sm leading-relaxed text-slate-300">
          Checking your payment status...
        </p>
      </div>
    </main>
  );
}

export default function PaymentReturnPage() {
  return (
    <Suspense fallback={<PaymentReturnFallback />}>
      <PaymentReturnContent />
    </Suspense>
  );
}
