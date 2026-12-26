"use client";

import { Fragment, useEffect, useMemo, useState } from "react";
import { useParams } from "next/navigation";
import {
  Search,
  ChevronLeft,
  ChevronRight,
  Trash2,
  SlidersHorizontal,
  MessageSquareText,
} from "lucide-react";
import { toast } from "react-toastify";

const ITEMS_PER_PAGE = 10;

const STATUS_STYLES = {
  NEW: "bg-blue-50 text-blue-700",
  CONTACTED: "bg-amber-50 text-amber-700",
  CLOSED: "bg-green-50 text-green-700",
};

const STATUS_OPTIONS = ["ALL", "NEW", "CONTACTED", "CLOSED"];

function formatDate(value) {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function formatTime(value) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
}

export default function AdminEnquiriesPage() {
  const params = useParams();
  const webinarId = params?.id;
  const isWebinarEnquiries = Boolean(webinarId);
  const [enquiries, setEnquiries] = useState([]);
  const [webinarTitle, setWebinarTitle] = useState("");
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [currentPage, setCurrentPage] = useState(1);
  const [expandedId, setExpandedId] = useState(null);
  const [updatingId, setUpdatingId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    async function fetchEnquiries() {
      try {
        setLoading(true);
        const endpoint = isWebinarEnquiries
          ? `/api/admin/enquiries?limit=100&webinarId=${encodeURIComponent(webinarId)}`
          : "/api/admin/contact-enquiries?limit=100";
        const res = await fetch(endpoint);
        const result = await res.json();
        if (!res.ok)
          throw new Error(result.message || "Failed to load enquiries");
        setEnquiries(Array.isArray(result.data) ? result.data : []);
      } catch (err) {
        toast.error(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchEnquiries();
  }, [isWebinarEnquiries, webinarId]);

  useEffect(() => {
    if (!isWebinarEnquiries) return;
    fetch(`/api/admin/webinars/${encodeURIComponent(webinarId)}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((result) => setWebinarTitle(result?.data?.title || ""))
      .catch(() => setWebinarTitle(""));
  }, [isWebinarEnquiries, webinarId]);

  async function handleStatusChange(id, status) {
    setUpdatingId(id);
    try {
      const basePath = isWebinarEnquiries ? "/api/admin/enquiries" : "/api/admin/contact-enquiries";
      const res = await fetch(`${basePath}/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to update status");
      setEnquiries((prev) =>
        prev.map((e) => (e.id === id ? { ...e, status } : e)),
      );
      toast.success("Status updated");
    } catch (err) {
      toast.error(err.message);
    } finally {
      setUpdatingId(null);
    }
  }

  async function handleDelete(id) {
    if (!confirm("Delete this enquiry? This cannot be undone.")) return;
    setDeletingId(id);
    try {
      const basePath = isWebinarEnquiries ? "/api/admin/enquiries" : "/api/admin/contact-enquiries";
      const res = await fetch(`${basePath}/${id}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to delete");
      setEnquiries((prev) => prev.filter((e) => e.id !== id));
      toast.success("Enquiry deleted");
    } catch (err) {
      toast.error(err.message);
    } finally {
      setDeletingId(null);
    }
  }

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return enquiries.filter((e) => {
      const matchesSearch =
        !q ||
        e.fullName?.toLowerCase().includes(q) ||
        (isWebinarEnquiries ? e.whatsappNumber : e.email)?.toLowerCase().includes(q) ||
        (isWebinarEnquiries ? e.message : e.phone)?.toLowerCase().includes(q) ||
        (isWebinarEnquiries ? e.message : e.enquiry)?.toLowerCase().includes(q);
      const matchesStatus = statusFilter === "ALL" || e.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [enquiries, search, statusFilter, isWebinarEnquiries]);

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginated = filtered.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  return (
    <div className="min-h-screen py-4">
      <div className="mb-5 p-4">
        <h1 className="text-xl font-bold text-slate-900">{isWebinarEnquiries ? `${webinarTitle || "Webinar"} Enquiries` : "Contact Enquiries"}</h1>
        <p className="mt-1 text-sm text-slate-500">
          {isWebinarEnquiries ? "Enquiries submitted for this webinar." : "All enquiries submitted through the Contact Us page."}
        </p>
      </div>

      {/* Filters */}
      <div className="mb-4 rounded-xl border border-gray-200 bg-white p-4">
        <div className="flex flex-col gap-3 lg:flex-row">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search by name, email, phone or message..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentPage(1);
              }}
              className="h-11 w-full rounded-lg border border-gray-200 pl-10 pr-4 text-sm outline-none focus:border-gray-400"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setCurrentPage(1);
            }}
            className="h-11 rounded-lg border border-gray-200 bg-white px-4 text-sm outline-none"
          >
            {STATUS_OPTIONS.map((s) => (
              <option key={s} value={s}>
                {s === "ALL" ? "All Statuses" : s}
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={() => {
              setSearch("");
              setStatusFilter("ALL");
              setCurrentPage(1);
            }}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-gray-200 px-4 text-sm font-medium text-gray-600 transition hover:bg-gray-50"
          >
            <SlidersHorizontal className="h-4 w-4" />
            Clear
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
        <div className="overflow-x-auto">
          {loading ? (
            <div className="px-5 py-16 text-center text-sm text-gray-500">
              Loading enquiries...
            </div>
          ) : paginated.length === 0 ? (
            <div className="px-5 py-16 text-center">
              <MessageSquareText className="mx-auto mb-3 h-8 w-8 text-gray-300" />
              <p className="text-sm font-semibold text-gray-900">
                No enquiries found
              </p>
              <p className="mt-1 text-sm text-gray-500">
                Try changing your search or filters.
              </p>
            </div>
          ) : (
            <table className="w-full text-left">
              <thead className="border-b border-gray-200 bg-gray-50">
                <tr>
                  {[
                    "Person",
                    "Contact",
                    "Enquiry",
                    "Date",
                    "Status",
                    "Actions",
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
                {paginated.map((enquiry) => (
                  <Fragment key={enquiry.id}>
                    <tr
                      className="cursor-pointer transition hover:bg-gray-50"
                      onClick={() =>
                        setExpandedId(
                          expandedId === enquiry.id ? null : enquiry.id,
                        )
                      }
                    >
                      <td className="px-5 py-4">
                        <p className="text-sm font-medium text-gray-900">
                          {enquiry.fullName}
                        </p>
                      </td>
                      <td className="px-5 py-4">
                        <p className="text-sm text-gray-700">{isWebinarEnquiries ? enquiry.whatsappNumber : enquiry.email}</p>
                        <p className="mt-0.5 text-xs text-gray-500">
                          {isWebinarEnquiries ? "WhatsApp" : enquiry.phone}
                        </p>
                      </td>
                      <td className="px-5 py-4">
                        <p className="max-w-xs truncate text-sm text-gray-700">
                          {isWebinarEnquiries ? enquiry.message : enquiry.enquiry}
                        </p>
                      </td>
                      <td className="px-5 py-4">
                        <p className="text-sm text-gray-900">
                          {formatDate(enquiry.createdAt)}
                        </p>
                        <p className="mt-0.5 text-xs text-gray-400">
                          {formatTime(enquiry.createdAt)}
                        </p>
                      </td>
                      <td
                        className="px-5 py-4"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <select
                          value={enquiry.status}
                          disabled={updatingId === enquiry.id}
                          onChange={(e) =>
                            handleStatusChange(enquiry.id, e.target.value)
                          }
                          className={`rounded-full border-0 px-3 py-1 text-xs font-semibold outline-none ring-1 ring-inset ring-transparent focus:ring-gray-300 disabled:opacity-50 ${STATUS_STYLES[enquiry.status]}`}
                        >
                          <option value="NEW">NEW</option>
                          <option value="CONTACTED">CONTACTED</option>
                          <option value="CLOSED">CLOSED</option>
                        </select>
                      </td>
                      <td
                        className="px-5 py-4"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <button
                          type="button"
                          disabled={deletingId === enquiry.id}
                          onClick={() => handleDelete(enquiry.id)}
                          className="flex h-8 w-8 items-center justify-center rounded-lg text-gray-400 transition hover:bg-red-50 hover:text-red-600 disabled:opacity-40"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                    {expandedId === enquiry.id && (
                      <tr className="bg-gray-50">
                        <td colSpan={6} className="px-5 py-4">
                          <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                            Full enquiry
                          </p>
                          <p className="mt-2 text-sm leading-6 text-gray-700">
                            {isWebinarEnquiries ? enquiry.message : enquiry.enquiry}
                          </p>
                        </td>
                      </tr>
                    )}
                  </Fragment>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {!loading && filtered.length > ITEMS_PER_PAGE && (
          <div className="flex flex-col items-center justify-between gap-4 border-t border-gray-200 px-5 py-4 sm:flex-row">
            <p className="text-sm text-gray-500">
              Showing{" "}
              <span className="font-medium text-gray-900">
                {startIndex + 1}
              </span>{" "}
              to{" "}
              <span className="font-medium text-gray-900">
                {Math.min(startIndex + ITEMS_PER_PAGE, filtered.length)}
              </span>{" "}
              of{" "}
              <span className="font-medium text-gray-900">
                {filtered.length}
              </span>{" "}
              enquiries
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
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                (page) => (
                  <button
                    key={page}
                    type="button"
                    onClick={() => setCurrentPage(page)}
                    className={`h-9 w-9 rounded-lg text-sm font-medium transition ${currentPage === page ? "bg-black text-white" : "text-gray-600 hover:bg-gray-100"}`}
                  >
                    {page}
                  </button>
                ),
              )}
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
      </div>
    </div>
  );
}
