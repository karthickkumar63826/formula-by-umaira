"use client";

import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowRight, Check, LoaderCircle, ShieldCheck, X } from "lucide-react";

const GOAL_OPTIONS = [
  "Build practical skills",
  "Start a new project",
  "Grow my career",
  "Explore the topic",
];

const INITIAL_FORM = {
  fullName: "",
  mobileNumber: "",
  whatsappNumber: "",
  email: "",
  deliveryAddress: "",
  city: "",
  state: "",
  postalCode: "",
  experienceLevel: "",
  goals: [],
};

function RegistrationField({
  label,
  name,
  value,
  onChange,
  type = "text",
  required = true,
  autoComplete,
  placeholder,
  inputMode,
  maxLength,
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="mb-2 block text-[15px] font-medium text-[var(--webinar-text)]"
      >
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        value={value}
        onChange={onChange}
        autoComplete={autoComplete}
        placeholder={placeholder}
        inputMode={inputMode}
        maxLength={maxLength}
        className="h-12 w-full rounded-xl border border-[var(--webinar-border)] bg-[var(--webinar-surface)] px-3.5 text-sm text-[var(--webinar-text)] outline-none transition placeholder:text-[var(--webinar-muted-text)] focus:border-[var(--webinar-secondary)] focus:ring-2 focus:ring-[var(--webinar-secondary)]/10"
      />
    </div>
  );
}

function formatPrice(price) {
  const value = Number(price);

  if (!Number.isFinite(value) || value <= 0) {
    return "Free";
  }

  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);
}

export default function RegistrationModal({
  slug,
  onClose,
  themeVariables,
  price,
  startAt,
}) {
  const [mounted, setMounted] = useState(false);

  const [form, setForm] = useState(INITIAL_FORM);
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  /*
   * -------------------------------------------------------
   * MOUNT
   * -------------------------------------------------------
   */

  useEffect(() => {
    setMounted(true);

    return () => {
      setMounted(false);
    };
  }, []);

  /*
   * -------------------------------------------------------
   * PREVENT BACKGROUND SCROLL
   * -------------------------------------------------------
   */

  useEffect(() => {
    if (!mounted) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [mounted]);

  /*
   * -------------------------------------------------------
   * ESCAPE
   * -------------------------------------------------------
   */

  useEffect(() => {
    if (!mounted) return;

    const handleKeyDown = (event) => {
      if (event.key !== "Escape") return;

      if (status === "submitting" || status === "initiating_payment") {
        return;
      }

      onClose();
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mounted, onClose, status]);

  /*
   * -------------------------------------------------------
   * VALUES
   * -------------------------------------------------------
   */

  const isFree = !price || Number(price) <= 0;

  const formattedPrice = useMemo(() => formatPrice(price), [price]);

  const isSubmitting =
    status === "submitting" || status === "initiating_payment";

  /*
   * -------------------------------------------------------
   * FORM HANDLERS
   * -------------------------------------------------------
   */

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((current) => ({
      ...current,
      [name]: value,
    }));

    if (error) {
      setError("");
    }
  }

  function toggleGoal(goal) {
    setForm((current) => {
      const exists = current.goals.includes(goal);

      return {
        ...current,
        goals: exists
          ? current.goals.filter((item) => item !== goal)
          : [...current.goals, goal],
      };
    });

    if (error) {
      setError("");
    }
  }

  /*
   * -------------------------------------------------------
   * SUBMIT
   * -------------------------------------------------------
   */

  async function handleSubmit(event) {
    event.preventDefault();

    if (isSubmitting) return;

    setStatus("submitting");
    setError("");

    try {
      /*
       * Register user
       */
      const regRes = await fetch("/api/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...form,
          whatsappNumber: form.whatsappNumber || form.mobileNumber,
          slug,
        }),
      });

      const regData = await regRes.json();

      if (!regRes.ok) {
        throw new Error(regData.message || "Registration failed");
      }

      const registrationId = regData.data?.id;

      if (!registrationId) {
        throw new Error("Registration ID was not returned.");
      }

      /*
       * Free webinar
       */
      if (isFree) {
        setStatus("success");
        return;
      }

      /*
       * Create Razorpay order
       */
      setStatus("initiating_payment");

      const payRes = await fetch("/api/payment/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ registrationId }),
      });

      const payData = await payRes.json();

      if (!payRes.ok) {
        throw new Error(payData.message || "Payment initiation failed");
      }

      const { razorpayOrderId, keyId, amount, currency } = payData.data;

      if (!razorpayOrderId || !keyId) {
        throw new Error("Invalid payment response.");
      }

      await new Promise((resolve, reject) => {
        const script = document.createElement("script");
        script.src = "https://checkout.razorpay.com/v1/checkout.js";
        script.onload = () => {
          let razorpayCheckout;
          const options = {
            key: keyId,
            amount: Math.round(Number(amount) * 100),
            currency: currency || "INR",
            order_id: razorpayOrderId,
            name: "Formula by Umaira",
            description: "Webinar Registration",
            theme: { color: "#173D31" },
            handler: () => {
              razorpayCheckout?.close();
              onClose();
            },
            modal: {
              ondismiss: () => reject(new Error("Payment cancelled")),
            },
          };
          razorpayCheckout = new window.Razorpay(options);
          razorpayCheckout.open();
          resolve();
        };
        script.onerror = () => reject(new Error("Failed to load payment SDK"));
        document.body.appendChild(script);
      });
    } catch (submitError) {
      console.error("Registration error:", submitError);

      setError(
        submitError?.message || "Something went wrong. Please try again.",
      );

      setStatus("idle");
    }
  }

  /*
   * -------------------------------------------------------
   * HYDRATION
   * -------------------------------------------------------
   */

  if (!mounted) {
    return null;
  }

  /*
   * -------------------------------------------------------
   * MODAL
   * -------------------------------------------------------
   */

  return createPortal(
    <div
      className="
        fixed
        inset-0
        z-[60]
        flex
        items-center
        justify-center
        bg-black/55
        p-4
        sm:p-6
      "
      style={themeVariables}
      role="dialog"
      aria-modal="true"
      aria-labelledby="registration-title"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !isSubmitting) {
          onClose();
        }
      }}
    >
      <div
        className="
          relative
          flex
          w-full
      max-w-3xl
      max-h-[92vh]
          flex-col
          overflow-hidden
          border
          border-[var(--webinar-border)]
          bg-[var(--webinar-surface)]
          shadow-[0_24px_80px_rgba(0,0,0,0.22)]
          sm:max-h-[calc(100vh-48px)]
          rounded-3xl
        "
        onMouseDown={(event) => {
          event.stopPropagation();
        }}
      >
        {/* =====================================================
            CLOSE
        ===================================================== */}

        <button
          type="button"
          onClick={onClose}
          disabled={isSubmitting}
          aria-label="Close registration form"
          className="
            absolute
            right-4
            top-4
            z-20
            flex
            h-8
            w-8
            items-center
            justify-center
            rounded-md
            text-[var(--webinar-muted-text)]
            transition-colors
            hover:bg-[var(--webinar-surface-alt)]
            hover:text-[var(--webinar-text)]
            disabled:pointer-events-none
            disabled:opacity-40
          "
        >
          <X className="h-4 w-4" />
        </button>

        {/* =====================================================
            SUCCESS
        ===================================================== */}

        {status === "success" ? (
          <div className="px-6 py-12 text-center sm:px-10">
            <div
              className="
                mx-auto
                flex
                h-16
                w-16
                items-center
                justify-center
                rounded-full
                bg-[var(--webinar-primary)]
                text-white
              "
            >
              <Check className="h-7 w-7" strokeWidth={2.5} />
            </div>

            <h2
              id="registration-title"
              className="
                mt-6
                text-[25px]
                font-semibold
                tracking-[-0.025em]
                text-[var(--webinar-text)]
              "
            >
              You&apos;re registered
            </h2>

            <p
              className="
                mx-auto
                mt-3
                max-w-[360px]
                text-sm
                leading-6
                text-[var(--webinar-muted-text)]
              "
            >
              Your registration is confirmed. We&apos;ll share the webinar
              details and updates with you.
            </p>

            <button
              type="button"
              onClick={onClose}
              className="
                mt-7
                rounded-lg
                bg-[var(--webinar-primary)]
                px-7
                py-3
                text-sm
                font-semibold
                text-white
                transition
                hover:opacity-90
              "
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex min-h-0 flex-col">
            {/* =================================================
                HEADER
            ================================================= */}

            <div
              className="
                shrink-0
                border-b
                border-[var(--webinar-border)]
                px-5
                py-6
                pr-14
                sm:px-7
              "
            >
              <p
                className="
                  text-[11px]
                  font-semibold
                  uppercase
                  tracking-[0.08em]
                  text-[var(--webinar-primary)]
                "
              >
                Webinar registration
              </p>

              <h2
                id="registration-title"
                className="
                  mt-1.5
                  text-[24px]
                  font-semibold
                  tracking-[-0.03em]
                  text-[var(--webinar-text)]
                "
              >
                Reserve your spot
              </h2>

              <p
                className="
                  mt-1.5
                  text-sm
                  leading-5
                  text-[var(--webinar-muted-text)]
                "
              >
                Enter your details below to complete your registration.
              </p>
            </div>

            <div
              className="
                min-h-0
                flex-1
                overflow-y-auto
                px-5
                py-6
                sm:px-7
              "
            >
              <div className="space-y-5">
                <div>
                  <label
                    htmlFor="fullName"
                    className="
                      mb-2
                      block
                      text-[15px]
                      font-medium
                      text-[var(--webinar-text)]
                    "
                  >
                    Full name
                  </label>

                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    required
                    value={form.fullName}
                    onChange={handleChange}
                    maxLength={150}
                    autoComplete="name"
                    placeholder="Enter your full name"
                    className="
                      h-12
                      w-full
                      rounded-xl
                      border
                      border-[var(--webinar-border)]
                      bg-[var(--webinar-surface)]
                      px-3.5
                      text-sm
                      text-[var(--webinar-text)]
                      outline-none
                      transition
                      placeholder:text-[var(--webinar-muted-text)]
                      focus:border-[var(--webinar-secondary)]
                      focus:ring-2
                      focus:ring-[var(--webinar-secondary)]/10
                    "
                  />
                </div>

                <div>
                  <label
                    htmlFor="mobileNumber"
                    className="
                      mb-2
                      block
                      text-[15px]
                      font-medium
                      text-[var(--webinar-text)]
                    "
                  >
                    Mobile number
                  </label>

                  <div className="flex">
                    <div
                      className="
                        flex
                        h-12
                        items-center
                        rounded-l-xl
                        border
                        border-r-0
                        border-[var(--webinar-border)]
                        bg-[var(--webinar-surface-alt)]
                        px-3.5
                        text-sm
                        font-medium
                        text-[var(--webinar-muted-text)]
                      "
                    >
                      +91
                    </div>

                    <input
                      id="mobileNumber"
                      name="mobileNumber"
                      type="tel"
                      required
                      value={form.mobileNumber}
                      onChange={handleChange}
                      maxLength={20}
                      inputMode="tel"
                      autoComplete="tel"
                      placeholder="98765 43210"
                      className="
                        h-12
                        min-w-0
                        flex-1
                        rounded-r-xl
                        border
                        border-[var(--webinar-border)]
                        bg-[var(--webinar-surface)]
                        px-3.5
                        text-sm
                        text-[var(--webinar-text)]
                        outline-none
                        transition
                        placeholder:text-[var(--webinar-muted-text)]
                        focus:border-[var(--webinar-secondary)]
                        focus:ring-2
                        focus:ring-[var(--webinar-secondary)]/10
                      "
                    />
                  </div>
                </div>

                <RegistrationField
                  label="WhatsApp number (if different)"
                  name="whatsappNumber"
                  value={form.whatsappNumber}
                  onChange={handleChange}
                  type="tel"
                  required={false}
                  autoComplete="tel-national"
                  placeholder="Leave blank if same as mobile"
                />
                <RegistrationField
                  label="Email address"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                />
                <div>
                  <label
                    htmlFor="deliveryAddress"
                    className="mb-2 block text-[13px] font-medium text-[var(--webinar-text)]"
                  >
                    Complete delivery address
                  </label>
                  <textarea
                    id="deliveryAddress"
                    name="deliveryAddress"
                    required
                    value={form.deliveryAddress}
                    onChange={handleChange}
                    autoComplete="street-address"
                    rows={3}
                    placeholder="House / flat, street, area, landmark"
                    className="w-full resize-y rounded-xl border border-[var(--webinar-border)] bg-[var(--webinar-surface)] px-3.5 py-3 text-sm text-[var(--webinar-text)] outline-none transition placeholder:text-[var(--webinar-muted-text)] focus:border-[var(--webinar-secondary)] focus:ring-2 focus:ring-[var(--webinar-secondary)]/10"
                  />
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <RegistrationField
                    label="City"
                    name="city"
                    value={form.city}
                    onChange={handleChange}
                    autoComplete="address-level2"
                  />
                  <RegistrationField
                    label="State"
                    name="state"
                    value={form.state}
                    onChange={handleChange}
                    autoComplete="address-level1"
                  />
                  <RegistrationField
                    label="PIN code"
                    name="postalCode"
                    value={form.postalCode}
                    onChange={handleChange}
                    autoComplete="postal-code"
                    inputMode="numeric"
                    maxLength={6}
                  />
                </div>

                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <label
                      htmlFor="experienceLevel"
                      className="
                        text-[15px]
                        font-medium
                        text-[var(--webinar-text)]
                      "
                    >
                      Experience level
                    </label>

                    <span
                      className="
                        text-[11px]
                        text-[var(--webinar-muted-text)]
                      "
                    >
                      Optional
                    </span>
                  </div>

                  <input
                    id="experienceLevel"
                    name="experienceLevel"
                    type="text"
                    value={form.experienceLevel}
                    onChange={handleChange}
                    maxLength={100}
                    placeholder="e.g. Beginner, intermediate"
                    className="
                      h-12
                      w-full
                      rounded-xl
                      border
                      border-[var(--webinar-border)]
                      bg-[var(--webinar-surface)]
                      px-3.5
                      text-sm
                      text-[var(--webinar-text)]
                      outline-none
                      transition
                      placeholder:text-[var(--webinar-muted-text)]
                      focus:border-[var(--webinar-secondary)]
                      focus:ring-2
                      focus:ring-[var(--webinar-secondary)]/10
                    "
                  />
                </div>

                <fieldset>
                  <div className="mb-2.5">
                    <div className="flex items-center justify-between">
                      <legend
                        className="
                          text-[15px]
                          font-medium
                          text-[var(--webinar-text)]
                        "
                      >
                        What do you want to achieve?
                      </legend>

                      <span
                        className="
                          text-[11px]
                          text-[var(--webinar-muted-text)]
                        "
                      >
                        Optional
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {GOAL_OPTIONS.map((goal) => {
                      const selected = form.goals.includes(goal);

                      return (
                        <label
                          key={goal}
                          className={`
                            flex
                            min-h-[46px]
                            cursor-pointer
                            items-center
                            gap-3
                            rounded-xl
                            border
                            px-3.5
                            py-2.5
                            text-sm
                            transition
                            ${
                              selected
                                ? `
                                  border-[var(--webinar-secondary)]
                                  bg-[var(--webinar-secondary)]/5
                                  text-[var(--webinar-text)]
                                `
                                : `
                                  border-[var(--webinar-border)]
                                  bg-[var(--webinar-surface)]
                                  text-[var(--webinar-muted-text)]
                                  hover:bg-[var(--webinar-surface-alt)]
                                `
                            }
                          `}
                        >
                          <input
                            type="checkbox"
                            checked={selected}
                            onChange={() => toggleGoal(goal)}
                            className="
                              h-4
                              w-4
                              shrink-0
                              accent-[var(--webinar-secondary)]
                            "
                          />

                          <span className="leading-5">{goal}</span>
                        </label>
                      );
                    })}
                  </div>
                </fieldset>

                {error && (
                  <div
                    role="alert"
                    className="
                      rounded-xl
                      border
                      border-red-200
                      bg-red-50
                      px-3.5
                      py-3
                      text-sm
                      leading-5
                      text-red-700
                    "
                  >
                    {error}
                  </div>
                )}
              </div>
            </div>

            <div
              className="
                shrink-0
                border-t
                border-[var(--webinar-border)]
                bg-[var(--webinar-surface)]
                px-5
                py-4
                sm:px-7
              "
            >
              <button
                type="submit"
                disabled={isSubmitting}
                className="
                  flex
                  h-12
                  w-full
                  items-center
                  justify-center
                  gap-2
                  rounded-xl
                  bg-[var(--webinar-primary)]
                  px-5
                  text-sm
                  font-semibold
                  text-white
                  transition
                  hover:opacity-90
                  active:scale-[0.99]
                  disabled:cursor-not-allowed
                  disabled:opacity-60
                "
              >
                {isSubmitting ? (
                  <>
                    <LoaderCircle className="h-4 w-4 animate-spin" />

                    <span>
                      {status === "submitting"
                        ? "Registering..."
                        : "Starting payment..."}
                    </span>
                  </>
                ) : (
                  <>
                    <span>
                      {isFree ? "Complete registration" : "Continue to payment"}
                    </span>

                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </button>

              <div
                className="
                  mt-3
                  flex
                  items-center
                  justify-center
                  gap-1.5
                "
              >
                <ShieldCheck
                  className="
                    h-3.5
                    w-3.5
                    text-[var(--webinar-muted-text)]
                  "
                />

                <span
                  className="
                    text-[11px]
                    text-[var(--webinar-muted-text)]
                  "
                >
                  {isFree
                    ? "Your information is kept private"
                    : "Secure payment powered by Razorpay"}
                </span>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>,
    document.body,
  );
}
