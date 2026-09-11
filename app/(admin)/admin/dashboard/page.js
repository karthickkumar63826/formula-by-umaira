"use client";

import { useEffect, useState } from "react";
import {
  Users,
  Video,
  IndianRupee,
  CheckCircle,
  CalendarDays,
} from "lucide-react";

const defaultStats = {
  totalStudents: 0,
  totalWebinars: 0,
  totalAmount: 0,
  completedWebinars: 0,
};

const formatCurrency = (amount) =>
  `₹${Number(amount || 0).toLocaleString("en-IN")}`;

const formatDate = (value) => {
  if (!value) return "—";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "—";

  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const formatTime = (value) => {
  if (!value) return "—";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "—";

  return date.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
  });
};

const getStatusBadge = (status) => {
  if (status === "Completed") {
    return "bg-gray-100 text-gray-700";
  }

  return "bg-blue-50 text-blue-700";
};

export default function DashboardPage() {
  const [dashboardStats, setDashboardStats] = useState(defaultStats);
  const [recentStudents, setRecentStudents] = useState([]);
  const [upcomingWebinars, setUpcomingWebinars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchDashboardData() {
      try {
        setLoading(true);
        setError("");

        const [webinarsResponse, registrationsResponse] = await Promise.all([
          fetch("/api/admin/webinars?limit=100"),
          fetch("/api/admin/registrations?limit=100"),
        ]);

        if (!webinarsResponse.ok || !registrationsResponse.ok) {
          throw new Error("Failed to load dashboard data");
        }

        const webinarsResult = await webinarsResponse.json();
        const registrationsResult = await registrationsResponse.json();

        if (!webinarsResult.success || !registrationsResult.success) {
          throw new Error("Failed to load dashboard data");
        }

        const webinars = Array.isArray(webinarsResult.data)
          ? webinarsResult.data
          : [];
        const registrations = Array.isArray(registrationsResult.data)
          ? registrationsResult.data
          : [];

        const webinarMap = new Map(
          webinars.map((webinar) => [webinar.id, webinar]),
        );

        const confirmedRegistrationsByWebinar = registrations.reduce(
          (acc, registration) => {
            if (registration.status === "CONFIRMED") {
              acc[registration.webinarId] =
                (acc[registration.webinarId] || 0) + 1;
            }

            return acc;
          },
          {},
        );

        const totalAmount = webinars.reduce((sum, webinar) => {
          const confirmedCount =
            confirmedRegistrationsByWebinar[webinar.id] || 0;
          const price = Number(webinar.price || 0);

          return sum + confirmedCount * price;
        }, 0);

        const recent = [...registrations]
          .sort(
            (a, b) =>
              new Date(b.createdAt || b.updatedAt || 0) -
              new Date(a.createdAt || a.updatedAt || 0),
          )
          .slice(0, 5)
          .map((student) => {
            const webinar = webinarMap.get(student.webinarId);

            return {
              id: student.id,
              name: student.fullName,
              email: student.whatsappNumber,
              webinar: webinar?.title || "Unknown Webinar",
              date: formatDate(student.createdAt),
              amount: Number(webinar?.price || 0),
              status:
                student.status === "CONFIRMED" ? "Confirmed" : student.status,
            };
          });

        const upcoming = webinars
          .filter(
            (webinar) =>
              webinar.status === "PUBLISHED" || webinar.status === "DRAFT",
          )
          .map((webinar) => {
            const startDate = new Date(webinar.startAt);
            const isCompleted =
              webinar.status === "COMPLETED" || startDate < new Date();

            return {
              id: webinar.id,
              title: webinar.title,
              date: formatDate(webinar.startAt),
              time: formatTime(webinar.startAt),
              enrolled: confirmedRegistrationsByWebinar[webinar.id] || 0,
              capacity: webinar.seatLimit || 0,
              status: isCompleted ? "Completed" : "Upcoming",
            };
          })
          .sort((a, b) => new Date(a.date) - new Date(b.date))
          .slice(0, 5);

        setDashboardStats({
          totalStudents: registrations.length,
          totalWebinars: webinars.length,
          totalAmount,
          completedWebinars: webinars.filter(
            (webinar) => webinar.status === "COMPLETED",
          ).length,
        });

        setRecentStudents(recent);
        setUpcomingWebinars(upcoming);
      } catch (fetchError) {
        console.error(fetchError);
        setError("Failed to load dashboard details. Please try again.");
      } finally {
        setLoading(false);
      }
    }

    fetchDashboardData();
  }, []);

  const stats = [
    {
      title: "Total Learners",
      value: dashboardStats.totalStudents,
      description: "Learners enrolled",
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
      value: formatCurrency(dashboardStats.totalAmount),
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
    <div className="min-h-screen py-4">
      {error ? (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      ) : null}

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="bg-white border border-gray-200 rounded-xl p-5 hover:shadow-sm transition"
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

                <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center">
                  <Icon className="w-5 h-5 text-gray-700" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-gray-200">
            <div>
              <h2 className="font-semibold text-gray-900">
                Recently Joined Learners
              </h2>
              <p className="text-xs text-gray-500 mt-1">
                Latest learner registrations
              </p>
            </div>

            <button className="text-sm font-medium text-gray-700 hover:text-black">
              View All
            </button>
          </div>

          <div className="overflow-x-auto">
            {loading ? (
              <div className="p-5 text-sm text-gray-500">
                Loading registrations...
              </div>
            ) : recentStudents.length ? (
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-gray-100 bg-gray-50">
                    <th className="px-5 py-3 text-xs font-semibold text-gray-500 uppercase">
                      Learner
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

                      <td className="px-5 py-4">
                        <p className="text-sm text-gray-700 max-w-45 truncate">
                          {student.webinar}
                        </p>
                        <p className="text-xs text-gray-400 mt-0.5">
                          {student.date}
                        </p>
                      </td>

                      <td className="px-5 py-4">
                        <p className="text-sm font-medium text-gray-900">
                          {formatCurrency(student.amount)}
                        </p>
                      </td>

                      <td className="px-5 py-4">
                        <span className="inline-flex items-center rounded-full bg-green-50 px-2.5 py-1 text-xs font-medium text-green-700">
                          {student.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <div className="p-5 text-sm text-gray-500">
                No registrations found yet.
              </div>
            )}
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-gray-200">
            <div>
              <h2 className="font-semibold text-gray-900">Upcoming Webinars</h2>
              <p className="text-xs text-gray-500 mt-1">
                Your upcoming webinar schedule
              </p>
            </div>

            <button className="text-sm font-medium text-gray-700 hover:text-black">
              View All
            </button>
          </div>

          <div className="overflow-x-auto">
            {loading ? (
              <div className="p-5 text-sm text-gray-500">
                Loading webinars...
              </div>
            ) : upcomingWebinars.length ? (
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
                      <td className="px-5 py-4">
                        <div className="flex items-start gap-3">
                          <div className="w-9 h-9 rounded-lg bg-gray-100 flex items-center justify-center shrink-0">
                            <Video className="w-4 h-4 text-gray-600" />
                          </div>

                          <div>
                            <p className="text-sm font-medium text-gray-900 max-w-47.5">
                              {webinar.title}
                            </p>
                            <p className="text-xs text-gray-400 mt-0.5">
                              {webinar.time}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2">
                          <CalendarDays className="w-4 h-4 text-gray-400" />
                          <span className="text-sm text-gray-700">
                            {webinar.date}
                          </span>
                        </div>
                      </td>

                      <td className="px-5 py-4">
                        <p className="text-sm font-medium text-gray-900">
                          {webinar.enrolled}
                          <span className="text-gray-400 font-normal">
                            {" "}
                            / {webinar.capacity || 0}
                          </span>
                        </p>
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`inline-flex items-center rounded-full bg-blue-50 px-2.5 py-1 text-xs font-medium ${getStatusBadge(webinar.status)}`}
                        >
                          {webinar.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <div className="p-5 text-sm text-gray-500">
                No webinars available.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
