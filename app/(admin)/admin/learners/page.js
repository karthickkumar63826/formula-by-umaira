"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Search,
  ChevronLeft,
  ChevronRight,
  SlidersHorizontal,
} from "lucide-react";

const ITEMS_PER_PAGE = 8;

export default function StudentPage() {
  const [learners, setLearners] = useState([]);
  const [search, setSearch] = useState("");
  const [webinarStatus, setWebinarStatus] = useState("ALL");
  const [paymentStatus, setPaymentStatus] = useState("ALL");
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchLearners() {
      try {
        setLoading(true);
        setError("");

        const [registrationsResponse, webinarsResponse] = await Promise.all([
          fetch("/api/admin/registrations?limit=100"),
          fetch("/api/admin/webinars?limit=100"),
        ]);

        if (!registrationsResponse.ok || !webinarsResponse.ok) {
          throw new Error("Failed to load learners data");
        }

        const registrationsResult = await registrationsResponse.json();
        const webinarsResult = await webinarsResponse.json();

        if (!registrationsResult.success || !webinarsResult.success) {
          throw new Error("Failed to load learners data");
        }

        const registrations = Array.isArray(registrationsResult.data)
          ? registrationsResult.data
          : [];

        const webinars = Array.isArray(webinarsResult.data)
          ? webinarsResult.data
          : [];

        const webinarMap = new Map(
          webinars.map((webinar) => [webinar.id, webinar]),
        );

        const mappedLearners = registrations
          .map((registration) => {
            const webinar = webinarMap.get(registration.webinarId);

            return {
              id: registration.id,
              learnerName: registration.fullName || "Unknown Learner",
              email: registration.whatsappNumber || "—",
              webinarName: webinar?.title || "Unknown Webinar",
              webinarStatus:
                webinar?.status === "PUBLISHED"
                  ? "UPCOMING"
                  : webinar?.status || "DRAFT",
              paymentStatus:
                registration.status === "CONFIRMED"
                  ? "PAID"
                  : registration.status === "PENDING"
                    ? "PENDING"
                    : registration.status === "CANCELLED"
                      ? "CANCELLED"
                      : "FAILED",
              amount: Number(webinar?.price || 0),
              startAt: webinar?.startAt || registration.createdAt,
            };
          })
          .sort(
            (a, b) =>
              new Date(b.startAt || 0).getTime() -
              new Date(a.startAt || 0).getTime(),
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
  }, []);

  const filteredStudents = useMemo(() => {
    return learners.filter((learner) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        learner.learnerName.toLowerCase().includes(searchText) ||
        learner.email.toLowerCase().includes(searchText) ||
        learner.webinarName.toLowerCase().includes(searchText);

      const matchesWebinarStatus =
        webinarStatus === "ALL" || learner.webinarStatus === webinarStatus;

      const matchesPaymentStatus =
        paymentStatus === "ALL" || learner.paymentStatus === paymentStatus;

      return matchesSearch && matchesWebinarStatus && matchesPaymentStatus;
    });
  }, [learners, search, webinarStatus, paymentStatus]);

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
    setWebinarStatus("ALL");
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

  return (
    <div className="min-h-screen py-4">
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
              placeholder="Search learner, email or webinar..."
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
                    Webinar
                  </th>

                  <th className="px-5 py-4 text-xs font-semibold text-gray-500 uppercase">
                    Payment
                  </th>

                  <th className="px-5 py-4 text-xs font-semibold text-gray-500 uppercase">
                    Amount
                  </th>

                  <th className="px-5 py-4 text-xs font-semibold text-gray-500 uppercase">
                    Webinar Date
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
                        <div className="flex items-center gap-3">
                          <div>
                            <p className="text-sm font-medium text-gray-900">
                              {learner.learnerName}
                            </p>

                            <p className="text-xs text-gray-600 mt-0.5">
                              {learner.email}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-5 py-4">
                        <p className="text-sm font-medium text-gray-900 max-w-65">
                          {learner.webinarName}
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
                          ₹{learner.amount.toLocaleString("en-IN")}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <div>
                          <p className="text-sm font-medium text-gray-900">
                            {new Date(learner.startAt).toLocaleDateString(
                              "en-IN",
                              {
                                day: "2-digit",
                                month: "short",
                                year: "numeric",
                              },
                            )}
                          </p>

                          <p className="text-xs text-gray-500 mt-0.5">
                            {new Date(learner.startAt).toLocaleTimeString(
                              "en-IN",
                              {
                                hour: "2-digit",
                                minute: "2-digit",
                                hour12: true,
                              },
                            )}
                          </p>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="7" className="px-5 py-16 text-center">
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
