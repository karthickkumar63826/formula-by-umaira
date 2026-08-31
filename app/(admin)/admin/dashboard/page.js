"use client";

import {
  Users,
  Video,
  IndianRupee,
  CheckCircle,
  CalendarDays,
  ArrowUpRight,
} from "lucide-react";

export default function DashboardPage() {
  // =====================================================
  // DUMMY DASHBOARD DATA
  // Replace this with API data later
  // =====================================================

  const dashboardStats = {
    totalStudents: 248,
    totalWebinars: 32,
    totalAmount: 485000,
    completedWebinars: 21,
  };

  const recentStudents = [
    {
      id: 1,
      name: "Arun Kumar",
      email: "arun@example.com",
      webinar: "Modern Web Development",
      date: "Aug 31, 2026",
      amount: 1999,
      status: "Paid",
    },
    {
      id: 2,
      name: "Priya Sharma",
      email: "priya@example.com",
      webinar: "React & Next.js Masterclass",
      date: "Aug 30, 2026",
      amount: 2499,
      status: "Paid",
    },
    {
      id: 3,
      name: "Karthick M",
      email: "karthick@example.com",
      webinar: "Full Stack Development",
      date: "Aug 29, 2026",
      amount: 1999,
      status: "Paid",
    },
    {
      id: 4,
      name: "Divya S",
      email: "divya@example.com",
      webinar: "JavaScript Advanced",
      date: "Aug 28, 2026",
      amount: 1499,
      status: "Paid",
    },
    {
      id: 5,
      name: "Rahul Raj",
      email: "rahul@example.com",
      webinar: "UI/UX for Developers",
      date: "Aug 27, 2026",
      amount: 999,
      status: "Paid",
    },
  ];

  const upcomingWebinars = [
    {
      id: 1,
      title: "Next.js Full Stack Development",
      date: "Sep 05, 2026",
      time: "10:00 AM",
      enrolled: 42,
      capacity: 50,
      status: "Upcoming",
    },
    {
      id: 2,
      title: "React Advanced Concepts",
      date: "Sep 08, 2026",
      time: "11:00 AM",
      enrolled: 35,
      capacity: 50,
      status: "Upcoming",
    },
    {
      id: 3,
      title: "Node.js & API Development",
      date: "Sep 12, 2026",
      time: "10:30 AM",
      enrolled: 28,
      capacity: 40,
      status: "Completed",
    },
    {
      id: 4,
      title: "Modern JavaScript",
      date: "Sep 15, 2026",
      time: "2:00 PM",
      enrolled: 31,
      capacity: 50,
      status: "Upcoming",
    },
    {
      id: 5,
      title: "Building SaaS Applications",
      date: "Sep 20, 2026",
      time: "11:00 AM",
      enrolled: 18,
      capacity: 40,
      status: "Upcoming",
    },
  ];

  // =====================================================
  // STAT CARDS
  // =====================================================

  const stats = [
    {
      title: "Total Students",
      value: dashboardStats.totalStudents,
      description: "Students enrolled",
      icon: Users,
    },
    {
      title: "Total Webinars",
      value: dashboardStats.totalWebinars,
      description: "All webinars",
      icon: Video,
    },
    {
      title: "Amount Collected",
      value: `₹${dashboardStats.totalAmount.toLocaleString("en-IN")}`,
      description: "Total webinar revenue",
      icon: IndianRupee,
    },
    {
      title: "Completed Webinars",
      value: dashboardStats.completedWebinars,
      description: "Successfully completed",
      icon: CheckCircle,
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">

      {/* =====================================================
          HEADER
      ====================================================== */}

      <div className="mb-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
              Dashboard
            </h1>

            <p className="mt-1 text-sm text-gray-500">
              Overview of your webinars and student registrations.
            </p>
          </div>

          <button
            className="inline-flex items-center justify-center gap-2
            rounded-lg bg-black px-4 py-2.5 text-sm font-medium
            text-white hover:bg-gray-800 transition"
          >
            View Reports
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* =====================================================
          STAT CARDS
      ====================================================== */}

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="bg-white border border-gray-200 rounded-xl p-5
              hover:shadow-sm transition"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-500">
                    {stat.title}
                  </p>

                  <h2 className="mt-2 text-2xl font-bold text-gray-900">
                    {stat.value}
                  </h2>

                  <p className="mt-1 text-xs text-gray-400">
                    {stat.description}
                  </p>
                </div>

                <div className="w-10 h-10 rounded-lg bg-gray-100
                  flex items-center justify-center">
                  <Icon className="w-5 h-5 text-gray-700" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* =====================================================
          TABLE SECTION
      ====================================================== */}

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

        {/* =================================================
            RECENTLY ENROLLED STUDENTS
        ================================================== */}

        <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">

          {/* Table Header */}
          <div className="flex items-center justify-between px-5 py-4 border-b border-gray-200">
            <div>
              <h2 className="font-semibold text-gray-900">
                Recently Enrolled Students
              </h2>

              <p className="text-xs text-gray-500 mt-1">
                Latest student registrations
              </p>
            </div>

            <button className="text-sm font-medium text-gray-700 hover:text-black">
              View All
            </button>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-gray-100 bg-gray-50">
                  <th className="px-5 py-3 text-xs font-semibold text-gray-500 uppercase">
                    Student
                  </th>

                  <th className="px-5 py-3 text-xs font-semibold text-gray-500 uppercase">
                    Webinar
                  </th>

                  <th className="px-5 py-3 text-xs font-semibold text-gray-500 uppercase">
                    Amount
                  </th>

                  <th className="px-5 py-3 text-xs font-semibold text-gray-500 uppercase">
                    Status
                  </th>
                </tr>
              </thead>

              <tbody>
                {recentStudents.map((student) => (
                  <tr
                    key={student.id}
                    className="border-b border-gray-100 last:border-0 hover:bg-gray-50 transition"
                  >
                    {/* Student */}
                    <td className="px-5 py-4">
                      <div>
                        <p className="text-sm font-medium text-gray-900">
                          {student.name}
                        </p>

                        <p className="text-xs text-gray-500 mt-0.5">
                          {student.email}
                        </p>
                      </div>
                    </td>

                    {/* Webinar */}
                    <td className="px-5 py-4">
                      <p className="text-sm text-gray-700 max-w-[180px] truncate">
                        {student.webinar}
                      </p>

                      <p className="text-xs text-gray-400 mt-0.5">
                        {student.date}
                      </p>
                    </td>

                    {/* Amount */}
                    <td className="px-5 py-4">
                      <p className="text-sm font-medium text-gray-900">
                        ₹{student.amount.toLocaleString("en-IN")}
                      </p>
                    </td>

                    {/* Status */}
                    <td className="px-5 py-4">
                      <span className="inline-flex items-center rounded-full
                        bg-green-50 px-2.5 py-1 text-xs font-medium text-green-700">
                        {student.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* =================================================
            UPCOMING WEBINARS
        ================================================== */}

        <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">

          {/* Table Header */}
          <div className="flex items-center justify-between px-5 py-4 border-b border-gray-200">
            <div>
              <h2 className="font-semibold text-gray-900">
                Upcoming Webinars
              </h2>

              <p className="text-xs text-gray-500 mt-1">
                Your upcoming webinar schedule
              </p>
            </div>

            <button className="text-sm font-medium text-gray-700 hover:text-black">
              View All
            </button>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-gray-100 bg-gray-50">
                  <th className="px-5 py-3 text-xs font-semibold text-gray-500 uppercase">
                    Webinar
                  </th>

                  <th className="px-5 py-3 text-xs font-semibold text-gray-500 uppercase">
                    Date
                  </th>

                  <th className="px-5 py-3 text-xs font-semibold text-gray-500 uppercase">
                    Enrolled
                  </th>

                  <th className="px-5 py-3 text-xs font-semibold text-gray-500 uppercase">
                    Status
                  </th>
                </tr>
              </thead>

              <tbody>
                {upcomingWebinars.map((webinar) => (
                  <tr
                    key={webinar.id}
                    className="border-b border-gray-100 last:border-0 hover:bg-gray-50 transition"
                  >
                    {/* Webinar */}
                    <td className="px-5 py-4">
                      <div className="flex items-start gap-3">
                        <div className="w-9 h-9 rounded-lg bg-gray-100
                          flex items-center justify-center shrink-0">
                          <Video className="w-4 h-4 text-gray-600" />
                        </div>

                        <div>
                          <p className="text-sm font-medium text-gray-900 max-w-[190px]">
                            {webinar.title}
                          </p>

                          <p className="text-xs text-gray-400 mt-0.5">
                            {webinar.time}
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* Date */}
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <CalendarDays className="w-4 h-4 text-gray-400" />

                        <span className="text-sm text-gray-700">
                          {webinar.date}
                        </span>
                      </div>
                    </td>

                    {/* Enrolled */}
                    <td className="px-5 py-4">
                      <p className="text-sm font-medium text-gray-900">
                        {webinar.enrolled}
                        <span className="text-gray-400 font-normal">
                          {" "}
                          / {webinar.capacity}
                        </span>
                      </p>
                    </td>

                    {/* Status */}
                    <td className="px-5 py-4">
                      <span className={`inline-flex items-center rounded-full bg-blue-50 px-2.5 py-1 text-xs font-medium  ${webinar.status === "Completed" ? "text-gray-700" : "text-blue-700"}`}>
                        {webinar.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
