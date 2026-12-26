"use client";

import { useState } from "react";
import HomeNavbar from "@/components/HomeNavbar";
import FormulaFooter from "@/components/FormulaFooter";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MessageSquare,
  FlaskConical,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";

const HELP_TOPICS = [
  "Workshop registration",
  "Upcoming masterclasses",
  "Cosmetic formulation courses",
  "Formulation book purchases",
  "Educational kit enquiries",
  "Order and delivery updates",
  "Payment confirmation",
  "GST invoice requests",
  "Certificate-related enquiries",
  "International student registration",
  "Refund and cancellation requests",
  "Business and educational collaborations",
  "Privacy-related enquiries",
];

const COMPANY_INFO = [
  ["Brand Name", "Formula By Umaira"],
  ["Owned and Operated By", "Honey N Beaute (OPC) Pvt Ltd"],
  ["GST Registered Legal Name", "HONEYNBAUTE (OPC) PRIVATE LIMITED"],
  ["GSTIN", "[Insert GST Registration Number]"],
  ["Corporate Identification Number (CIN)", "[Insert CIN]"],
  [
    "Registered Office Address",
    "[Insert complete registered office address with PIN code]",
  ],
  ["Country", "India"],
];

export default function ContactPage() {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    enquiry: "",
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError("");
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to submit");
      setSuccess(true);
      setForm({ fullName: "", email: "", phone: "", enquiry: "" });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-white">
      <HomeNavbar />

      {/* Header */}
      <div className="relative isolate overflow-hidden bg-[#101b20] px-5 py-14 sm:px-8 sm:py-20">
        <div
          className="absolute inset-0 opacity-[0.18]"
          style={{
            backgroundImage: "radial-gradient(#77d2df 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />
        <div className="relative z-10 mx-auto max-w-6xl">
          <p className="inline-flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[0.25em] text-[#77d2df]">
            <span className="h-px w-6 bg-[#77d2df]" />
            Formula By Umaira
          </p>
          <h1 className="mt-4 text-3xl font-black leading-tight tracking-[-0.04em] text-white sm:text-4xl lg:text-5xl">
            Contact Us
          </h1>
          <p className="mt-3 text-sm italic text-[#77d2df]">
            Explore the Science. Create with Care.
          </p>
          <p className="mt-4 max-w-xl text-sm leading-7 text-white/60">
            Have questions about cosmetic formulation, upcoming workshops,
            masterclasses, formulation books or your existing order? Our team is
            here to assist you throughout your learning journey.
          </p>
        </div>
      </div>

      <main className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Left: info */}
          <div className="space-y-8">
            {/* Get in touch */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <p className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#086473]">
                Get in Touch
              </p>
              <h2 className="mt-3 text-2xl font-black tracking-[-0.03em] text-[#101b20]">
                We&apos;re here to help.
              </h2>
              <div className="mt-6 space-y-4">
                {[
                  {
                    icon: Phone,
                    label: "Customer Support",
                    value: "+91 63798 71054",
                    href: "tel:+916379871054",
                  },
                  {
                    icon: MessageSquare,
                    label: "WhatsApp Support",
                    value: "+91 88870 88872",
                    href: "https://wa.me/918887088872",
                  },
                  {
                    icon: Mail,
                    label: "Email Address",
                    value: "formulabyumaira@gmail.com",
                    href: "mailto:formulabyumaira@gmail.com",
                  },
                ].map(({ icon: Icon, label, value, href }) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    className="group flex items-center gap-4 rounded-2xl border border-[#77d2df]/20 bg-[#f8fefe] px-5 py-4 transition hover:border-[#086473]/30 hover:shadow-sm"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#086473] text-white">
                      <Icon size={17} />
                    </span>
                    <div>
                      <p className="text-[10px] font-extrabold uppercase tracking-widest text-[#40565d]">
                        {label}
                      </p>
                      <p className="mt-0.5 text-sm font-bold text-[#101b20]">
                        {value}
                      </p>
                    </div>
                    <ArrowUpRight
                      size={14}
                      className="ml-auto text-[#086473] opacity-0 transition group-hover:opacity-100"
                    />
                  </a>
                ))}
              </div>
            </motion.div>

            {/* How can we help */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <p className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#086473]">
                How Can We Help You?
              </p>
              <p className="mt-2 text-sm text-[#40565d]">
                Contact our team for assistance with:
              </p>
              <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {HELP_TOPICS.map((topic) => (
                  <li
                    key={topic}
                    className="flex items-start gap-2 text-sm text-[#40565d]"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#77d2df]" />
                    {topic}
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Founder */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="rounded-2xl border border-[#77d2df]/20 bg-[#f8fefe] p-6"
            >
              <p className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#086473]">
                Meet Our Founder
              </p>
              <div className="mt-4 flex items-center gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-[#e7f9f9]">
                  <img
                    src="/siteimages/umaira/umaira1.jpg"
                    alt="Umaira Habib"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div>
                  <p className="font-black text-[#101b20]">Umaira Habib</p>
                  <p className="mt-0.5 text-xs text-[#40565d]">
                    Cosmetic Chemist | Skincare &amp; Haircare Formulator |
                    Founder
                  </p>
                </div>
              </div>
              <p className="mt-4 text-sm leading-7 text-[#40565d]">
                Formula By Umaira is an educational initiative dedicated to
                making cosmetic science and practical formulation knowledge
                accessible to aspiring formulators and entrepreneurs.
              </p>
            </motion.div>

            {/* Notice */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="rounded-2xl border border-amber-200 bg-amber-50 p-5"
            >
              <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-amber-700">
                Important Notice
              </p>
              <p className="mt-2 text-sm leading-6 text-amber-800">
                Please use only our official communication channels for
                registrations, purchases and payment-related enquiries. Our team
                will never ask you to share your banking password, UPI PIN or
                payment OTP.
              </p>
            </motion.div>
          </div>

          {/* Right: form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.05 }}
            className="lg:sticky lg:top-24 lg:self-start"
          >
            <div className="rounded-3xl border border-[#77d2df]/20 bg-white p-7 shadow-sm sm:p-8">
              <div className="mb-6 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#086473] text-white">
                  <FlaskConical size={18} />
                </span>
                <div>
                  <p className="font-black text-[#101b20]">Send us a message</p>
                  <p className="text-xs text-[#40565d]">
                    We&apos;ll get back to you shortly.
                  </p>
                </div>
              </div>

              {success ? (
                <div className="flex flex-col items-center gap-4 py-10 text-center">
                  <CheckCircle2 className="h-12 w-12 text-[#086473]" />
                  <p className="text-lg font-black text-[#101b20]">
                    Message received!
                  </p>
                  <p className="max-w-xs text-sm text-[#40565d]">
                    Thank you for reaching out. Our team will contact you
                    shortly.
                  </p>
                  <button
                    onClick={() => setSuccess(false)}
                    className="mt-2 rounded-xl border border-[#086473]/30 px-5 py-2.5 text-sm font-bold text-[#086473] hover:bg-[#f8fefe]"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {[
                    {
                      name: "fullName",
                      label: "Full Name",
                      type: "text",
                      placeholder: "Your full name",
                    },
                    {
                      name: "email",
                      label: "Email Address",
                      type: "email",
                      placeholder: "your@email.com",
                    },
                    {
                      name: "phone",
                      label: "Phone Number",
                      type: "tel",
                      placeholder: "+91 XXXXX XXXXX",
                    },
                  ].map(({ name, label, type, placeholder }) => (
                    <div key={name}>
                      <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-[#40565d]">
                        {label}
                      </label>
                      <input
                        type={type}
                        name={name}
                        value={form[name]}
                        onChange={handleChange}
                        placeholder={placeholder}
                        required
                        className="h-11 w-full rounded-xl border border-[#77d2df]/30 bg-[#f8fefe] px-4 text-sm text-[#101b20] outline-none placeholder:text-[#40565d]/40 focus:border-[#086473] focus:ring-1 focus:ring-[#086473]/20"
                      />
                    </div>
                  ))}

                  <div>
                    <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-[#40565d]">
                      Your Enquiry
                    </label>
                    <textarea
                      name="enquiry"
                      value={form.enquiry}
                      onChange={handleChange}
                      placeholder="Tell us how we can help you..."
                      required
                      rows={5}
                      className="w-full resize-none rounded-xl border border-[#77d2df]/30 bg-[#f8fefe] px-4 py-3 text-sm text-[#101b20] outline-none placeholder:text-[#40565d]/40 focus:border-[#086473] focus:ring-1 focus:ring-[#086473]/20"
                    />
                  </div>

                  {error && (
                    <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="group flex w-full items-center justify-center gap-3 rounded-2xl bg-[#086473] px-6 py-4 text-sm font-black text-white shadow-lg shadow-[#086473]/20 transition hover:-translate-y-0.5 hover:shadow-xl disabled:opacity-60"
                  >
                    {loading ? "Sending..." : "Send Message"}
                    {!loading && (
                      <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/15 transition group-hover:rotate-45">
                        <ArrowUpRight size={16} />
                      </span>
                    )}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </main>

      <div className="border-t border-[#77d2df]/20 bg-[#101b20] px-5 py-8 text-center">
        <p className="text-sm font-black text-white">Formula By Umaira</p>
        <p className="mt-1 text-xs italic text-[#77d2df]">
          Explore the Science. Create with Care.
        </p>
        <p className="mt-3 text-xs text-white/40">
          © 2026 Honey N Beaute (OPC) Pvt Ltd. All Rights Reserved.
        </p>
      </div>

      <FormulaFooter />
    </div>
  );
}
