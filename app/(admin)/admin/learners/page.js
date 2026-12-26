"use client";

import { useEffect, useMemo, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import {
  Search,
  ChevronLeft,
  ChevronRight,
  CalendarDays,
  Clock3,
  Mail,
  Phone,
  Send,
  X,
  Users,
  IndianRupee,
} from "lucide-react";

const ITEMS_PER_PAGE = 10;

function formatDate(value) {
  if (!value) return { date: "N/A", time: "" };
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return { date: "N/A", time: "" };
  return {
    date: d.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }),
    time: d.toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    }),
  };
}

const STATUS_STYLE = {
  PAID: "bg-green-50 text-green-700",
  PENDING: "bg-yellow-50 text-yellow-700",
  FAILED: "bg-red-50 text-red-700",
  CANCELLED: "bg-red-50 text-red-700",
};

function MeetingLinkModal({ webinarId, onClose }) {
  const [link, setLink] = useState("");
  const [sending, setSending] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [isError, setIsError] = useState(false);

  async function handleSend() {
    if (!link.trim()) return;
    setSending(true);
    setFeedback("");
    try {
      const res = await fetch(`/api/admin/webinars/${webinarId}/meeting-link`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ meetingLink: link }),
      });
      const result = await res.json();
      if (!res.ok || !result.success)
        throw new Error(result.message || "Could not send");
      const { recipients, sent, skipped, failed } = result.data;
      setFeedback(
        `Sent to ${sent} of ${recipients} confirmed registrations${skipped ? `; ${skipped} skipped` : ""}${failed ? `; ${failed} failed` : ""}.`,
      );
      setIsError(false);
    } catch (err) {
      setFeedback(err.message || "Could not send meeting link");
      setIsError(true);
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-6 shadow-2xl">
        <div className="mb-5 flex items-start justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              Send Meeting Link
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Sends via WhatsApp to all confirmed registrations for this
              webinar.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-gray-400 hover:bg-gray-100 hover:text-gray-700"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <input
          type="url"
          value={link}
          onChange={(e) => setLink(e.target.value)}
          placeholder="https://meet.google.com/..."
          className="h-11 w-full rounded-xl border border-gray-200 px-4 text-sm outline-none focus:border-gray-400"
        />

        {feedback && (
          <p
            className={`mt-3 rounded-xl px-4 py-2.5 text-xs ${isError ? "bg-red-50 text-red-600" : "bg-green-50 text-green-700"}`}
          >
            {feedback}
          </p>
        )}

        <div className="mt-4 flex gap-2">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 rounded-xl border border-gray-200 py-2.5 text-sm font-medium text-gray-600 hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={sending || !link.trim()}
            onClick={handleSend}
            className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-blue-950 py-2.5 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Send className="h-4 w-4" />
            {sending ? "Sending..." : "Send to registrants"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function StudentPage() {
  const { id: webinarId } = useParams();
  const [learners, setLearners] = useState([]);
  const [webinar, setWebinar] = useState(null);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    async function fetchLearners() {
      if (!webinarId) {
        setLoading(false);
        return;
      }
      try {
        setLoading(true);
        setError("");
        const [regRes, webRes] = await Promise.all([
          fetch(`/api/admin/registrations?limit=200&webinarId=${webinarId}`),
          fetch(`/api/admin/webinars/${webinarId}`),
        ]);
        if (!regRes.ok || !webRes.ok) throw new Error("Failed to load data");
        const [regResult, webResult] = await Promise.all([
          regRes.json(),
          webRes.json(),
        ]);
        if (!regResult.success || !webResult.success)
          throw new Error("Failed to load data");

        const selectedWebinar = webResult.data;
        setWebinar(selectedWebinar);

        const mapped = (Array.isArray(regResult.data) ? regResult.data : [])
          .map((r) => ({
            id: r.id,
            learnerName: r.fullName || "Unknown",
            email: r.email || "Not provided",
            mobileNumber: r.mobileNumber || r.whatsappNumber || "Not provided",
            deliveryAddress:
              [r.deliveryAddress, r.city, r.state, r.postalCode]
                .filter(Boolean)
                .join(", ") || "Not provided",
            paymentStatus:
              r.status === "CONFIRMED"
                ? "PAID"
                : r.status === "PENDING"
                  ? "PENDING"
                  : r.status === "CANCELLED"
                    ? "CANCELLED"
                    : "FAILED",
            amount: Number(selectedWebinar?.price || 0),
            currency: selectedWebinar?.currency || "INR",
            registeredAt: r.createdAt,
          }))
          .sort(
            (a, b) =>
              new Date(b.registeredAt || 0) - new Date(a.registeredAt || 0),
          );

        setLearners(mapped);
      } catch (err) {
        setError(err.message || "Failed to load learners");
      } finally {
        setLoading(false);
      }
    }
    fetchLearners();
  }, [webinarId]);

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return learners.filter(
      (l) =>
        !q ||
        l.learnerName.toLowerCase().includes(q) ||
        l.email.toLowerCase().includes(q) ||
        l.mobileNumber.toLowerCase().includes(q),
    );
  }, [learners, search]);

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginated = filtered.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const totalLearners = learners.length;
  const totalAmount = learners
    .filter((l) => l.paymentStatus === "PAID")
    .reduce((sum, l) => sum + l.amount, 0);

  const formatCurrency = (amount, currency = "INR") =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency,
      maximumFractionDigits: 0,
    }).format(amount);

  if (!webinarId) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white p-8 text-center">
        <h1 className="text-lg font-bold text-slate-900">Select a webinar</h1>
        <p className="mt-2 max-w-md text-sm text-slate-500">
          Open a webinar and choose Registrations to view its learners.
        </p>
        <Link
          href="/admin/webinar"
          className="mt-5 rounded-xl bg-blue-950 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-900"
        >
          Go to webinars
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-4">
      {/* Header */}
      <div className="mb-6 px-4">
        <Link
          href="/admin/webinar"
          className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-slate-600"
        >
          <ChevronLeft className="h-3.5 w-3.5" /> Webinars
        </Link>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-xl font-bold leading-tight text-slate-900">
              {webinar?.title || "Registrations"}
            </h1>
            <p className="mt-0.5 text-sm text-slate-400">
              Learner registrations
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Link
              href={`/admin/webinar/${webinarId}/enquiries`}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 text-xs font-medium text-slate-600 hover:bg-slate-50"
            >
              View enquiries
            </Link>
            <button
              type="button"
              onClick={() => setShowModal(true)}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-slate-900 px-4 text-xs font-medium text-white hover:bg-slate-700"
            >
              <Send className="h-3.5 w-3.5" />
              Send meeting link
            </button>
          </div>
        </div>
      </div>

      {error && (
        <div className="mb-4 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      )}

      {/* Stats */}
      <div className="mb-4 grid grid-cols-2 gap-3">
        <div className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white px-4 py-3.5">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100">
            <Users className="h-4 w-4 text-slate-600" />
          </div>
          <div className="min-w-0">
            <p className="text-xs text-gray-500">Total Learners</p>
            <p className="text-lg font-bold text-gray-900">{totalLearners}</p>
          </div>
        </div>
        <div className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white px-4 py-3.5">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-green-50">
            <IndianRupee className="h-4 w-4 text-green-600" />
          </div>
          <div className="min-w-0">
            <p className="text-xs text-gray-500">Amount Collected</p>
            <p className="truncate text-lg font-bold text-gray-900">
              {formatCurrency(totalAmount, learners[0]?.currency)}
            </p>
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="relative mb-4">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          placeholder="Search by name, email or phone..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setCurrentPage(1);
          }}
          className="h-11 w-full rounded-xl border border-gray-200 bg-white pl-10 pr-4 text-sm outline-none focus:border-gray-400"
        />
      </div>

      {/* Mobile cards */}
      {loading ? (
        <div className="rounded-xl border border-gray-200 bg-white px-5 py-16 text-center text-sm text-gray-500">
          Loading learners...
        </div>
      ) : paginated.length === 0 ? (
        <div className="rounded-xl border border-gray-200 bg-white px-5 py-16 text-center">
          <p className="text-sm font-semibold text-gray-900">
            No learners found
          </p>
          <p className="mt-1 text-sm text-gray-500">
            Try changing your search.
          </p>
        </div>
      ) : (
        <>
          {/* Mobile: card list */}
          <div className="space-y-3 md:hidden">
            {paginated.map((learner) => {
              const reg = formatDate(learner.registeredAt);
              return (
                <div
                  key={learner.id}
                  className="overflow-hidden rounded-2xl border border-gray-200 bg-white"
                >
                  {/* Card header */}
                  <div className="flex items-center justify-between gap-3 border-b border-gray-100 px-4 py-3">
                    <p className="text-sm font-bold text-slate-900 truncate">
                      {learner.learnerName}
                    </p>
                    <span
                      className={`shrink-0 inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${STATUS_STYLE[learner.paymentStatus] || "bg-gray-100 text-gray-600"}`}
                    >
                      {learner.paymentStatus}
                    </span>
                  </div>
                  {/* Card body */}
                  <div className="divide-y divide-gray-50 px-4">
                    <div className="flex items-center gap-2 py-2.5">
                      <Mail className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                      <span className="truncate text-xs text-slate-600">
                        {learner.email}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 py-2.5">
                      <Phone className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                      <span className="text-xs text-slate-600">
                        {learner.mobileNumber}
                      </span>
                    </div>
                    <div className="flex items-start gap-2 py-2.5">
                      <CalendarDays className="mt-0.5 h-3.5 w-3.5 shrink-0 text-indigo-400" />
                      <span className="text-xs text-slate-600">
                        {reg.date}
                        {reg.time ? ` · ${reg.time}` : ""}
                      </span>
                    </div>
                    <div className="flex items-center justify-between py-2.5">
                      <span className="text-xs text-gray-500">Amount</span>
                      <span className="text-sm font-bold text-gray-900">
                        {formatCurrency(learner.amount, learner.currency)}
                      </span>
                    </div>
                    {learner.deliveryAddress !== "Not provided" && (
                      <div className="py-2.5">
                        <p className="text-[10px] font-semibold uppercase tracking-wide text-gray-400">
                          Address
                        </p>
                        <p className="mt-1 text-xs leading-5 text-slate-600">
                          {learner.deliveryAddress}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Desktop: table */}
          <div className="hidden overflow-hidden rounded-xl border border-gray-200 bg-white md:block">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="border-b border-gray-200 bg-gray-50">
                  <tr>
                    {[
                      "Learner",
                      "Contact",
                      "Address",
                      "Status",
                      "Amount",
                      "Registered",
                    ].map((h) => (
                      <th
                        key={h}
                        className="px-5 py-4 text-xs font-semibold uppercase text-gray-500"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {paginated.map((learner) => {
                    const reg = formatDate(learner.registeredAt);
                    return (
                      <tr
                        key={learner.id}
                        className="transition hover:bg-gray-50"
                      >
                        <td className="px-5 py-4">
                          <p className="text-sm font-semibold text-slate-900">
                            {learner.learnerName}
                          </p>
                        </td>
                        <td className="px-5 py-4">
                          <p className="flex items-center gap-1.5 text-xs text-slate-600">
                            <Mail className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                            {learner.email}
                          </p>
                          <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-600">
                            <Phone className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                            {learner.mobileNumber}
                          </p>
                        </td>
                        <td className="px-5 py-4">
                          <p className="max-w-[180px] text-xs leading-5 text-slate-600">
                            {learner.deliveryAddress}
                          </p>
                        </td>
                        <td className="px-5 py-4">
                          <span
                            className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${STATUS_STYLE[learner.paymentStatus] || "bg-gray-100 text-gray-600"}`}
                          >
                            {learner.paymentStatus}
                          </span>
                        </td>
                        <td className="px-5 py-4">
                          <span className="text-sm font-semibold text-gray-900">
                            {formatCurrency(learner.amount, learner.currency)}
                          </span>
                        </td>
                        <td className="px-5 py-4">
                          <div className="rounded-xl border border-slate-100 bg-slate-50 px-3 py-2.5">
                            <p className="flex items-center gap-1.5 text-xs font-semibold text-slate-800">
                              <CalendarDays className="h-3.5 w-3.5 text-indigo-500" />
                              {reg.date}
                            </p>
                            {reg.time && (
                              <p className="mt-1 flex items-center gap-1.5 text-[11px] text-slate-500">
                                <Clock3 className="h-3 w-3" />
                                {reg.time}
                              </p>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {/* Pagination */}
      {!loading && filtered.length > ITEMS_PER_PAGE && (
        <div className="mt-4 flex flex-col items-center justify-between gap-4 rounded-xl border border-gray-200 bg-white px-5 py-4 sm:flex-row">
          <p className="text-sm text-gray-500">
            Showing{" "}
            <span className="font-medium text-gray-900">{startIndex + 1}</span>{" "}
            to{" "}
            <span className="font-medium text-gray-900">
              {Math.min(startIndex + ITEMS_PER_PAGE, filtered.length)}
            </span>{" "}
            of{" "}
            <span className="font-medium text-gray-900">{filtered.length}</span>{" "}
            learners
          </p>
          <div className="flex items-center gap-1">
            <button
              type="button"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((p) => p - 1)}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                type="button"
                onClick={() => setCurrentPage(page)}
                className={`h-9 w-9 rounded-lg text-sm font-medium transition ${currentPage === page ? "bg-black text-white" : "text-gray-600 hover:bg-gray-100"}`}
              >
                {page}
              </button>
            ))}
            <button
              type="button"
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage((p) => p + 1)}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {showModal && (
        <MeetingLinkModal
          webinarId={webinarId}
          onClose={() => setShowModal(false)}
        />
      )}
    </div>
  );
}
