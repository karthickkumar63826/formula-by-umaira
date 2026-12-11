"use client";

import { Fragment, useEffect, useMemo, useState } from "react";
import {
  Search,
  ChevronLeft,
  ChevronRight,
  Trash2,
  SlidersHorizontal,
  MessageSquareText,
} from "lucide-react";
import { toast } from "react-toastify";
import { useParams } from "next/navigation";
import Link from "next/link";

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

export default function EnquiriesPage() {
  const { id: webinarId } = useParams();
  const [enquiries, setEnquiries] = useState([]);
  const [webinar, setWebinar] = useState(null);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [currentPage, setCurrentPage] = useState(1);
  const [expandedId, setExpandedId] = useState(null);
  const [updatingId, setUpdatingId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    async function fetchEnquiries() {
      if (!webinarId) {
        setLoading(false);
        setEnquiries([]);
        setWebinar(null);
        return;
      }

      try {
        setLoading(true);
        const [enquiriesResponse, webinarResponse] = await Promise.all([
          fetch(`/api/admin/enquiries?limit=200&webinarId=${webinarId}`),
          fetch(`/api/admin/webinars/${webinarId}`),
        ]);
        const [enquiriesResult, webinarResult] = await Promise.all([
          enquiriesResponse.json(),
          webinarResponse.json(),
        ]);
        if (!enquiriesResponse.ok)
          throw new Error(
            enquiriesResult.message || "Failed to load enquiries",
          );
        if (!webinarResponse.ok)
          throw new Error(webinarResult.message || "Failed to load webinar");
        setEnquiries(
          Array.isArray(enquiriesResult.data) ? enquiriesResult.data : [],
        );
        setWebinar(webinarResult.data);
      } catch (err) {
        toast.error(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchEnquiries();
  }, [webinarId]);

  async function handleStatusChange(id, status) {
    setUpdatingId(id);
    try {
      const res = await fetch(`/api/admin/enquiries/${id}`, {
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
      const res = await fetch(`/api/admin/enquiries/${id}`, {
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
        e.whatsappNumber?.toLowerCase().includes(q) ||
        e.message?.toLowerCase().includes(q);
      const matchesStatus = statusFilter === "ALL" || e.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [enquiries, search, statusFilter]);

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginated = filtered.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const counts = useMemo(
    () => ({
      total: enquiries.length,
      NEW: enquiries.filter((e) => e.status === "NEW").length,
      CONTACTED: enquiries.filter((e) => e.status === "CONTACTED").length,
      CLOSED: enquiries.filter((e) => e.status === "CLOSED").length,
    }),
    [enquiries],
  );

  if (!webinarId) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white p-8 text-center">
        <h1 className="text-lg font-bold text-slate-900">Select a webinar</h1>
        <p className="mt-2 max-w-md text-sm text-slate-500">
          Open a webinar and choose Enquiries to view its enquiries.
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
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <Link
            href="/admin/webinar"
            className="text-xs font-semibold text-slate-500 hover:text-slate-900"
          >
            Webinars
          </Link>
          <h1 className="mt-1 text-xl font-bold text-slate-900">
            {webinar?.title || "Webinar enquiries"}
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Enquiries for this webinar
          </p>
        </div>
        <Link
          href={`/admin/webinar/${webinarId}/registrations`}
          className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
        >
          View registrations
        </Link>
      </div>
      {/* STATS */}
      <div className="mb-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {[
          {
            label: "Total Enquiries",
            value: counts.total,
            color: "text-gray-900",
          },
          { label: "New", value: counts.NEW, color: "text-blue-600" },
          {
            label: "Contacted",
            value: counts.CONTACTED,
            color: "text-amber-600",
          },
          { label: "Closed", value: counts.CLOSED, color: "text-green-600" },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-gray-200 bg-white p-5"
          >
            <p className="text-sm text-gray-500">{stat.label}</p>
            <p className={`mt-2 text-2xl font-bold ${stat.color}`}>
              {stat.value}
            </p>
          </div>
        ))}
      </div>

      {/* FILTERS */}
      <div className="mb-4 rounded-xl border border-gray-200 bg-white p-4">
        <div className="flex flex-col gap-3 lg:flex-row">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search by name, number or message..."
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

      {/* TABLE */}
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
                  <th className="px-5 py-4 text-xs font-semibold uppercase text-gray-500">
                    Person
                  </th>
                  <th className="px-5 py-4 text-xs font-semibold uppercase text-gray-500">
                    Message
                  </th>
                  <th className="px-5 py-4 text-xs font-semibold uppercase text-gray-500">
                    Source
                  </th>
                  <th className="px-5 py-4 text-xs font-semibold uppercase text-gray-500">
                    Date
                  </th>
                  <th className="px-5 py-4 text-xs font-semibold uppercase text-gray-500">
                    Status
                  </th>
                  <th className="px-5 py-4 text-xs font-semibold uppercase text-gray-500">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {paginated.map((enquiry) => (
                  <Fragment key={enquiry.id}>
                    <tr
                      key={enquiry.id}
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
                        <p className="mt-0.5 text-xs text-gray-500">
                          {enquiry.whatsappNumber}
                        </p>
                      </td>

                      <td className="px-5 py-4">
                        <p className="max-w-xs truncate text-sm text-gray-700">
                          {enquiry.message}
                        </p>
                      </td>

                      <td className="px-5 py-4">
                        <p className="text-sm text-gray-600">
                          {enquiry.source || "—"}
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
                      <tr key={`${enquiry.id}-expanded`} className="bg-gray-50">
                        <td colSpan={6} className="px-5 py-4">
                          <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                            Full message
                          </p>
                          <p className="mt-2 text-sm leading-6 text-gray-700">
                            {enquiry.message}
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
                    className={`h-9 w-9 rounded-lg text-sm font-medium transition ${
                      currentPage === page
                        ? "bg-black text-white"
                        : "text-gray-600 hover:bg-gray-100"
                    }`}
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
