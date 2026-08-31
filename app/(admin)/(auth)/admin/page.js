"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";

export default function AdminLoginPage() {
  const router = useRouter();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...form,
        }),
      });

      const data = await res.json();

      setLoading(false);

      if (!res.ok) {
        return toast.error(data.message || "Invalid email or password");
      }
      toast.success("Login successfull!");
      router.push("/admin/dashboard");
    } catch (error) {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-white flex">
      {/* =====================================================
          LEFT SIDE - IMAGE
      ====================================================== */}
      <div className="hidden lg:block lg:w-1/2 relative overflow-hidden">
        <img
          src="/siteimages/fbuimage.jpeg"
          alt="Admin Dashboard"
          className="absolute inset-0 w-full h-full object-cover"
        />
      </div>

      {/* =====================================================
          RIGHT SIDE - LOGIN
      ====================================================== */}
      <div className="w-full lg:w-1/2 flex items-center justify-center px-6 sm:px-10 lg:px-16 xl:px-24 py-10">
        <div className="w-full max-w-md">

          {/* Logo */}
          <div className="mb-2 mb-md-10">
            <img src="/siteimages/fbuimagelogo.png" alt="fbu" className="h-30 w-auto m-auto object-contain" />
          </div>

          {/* Header */}
          <div className="mb-8">
            <p className="text-sm font-medium text-gray-500 mb-2">
              Welcome back
            </p>

            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">
              Sign in to your account
            </h1>

            <p className="mt-3 text-gray-500">
              Enter your credentials to access the admin dashboard.
            </p>
          </div>

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-semibold text-gray-700 mb-2"
              >
                Email address
              </label>

              <input
                id="email"
                type="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={(e) =>
                  setForm({
                    ...form,
                    email: e.target.value,
                  })
                }
                className="w-full h-12 px-4 rounded-xl border border-gray-300
                bg-white text-gray-900 placeholder-gray-400
                focus:outline-none focus:ring-2 focus:ring-black/10
                focus:border-black transition"
                required
              />
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="password"
                className="block text-sm font-semibold text-gray-700 mb-2"
              >
                Password
              </label>

              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={form.password}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      password: e.target.value,
                    })
                  }
                  className="w-full h-12 px-4 pr-12 rounded-xl border border-gray-300
                  bg-white text-gray-900 placeholder-gray-400
                  focus:outline-none focus:ring-2 focus:ring-black/10
                  focus:border-black transition"
                  required
                />

                {/* Show / Hide Password */}
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2
                  p-2 text-gray-400 hover:text-gray-700 transition cursor-pointer"
                  aria-label={
                    showPassword
                      ? "Hide password"
                      : "Show password"
                  }
                >
                  {showPassword ? (
                    /* Eye Off */
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M3 3l18 18M10.58 10.58a2 2 0 102.83 2.83M9.88 4.24A9.77 9.77 0 0112 4c5.23 0 8.92 3.88 10 8a11.76 11.76 0 01-2.04 4.29M6.23 6.23C4.6 7.48 3.44 9.28 2 12c1.08 4.12 4.77 8 10 8a9.77 9.77 0 004.12-.88"
                      />
                    </svg>
                  ) : (
                    /* Eye */
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"
                      />

                      <circle
                        cx="12"
                        cy="12"
                        r="3"
                      />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            {/* Remember + Forgot Password */}
            {/* <div className="flex items-center justify-end">
              <button
                type="button"
                onClick={() => router.push("/admin/forgot-password")}
                className="text-sm font-semibold text-gray-900
                hover:underline"
              >
                Forgot password?
              </button>
            </div> */}

            {/* Login Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full h-12 rounded-xl bg-black text-white
              font-semibold hover:bg-gray-800
              focus:outline-none focus:ring-2 focus:ring-black
              focus:ring-offset-2
              disabled:opacity-50 disabled:cursor-not-allowed
              transition-all duration-200 cursor-pointer"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg
                    className="w-5 h-5 animate-spin"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />

                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                    />
                  </svg>

                  Signing in...
                </span>
              ) : (
                "Sign in"
              )}
            </button>
          </form>

          {/* Security Note */}
          <div className="mt-8 flex items-center justify-center gap-2 text-xs text-gray-400">
            <svg
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 3l7 4v5c0 4.5-3 7.8-7 9-4-1.2-7-4.5-7-9V7l7-4z"
              />
            </svg>

            <span>Your connection is secure</span>
          </div>

          {/* Footer */}
          <p className="text-center text-xs text-gray-400 mt-6">
            © {new Date().getFullYear()} Admin Panel. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
}
