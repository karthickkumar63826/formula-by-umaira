"use client";

import { useMemo, useState } from "react";
import {
  Search,
  ChevronLeft,
  ChevronRight,
  SlidersHorizontal,
} from "lucide-react";

const dummyStudents = [
  {
    id: 1,
    studentName: "Arun Kumar",
    email: "arun@gmail.com",
    webinarName: "Professional Brightening Serum Webinar",
    webinarStatus: "COMPLETED",
    paymentStatus: "PAID",
    amount: 99,
    startAt: "2026-08-20T10:30:00",
  },
  {
    id: 2,
    studentName: "Priya Sharma",
    email: "priya@gmail.com",
    webinarName: "Professional Brightening Serum Webinar",
    webinarStatus: "UPCOMING",
    paymentStatus: "PAID",
    amount: 99,
    startAt: "2026-09-13T10:30:00",
  },
  {
    id: 3,
    studentName: "Karthik Raj",
    email: "karthik@gmail.com",
    webinarName: "React & Next.js Masterclass",
    webinarStatus: "DRAFT",
    paymentStatus: "PENDING",
    amount: 199,
    startAt: "2026-09-20T15:00:00",
  },
  {
    id: 4,
    studentName: "Divya S",
    email: "divya@gmail.com",
    webinarName: "Digital Marketing Basics",
    webinarStatus: "COMPLETED",
    paymentStatus: "PAID",
    amount: 149,
    startAt: "2026-08-15T11:00:00",
  },
  {
    id: 5,
    studentName: "Vignesh M",
    email: "vignesh@gmail.com",
    webinarName: "React & Next.js Masterclass",
    webinarStatus: "UPCOMING",
    paymentStatus: "PENDING",
    amount: 199,
    startAt: "2026-09-20T15:00:00",
  },
  {
    id: 6,
    studentName: "Sneha Devi",
    email: "sneha@gmail.com",
    webinarName: "Digital Marketing Basics",
    webinarStatus: "COMPLETED",
    paymentStatus: "PAID",
    amount: 149,
    startAt: "2026-08-15T11:00:00",
  },
  {
    id: 7,
    studentName: "Rahul Kumar",
    email: "rahul@gmail.com",
    webinarName: "Professional Brightening Serum Webinar",
    webinarStatus: "UPCOMING",
    paymentStatus: "PAID",
    amount: 99,
    startAt: "2026-09-13T10:30:00",
  },
  {
    id: 8,
    studentName: "Meena R",
    email: "meena@gmail.com",
    webinarName: "React & Next.js Masterclass",
    webinarStatus: "DRAFT",
    paymentStatus: "PENDING",
    amount: 199,
    startAt: "2026-09-20T15:00:00",
  },
  {
    id: 9,
    studentName: "Sathish Kumar",
    email: "sathish@gmail.com",
    webinarName: "Digital Marketing Basics",
    webinarStatus: "COMPLETED",
    paymentStatus: "PAID",
    amount: 149,
    startAt: "2026-08-15T11:00:00",
  },
  {
    id: 10,
    studentName: "Anjali P",
    email: "anjali@gmail.com",
    webinarName: "Professional Brightening Serum Webinar",
    webinarStatus: "UPCOMING",
    paymentStatus: "PAID",
    amount: 99,
    startAt: "2026-09-13T10:30:00",
  },
  {
    id: 11,
    studentName: "Mohammed Ali",
    email: "ali@gmail.com",
    webinarName: "React & Next.js Masterclass",
    webinarStatus: "UPCOMING",
    paymentStatus: "PAID",
    amount: 199,
    startAt: "2026-09-20T15:00:00",
  },
  {
    id: 12,
    studentName: "Keerthana S",
    email: "keerthana@gmail.com",
    webinarName: "Digital Marketing Basics",
    webinarStatus: "DRAFT",
    paymentStatus: "PENDING",
    amount: 149,
    startAt: "2026-09-25T11:00:00",
  },
];

const ITEMS_PER_PAGE = 8;

export default function StudentPage() {
  const [search, setSearch] = useState("");
  const [webinarStatus, setWebinarStatus] = useState("ALL");
  const [paymentStatus, setPaymentStatus] = useState("ALL");
  const [currentPage, setCurrentPage] = useState(1);

  const filteredStudents = useMemo(() => {
    return dummyStudents.filter((student) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        student.studentName.toLowerCase().includes(searchText) ||
        student.email.toLowerCase().includes(searchText) ||
        student.webinarName.toLowerCase().includes(searchText);

      const matchesWebinarStatus =
        webinarStatus === "ALL" ||
        student.webinarStatus === webinarStatus;

      const matchesPaymentStatus =
        paymentStatus === "ALL" ||
        student.paymentStatus === paymentStatus;

      return (
        matchesSearch &&
        matchesWebinarStatus &&
        matchesPaymentStatus
      );
    });
  }, [search, webinarStatus, paymentStatus]);

  const totalPages = Math.ceil(
    filteredStudents.length / ITEMS_PER_PAGE
  );

  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;

  const paginatedStudents = filteredStudents.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );

  const handleSearch = (value) => {
    setSearch(value);
    setCurrentPage(1);
  };

  const handleWebinarStatus = (value) => {
    setWebinarStatus(value);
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

  const getWebinarStatusStyle = (status) => {
    switch (status) {
      case "COMPLETED":
        return "bg-green-50 text-green-700";

      case "UPCOMING":
        return "bg-blue-50 text-blue-700";

      case "DRAFT":
        return "bg-gray-100 text-gray-600";

      case "CANCELLED":
        return "bg-red-50 text-red-700";

      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  const getPaymentStatusStyle = (status) => {
    switch (status) {
      case "PAID":
        return "bg-green-50 text-green-700";

      case "PENDING":
        return "bg-yellow-50 text-yellow-700";

      case "FAILED":
        return "bg-red-50 text-red-700";

      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">

      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">
          Students
        </h1>

        <p className="mt-1 text-sm text-gray-500">
          Manage webinar students and their payment details
        </p>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">

        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <p className="text-sm text-gray-500">
            Total Students
          </p>

          <p className="mt-2 text-2xl font-bold text-gray-900">
            {dummyStudents.length}
          </p>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <p className="text-sm text-gray-500">
            Paid Students
          </p>

          <p className="mt-2 text-2xl font-bold text-green-600">
            {
              dummyStudents.filter(
                (student) => student.paymentStatus === "PAID"
              ).length
            }
          </p>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <p className="text-sm text-gray-500">
            Pending Payments
          </p>

          <p className="mt-2 text-2xl font-bold text-yellow-600">
            {
              dummyStudents.filter(
                (student) => student.paymentStatus === "PENDING"
              ).length
            }
          </p>
        </div>

      </div>

      {/* Filters */}
      <div className="bg-white border border-gray-200 rounded-xl p-4 mb-4">

        <div className="flex flex-col lg:flex-row gap-3">

          {/* Search */}
          <div className="relative flex-1">

            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />

            <input
              type="text"
              placeholder="Search student, email or webinar..."
              value={search}
              onChange={(e) => handleSearch(e.target.value)}
              className="w-full h-11 pl-10 pr-4 border border-gray-200 rounded-lg text-sm outline-none focus:border-gray-400"
            />

          </div>

          {/* Webinar Status */}
          <select
            value={webinarStatus}
            onChange={(e) =>
              handleWebinarStatus(e.target.value)
            }
            className="h-11 px-4 border border-gray-200 rounded-lg text-sm bg-white outline-none"
          >
            <option value="ALL">All Webinar Status</option>
            <option value="UPCOMING">Upcoming</option>
            <option value="COMPLETED">Completed</option>
            <option value="DRAFT">Draft</option>
            <option value="CANCELLED">Cancelled</option>
          </select>

          {/* Payment Status */}
          <select
            value={paymentStatus}
            onChange={(e) =>
              handlePaymentStatus(e.target.value)
            }
            className="h-11 px-4 border border-gray-200 rounded-lg text-sm bg-white outline-none"
          >
            <option value="ALL">All Payment Status</option>
            <option value="PAID">Paid</option>
            <option value="PENDING">Pending</option>
            <option value="FAILED">Failed</option>
          </select>

          {/* Clear */}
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

      {/* Table */}
      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">

        <div className="overflow-x-auto">

          <table className="w-full text-left">

            <thead className="bg-gray-50 border-b border-gray-200">

              <tr>

                <th className="px-5 py-4 text-xs font-semibold text-gray-500 uppercase">
                  Student
                </th>

                <th className="px-5 py-4 text-xs font-semibold text-gray-500 uppercase">
                  Webinar
                </th>

                <th className="px-5 py-4 text-xs font-semibold text-gray-500 uppercase">
                  Webinar Status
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

                <th className="px-5 py-4 text-xs font-semibold text-gray-500 uppercase text-right">
                  Action
                </th>

              </tr>

            </thead>

            <tbody className="divide-y divide-gray-100">

              {paginatedStudents.length > 0 ? (
                paginatedStudents.map((student) => (

                  <tr
                    key={student.id}
                    className="hover:bg-gray-50 transition"
                  >

                    {/* Student */}
                    <td className="px-5 py-4">

                      <div className="flex items-center gap-3">

                        <div className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center text-sm font-semibold text-gray-600">
                          {student.studentName
                            .split(" ")
                            .map((name) => name[0])
                            .slice(0, 2)
                            .join("")}
                        </div>

                        <div>
                          <p className="text-sm font-semibold text-gray-900">
                            {student.studentName}
                          </p>

                          <p className="text-xs text-gray-500 mt-0.5">
                            {student.email}
                          </p>
                        </div>

                      </div>

                    </td>

                    {/* Webinar */}
                    <td className="px-5 py-4">

                      <p className="text-sm font-medium text-gray-900 max-w-[260px]">
                        {student.webinarName}
                      </p>

                    </td>

                    {/* Webinar Status */}
                    <td className="px-5 py-4">

                      <span
                        className={`inline-flex px-2.5 py-1 rounded-full text-xs font-semibold ${getWebinarStatusStyle(
                          student.webinarStatus
                        )}`}
                      >
                        {student.webinarStatus}
                      </span>

                    </td>

                    {/* Payment */}
                    <td className="px-5 py-4">

                      <span
                        className={`inline-flex px-2.5 py-1 rounded-full text-xs font-semibold ${getPaymentStatusStyle(
                          student.paymentStatus
                        )}`}
                      >
                        {student.paymentStatus}
                      </span>

                    </td>

                    {/* Amount */}
                    <td className="px-5 py-4">

                      <span className="text-sm font-semibold text-gray-900">
                        ₹{student.amount}
                      </span>

                    </td>

                    {/* Date */}
                    <td className="px-5 py-4">

                      <div>
                        <p className="text-sm font-medium text-gray-900">
                          {new Date(
                            student.startAt
                          ).toLocaleDateString("en-IN", {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                          })}
                        </p>

                        <p className="text-xs text-gray-500 mt-0.5">
                          {new Date(
                            student.startAt
                          ).toLocaleTimeString("en-IN", {
                            hour: "2-digit",
                            minute: "2-digit",
                            hour12: true,
                          })}
                        </p>
                      </div>

                    </td>

                    {/* Action */}
                    <td className="px-5 py-4 text-right">

                      <button
                        type="button"
                        className="text-sm font-semibold text-gray-900 hover:underline"
                      >
                        View
                      </button>

                    </td>

                  </tr>

                ))
              ) : (

                <tr>

                  <td
                    colSpan="7"
                    className="px-5 py-16 text-center"
                  >
                    <p className="text-sm font-semibold text-gray-900">
                      No students found
                    </p>

                    <p className="mt-1 text-sm text-gray-500">
                      Try changing your search or filters.
                    </p>
                  </td>

                </tr>

              )}

            </tbody>

          </table>

        </div>

        {/* Pagination */}
        {filteredStudents.length > 0 && (
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 px-5 py-4 border-t border-gray-200">

            <p className="text-sm text-gray-500">
              Showing{" "}
              <span className="font-medium text-gray-900">
                {startIndex + 1}
              </span>{" "}
              to{" "}
              <span className="font-medium text-gray-900">
                {Math.min(
                  startIndex + ITEMS_PER_PAGE,
                  filteredStudents.length
                )}
              </span>{" "}
              of{" "}
              <span className="font-medium text-gray-900">
                {filteredStudents.length}
              </span>{" "}
              students
            </p>

            <div className="flex items-center gap-1">

              <button
                type="button"
                disabled={currentPage === 1}
                onClick={() =>
                  setCurrentPage((page) => page - 1)
                }
                className="w-9 h-9 flex items-center justify-center rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              {Array.from(
                { length: totalPages },
                (_, index) => index + 1
              ).map((page) => (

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

              ))}

              <button
                type="button"
                disabled={currentPage === totalPages}
                onClick={() =>
                  setCurrentPage((page) => page + 1)
                }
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