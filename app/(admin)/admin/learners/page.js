"use client";

import { useEffect, useMemo, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import {
  Search,
  ChevronLeft,
  ChevronRight,
  SlidersHorizontal,
  CalendarDays,
  Clock3,
  Mail,
  Phone,
} from "lucide-react";

const ITEMS_PER_PAGE = 8;

function formatRegisteredDate(value) {
  if (!value) return { date: "N/A", time: "" };
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return { date: "N/A", time: "" };
  return {
    date: date.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }),
    time: date.toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    }),
  };
}

export default function StudentPage() {
  const { id: webinarId } = useParams();
  const [learners, setLearners] = useState([]);
  const [webinar, setWebinar] = useState(null);
  const [search, setSearch] = useState("");
  const [paymentStatus, setPaymentStatus] = useState("ALL");
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [meetingLink, setMeetingLink] = useState("");
  const [sharingMeetingLink, setSharingMeetingLink] = useState(false);
  const [meetingLinkFeedback, setMeetingLinkFeedback] = useState("");

  async function shareMeetingLink() {
    setSharingMeetingLink(true);
    setMeetingLinkFeedback("");
    try {
      const response = await fetch(`/api/admin/webinars/${webinarId}/meeting-link`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ meetingLink }),
      });
      const result = await response.json();
      if (!response.ok || !result.success) throw new Error(result.message || "Could not share meeting link");
      const { recipients, sent, skipped, failed } = result.data;
      setMeetingLinkFeedback(`WhatsApp sent to ${sent} of ${recipients} confirmed registrations${skipped ? `; ${skipped} skipped (template or WhatsApp setup missing)` : ""}${failed ? `; ${failed} failed` : ""}.`);
    } catch (shareError) {
      setMeetingLinkFeedback(shareError.message || "Could not share meeting link");
    } finally {
      setSharingMeetingLink(false);
    }
  }

  useEffect(() => {
    async function fetchLearners() {
      if (!webinarId) {
        setLoading(false);
        setLearners([]);
        setWebinar(null);
        return;
      }

      try {
        setLoading(true);
        setError("");

        const [registrationsResponse, webinarResponse] = await Promise.all([
          fetch(`/api/admin/registrations?limit=100&webinarId=${webinarId}`),
          fetch(`/api/admin/webinars/${webinarId}`),
        ]);

        if (!registrationsResponse.ok || !webinarResponse.ok) {
          throw new Error("Failed to load learners data");
        }

        const registrationsResult = await registrationsResponse.json();
        const webinarResult = await webinarResponse.json();

        if (!registrationsResult.success || !webinarResult.success) {
          throw new Error("Failed to load learners data");
        }

        const registrations = Array.isArray(registrationsResult.data)
          ? registrationsResult.data
          : [];

        const selectedWebinar = webinarResult.data;
        setWebinar(selectedWebinar);

        const mappedLearners = registrations
          .map((registration) => {
            return {
              id: registration.id,
              learnerName: registration.fullName || "Unknown Learner",
              email: registration.email || "Not provided",
              mobileNumber:
                registration.mobileNumber ||
                registration.whatsappNumber ||
                "Not provided",
              deliveryAddress:
                [
                  registration.deliveryAddress,
                  registration.city,
                  registration.state,
                  registration.postalCode,
                ]
                  .filter(Boolean)
                  .join(", ") || "Not provided",
              paymentStatus:
                registration.status === "CONFIRMED"
                  ? "PAID"
                  : registration.status === "PENDING"
                    ? "PENDING"
                    : registration.status === "CANCELLED"
                      ? "CANCELLED"
                      : "FAILED",
              amount: Number(selectedWebinar?.price || 0),
              currency: selectedWebinar?.currency || "INR",
              registeredAt: registration.createdAt,
            };
          })
          .sort(
            (a, b) =>
              new Date(b.registeredAt || 0).getTime() -
              new Date(a.registeredAt || 0).getTime(),
          );

        setLearners(mappedLearners);
      } catch (fetchError) {
        console.error(fetchError);
        setError("Failed to load learners details. Please try again.");
      } finally {
        setLoading(false);
      }
    }

    fetchLearners();
  }, [webinarId]);

  const filteredStudents = useMemo(() => {
    return learners.filter((learner) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        learner.learnerName.toLowerCase().includes(searchText) ||
        learner.email.toLowerCase().includes(searchText) ||
        learner.mobileNumber.toLowerCase().includes(searchText) ||
        learner.deliveryAddress.toLowerCase().includes(searchText);

      const matchesPaymentStatus =
        paymentStatus === "ALL" || learner.paymentStatus === paymentStatus;

      return matchesSearch && matchesPaymentStatus;
    });
  }, [learners, search, paymentStatus]);

  const totalPages = Math.ceil(filteredStudents.length / ITEMS_PER_PAGE);

  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;

  const paginatedStudents = filteredStudents.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE,
  );

  const handleSearch = (value) => {
    setSearch(value);
    setCurrentPage(1);
  };

  const handlePaymentStatus = (value) => {
    setPaymentStatus(value);
    setCurrentPage(1);
  };

  const clearFilters = () => {
    setSearch("");
    setPaymentStatus("ALL");
    setCurrentPage(1);
  };

  const getPaymentStatusStyle = (status) => {
    switch (status) {
      case "PAID":
        return "bg-green-50 text-green-700";

      case "PENDING":
        return "bg-yellow-50 text-yellow-700";

      case "FAILED":
        return "bg-red-50 text-red-700";

      case "CANCELLED":
        return "bg-red-50 text-red-700";

      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  const totalLearners = learners.length;
  const paidLearners = learners.filter(
    (learner) => learner.paymentStatus === "PAID",
  ).length;
  const pendingLearners = learners.filter(
    (learner) => learner.paymentStatus === "PENDING",
  ).length;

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
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 ">
        <div>
          <Link
            href="/admin/webinar"
            className="text-xs font-semibold text-slate-500 hover:text-slate-900"
          >
            Webinars
          </Link>
          <h1 className="mt-1 text-xl font-bold text-slate-900">
            {webinar?.title || "Webinar registrations"}
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Registrations and learners
          </p>
        </div>
        <Link
          href={`/admin/webinar/${webinarId}/enquiries`}
          className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
        >
          View enquiries
        </Link>
      </div>
      <section className="mb-5 rounded-xl border border-gray-200 bg-white p-4">
        <h2 className="text-sm font-bold text-slate-900">Share meeting link on WhatsApp</h2>
        <p className="mt-1 text-xs text-slate-500">The link will be sent to every confirmed registration for this webinar.</p>
        <div className="mt-3 flex flex-col gap-2 sm:flex-row">
          <input type="url" value={meetingLink} onChange={(event) => setMeetingLink(event.target.value)} placeholder="https://meet.google.com/..." className="h-11 min-w-0 flex-1 rounded-lg border border-gray-200 px-3 text-sm outline-none focus:border-gray-400" />
          <button type="button" disabled={sharingMeetingLink || !meetingLink.trim()} onClick={shareMeetingLink} className="h-11 rounded-lg bg-black px-4 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50">{sharingMeetingLink ? "Sending..." : "Send to registrants"}</button>
        </div>
        {meetingLinkFeedback ? <p className="mt-2 text-xs text-slate-600">{meetingLinkFeedback}</p> : null}
      </section>
      {error ? (
        <div className="mb-4 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      ) : null}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <p className="text-sm text-gray-500">Total Learners</p>

          <p className="mt-2 text-2xl font-bold text-gray-900">
            {totalLearners}
          </p>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <p className="text-sm text-gray-500">Paid Learners</p>

          <p className="mt-2 text-2xl font-bold text-green-600">
            {paidLearners}
          </p>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <p className="text-sm text-gray-500">Pending Payments</p>

          <p className="mt-2 text-2xl font-bold text-yellow-600">
            {pendingLearners}
          </p>
        </div>
      </div>

      <div className="bg-white border border-gray-200 rounded-xl p-4 mb-4">
        <div className="flex flex-col lg:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />

            <input
              type="text"
              placeholder="Search learner, email, phone or address..."
              value={search}
              onChange={(e) => handleSearch(e.target.value)}
              className="w-full h-11 pl-10 pr-4 border border-gray-200 rounded-lg text-sm outline-none focus:border-gray-400"
            />
          </div>

          <select
            value={paymentStatus}
            onChange={(e) => handlePaymentStatus(e.target.value)}
            className="h-11 px-4 border border-gray-200 rounded-lg text-sm bg-white outline-none"
          >
            <option value="ALL">All Payment Status</option>
            <option value="PAID">Paid</option>
            <option value="PENDING">Pending</option>
            <option value="FAILED">Failed</option>
          </select>

          <button
            type="button"
            onClick={clearFilters}
            className="h-11 px-4 inline-flex items-center justify-center gap-2 rounded-lg border border-gray-200 text-sm font-medium text-gray-600 hover:bg-gray-50 transition"
          >
            <SlidersHorizontal className="w-4 h-4" />
            Clear
          </button>
        </div>
      </div>

      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          {loading ? (
            <div className="px-5 py-16 text-center text-sm text-gray-500">
              Loading learners...
            </div>
          ) : (
            <table className="w-full text-left">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-5 py-4 text-xs font-semibold text-gray-500 uppercase">
                    Learner
                  </th>

                  <th className="px-5 py-4 text-xs font-semibold text-gray-500 uppercase">
                    Email / Mobile
                  </th>

                  <th className="px-5 py-4 text-xs font-semibold text-gray-500 uppercase">
                    Address
                  </th>

                  <th className="px-5 py-4 text-xs font-semibold text-gray-500 uppercase">
                    Payment
                  </th>

                  <th className="px-5 py-4 text-xs font-semibold text-gray-500 uppercase">
                    Amount
                  </th>

                  <th className="px-5 py-4 text-xs font-semibold text-gray-500 uppercase">
                    Registered
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {paginatedStudents.length > 0 ? (
                  paginatedStudents.map((learner) => (
                    <tr
                      key={learner.id}
                      className="hover:bg-gray-50 transition"
                    >
                      <td className="px-5 py-4">
                        <p className="min-w-[140px] text-sm font-semibold text-slate-900">
                          {learner.learnerName}
                        </p>
                      </td>

                      <td className="px-5 py-4">
                        <div className="min-w-[200px] space-y-2">
                          <p className="flex items-start gap-2 text-xs text-slate-600">
                            <Mail className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" />
                            <span className="break-all">{learner.email}</span>
                          </p>
                          <p className="flex items-center gap-2 text-xs text-slate-600">
                            <Phone className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                            <span>{learner.mobileNumber}</span>
                          </p>
                        </div>
                      </td>

                      <td className="px-5 py-4">
                        <p className="min-w-[180px] max-w-xs text-xs leading-5 text-slate-600">
                          {learner.deliveryAddress}
                        </p>
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`inline-flex px-2.5 py-1 rounded-full text-xs font-semibold ${getPaymentStatusStyle(
                            learner.paymentStatus,
                          )}`}
                        >
                          {learner.paymentStatus}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <span className="text-sm font-semibold text-gray-900">
                          {new Intl.NumberFormat("en-IN", {
                            style: "currency",
                            currency: learner.currency,
                            maximumFractionDigits: 0,
                          }).format(learner.amount)}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        {(() => {
                          const registered = formatRegisteredDate(
                            learner.registeredAt,
                          );
                          return (
                            <div className="min-w-[130px] rounded-xl border border-slate-100 bg-slate-50 px-3 py-2.5">
                              <p className="flex items-center gap-1.5 text-xs font-semibold text-slate-800">
                                <CalendarDays className="h-3.5 w-3.5 text-indigo-500" />
                                {registered.date}
                              </p>
                              {registered.time && (
                                <p className="mt-1 flex items-center gap-1.5 text-[11px] text-slate-500">
                                  <Clock3 className="h-3 w-3" />
                                  {registered.time}
                                </p>
                              )}
                            </div>
                          );
                        })()}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="px-5 py-16 text-center">
                      <p className="text-sm font-semibold text-gray-900">
                        No learners found
                      </p>

                      <p className="mt-1 text-sm text-gray-500">
                        Try changing your search or filters.
                      </p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          )}
        </div>

        {!loading && filteredStudents.length > 0 && (
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 px-5 py-4 border-t border-gray-200">
            <p className="text-sm text-gray-500">
              Showing{" "}
              <span className="font-medium text-gray-900">
                {startIndex + 1}
              </span>{" "}
              to{" "}
              <span className="font-medium text-gray-900">
                {Math.min(startIndex + ITEMS_PER_PAGE, filteredStudents.length)}
              </span>{" "}
              of{" "}
              <span className="font-medium text-gray-900">
                {filteredStudents.length}
              </span>{" "}
              learners
            </p>

            <div className="flex items-center gap-1">
              <button
                type="button"
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((page) => page - 1)}
                className="w-9 h-9 flex items-center justify-center rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              {Array.from({ length: totalPages }, (_, index) => index + 1).map(
                (page) => (
                  <button
                    key={page}
                    type="button"
                    onClick={() => setCurrentPage(page)}
                    className={`w-9 h-9 rounded-lg text-sm font-medium transition ${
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
                onClick={() => setCurrentPage((page) => page + 1)}
                className="w-9 h-9 flex items-center justify-center rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
