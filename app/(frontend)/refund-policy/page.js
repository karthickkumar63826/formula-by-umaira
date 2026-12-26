import HomeNavbar from "@/components/HomeNavbar";
import FormulaFooter from "@/components/FormulaFooter";

export const metadata = {
  title: "Refund and Cancellation Policy | Formula by Umaira",
  description:
    "Refund and Cancellation Policy for Formula By Umaira, owned and operated by Honey N Beaute (OPC) Pvt Ltd.",
};

const SECTIONS = [
  {
    number: "1",
    title: "Online Workshops and Masterclasses",
    content: [
      "Workshop registrations reserve a seat for the registered participant and may involve advance preparation of educational resources and formulation materials.",
      "Confirmed workshop registrations are generally non-refundable for voluntary cancellations or changes of mind, provided this condition was clearly communicated before purchase.",
      "Refunds or alternative arrangements may be considered where:",
    ],
    list: [
      "A workshop is cancelled by Formula By Umaira.",
      "A duplicate payment has been made.",
      "Payment has been successfully deducted but registration has not been processed.",
      "A service has not been delivered as agreed.",
      "A refund is required under applicable consumer protection laws.",
    ],
  },
  {
    number: "2",
    title: "Non-Attendance",
    content: [
      "Participants are responsible for attending workshops at the scheduled date and time.",
      "Failure to attend due to personal commitments, scheduling conflicts or internet connectivity issues on the participant's side will not ordinarily qualify for a refund.",
      "Where available, a transfer to a future batch may be considered upon request.",
      "Batch transfers are subject to availability and approval.",
    ],
  },
  {
    number: "3",
    title: "Workshop Recordings",
    content: [
      "Recordings are not included unless specifically mentioned in the workshop description.",
      "Non-availability of a recording will not qualify for a refund where the programme was clearly advertised as a live-only session and delivered as agreed.",
    ],
  },
  {
    number: "4",
    title: "Workshop Cancellation by Formula By Umaira",
    content: [
      "If a workshop is cancelled by Formula By Umaira, affected participants will be offered an appropriate resolution, which may include:",
    ],
    list: [
      "Rescheduling to an alternative date.",
      "Transfer to another suitable workshop with the participant's consent.",
      "A refund of the applicable amount paid.",
    ],
    after: [
      "Where a cancelled service cannot be delivered as agreed, customers will be entitled to appropriate remedies in accordance with applicable law.",
    ],
  },
  {
    number: "5",
    title: "Cosmetic Formulation Kits",
    content: [
      "Formulation kits may contain specially prepared ingredients, raw materials and other educational supplies.",
      "For hygiene, safety and product integrity reasons, kits that have been opened, used, contaminated or improperly stored are generally not eligible for change-of-mind returns.",
      "However, customers may request a resolution if they receive:",
    ],
    list: [
      "A damaged kit.",
      "An incorrect kit.",
      "Missing ingredients or components.",
      "Defective or unusable materials.",
      "A kit that does not match the advertised description.",
    ],
    after: [
      "We request that customers report such concerns within 48 hours of delivery wherever possible, with relevant photographs and order details.",
      "This reporting period does not restrict statutory consumer rights.",
    ],
  },
  {
    number: "6",
    title: "Printed Cosmetic Formulation Books",
    content: [
      "Printed formulation books are generally not eligible for change-of-mind returns after dispatch or delivery, where this condition was disclosed before purchase.",
      "Replacement or refund requests may be considered in cases involving:",
    ],
    list: [
      "Damaged books.",
      "Incorrect books.",
      "Missing or defective pages.",
      "Significant printing defects.",
      "Non-delivery of the purchased book.",
    ],
    after: [
      "Customers are requested to report delivery-related concerns within 48 hours of receipt wherever possible.",
    ],
  },
  {
    number: "7",
    title: "E-Books and Digital Educational Materials",
    content: [
      "Due to the nature of downloadable and immediately accessible educational content, e-books, digital formulation materials and other digital resources are generally non-refundable for changes of mind after access or delivery.",
      "Refunds may still be provided in cases of:",
    ],
    list: [
      "Duplicate payments.",
      "Failure to provide purchased access.",
      "Defective or inaccessible digital files that cannot be resolved.",
      "Material differences between the purchased and delivered content.",
      "Other circumstances required by applicable law.",
    ],
  },
  {
    number: "8",
    title: "Advance Payments and Instalment Purchases",
    content: [
      "Advance payments made to reserve books, workshops or educational programmes will be subject to the specific terms communicated at the time of purchase.",
      "Any applicable cancellation charges, refund restrictions or balance payment deadlines must be disclosed before payment.",
      "Where Formula By Umaira is unable to fulfil the agreed purchase, an appropriate refund or alternative resolution will be provided.",
    ],
  },
  {
    number: "9",
    title: "Duplicate Payments and Failed Transactions",
    content: [
      "If a customer has been charged more than once for the same order, the duplicate amount will be refunded after verification.",
      "If payment has been deducted but the order or registration has not been confirmed, customers should contact our support team with the transaction reference number.",
      "Failed transaction reversals may be processed directly by the customer's bank or payment service provider.",
    ],
  },
  {
    number: "10",
    title: "How to Request a Refund or Replacement",
    content: ["Customers may submit a request through our official email address or WhatsApp support number.", "Please provide:"],
    list: [
      "Full name",
      "Registered mobile number",
      "Order or registration number",
      "Product or workshop name",
      "Payment reference number",
      "Reason for the request",
      "Relevant photographs or supporting evidence, where applicable",
    ],
    after: [
      "An unboxing video may assist in investigating delivery-related complaints but is not a mandatory condition for exercising statutory consumer rights.",
    ],
  },
  {
    number: "11",
    title: "Refund Processing Timeline",
    content: [
      "Approved refunds will ordinarily be initiated within 7 to 10 business days following verification and approval.",
      "The time taken for the refunded amount to appear in the customer's account may vary depending on the bank or payment service provider.",
      "Refunds will generally be processed through the original payment method unless an alternative arrangement is lawfully agreed.",
    ],
  },
  {
    number: "12",
    title: "Refund Amount",
    content: [
      "The eligible refund amount will be determined based on the product or service purchased, the circumstances of the request and applicable law.",
      "Any lawful deductions or non-refundable charges must have been disclosed before purchase.",
      "Customers will not be denied legally required refunds for defective products, deficient services, incorrect deliveries or other valid consumer claims.",
    ],
  },
  {
    number: "13",
    title: "Consumer Protection",
    content: [
      "Nothing in this Refund and Cancellation Policy is intended to override the rights available to customers under the Consumer Protection Act, 2019, applicable e-commerce rules or other applicable laws.",
    ],
  },
  {
    number: "14",
    title: "Refund and Cancellation Support",
    content: ["For refund or cancellation queries, please contact:"],
    contact: true,
  },
];

export default function RefundPolicyPage() {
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
        <div className="relative z-10 mx-auto max-w-4xl">
          <p className="inline-flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[0.25em] text-[#77d2df]">
            <span className="h-px w-6 bg-[#77d2df]" />
            Legal
          </p>
          <h1 className="mt-4 text-3xl font-black leading-tight tracking-[-0.04em] text-white sm:text-4xl lg:text-5xl">
            Refund and Cancellation Policy
          </h1>
          <p className="mt-4 text-sm text-white/55">Effective Date: 25 December 2026</p>
        </div>
      </div>

      {/* Intro */}
      <div className="mx-auto max-w-4xl px-5 pt-10 sm:px-8">
        <p className="text-sm leading-7 text-[#40565d]">
          Formula By Umaira, owned and operated by Honey N Beaute (OPC) Pvt Ltd, is committed to providing quality educational products and services.
        </p>
        <p className="mt-3 text-sm leading-7 text-[#40565d]">
          Due to the nature of live workshops, digital educational materials, formulation books and specially prepared cosmetic formulation kits, different refund and cancellation conditions may apply to different purchases.
        </p>
      </div>

      {/* Sections */}
      <main className="mx-auto max-w-4xl px-5 py-10 sm:px-8 sm:py-12">
        <div className="space-y-6">
          {SECTIONS.map(({ number, title, content, list, after, contact }) => (
            <section
              key={number}
              className="rounded-2xl border border-[#77d2df]/20 bg-white p-6 sm:p-8"
            >
              <div className="mb-4 flex items-center gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#086473] text-[11px] font-extrabold text-white">
                  {number}
                </span>
                <h2 className="text-lg font-black tracking-[-0.03em] text-[#101b20] sm:text-xl">
                  {title}
                </h2>
              </div>

              <div className="space-y-3 pl-11">
                {content.map((para, i) => (
                  <p key={i} className="text-sm leading-7 text-[#40565d]">{para}</p>
                ))}

                {list && (
                  <ul className="space-y-2 pt-1">
                    {list.map((item, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm leading-6 text-[#40565d]">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#77d2df]" />
                        {item}
                      </li>
                    ))}
                  </ul>
                )}

                {after && after.map((para, i) => (
                  <p key={i} className="text-sm leading-7 text-[#40565d]">{para}</p>
                ))}

                {contact && (
                  <div className="mt-4 rounded-xl border border-[#77d2df]/30 bg-[#f8fefe] p-5 space-y-2">
                    <p className="text-sm font-black text-[#101b20]">Formula By Umaira</p>
                    <p className="text-sm text-[#40565d]">Owned and operated by Honey N Beaute (OPC) Pvt Ltd.</p>
                    <p className="text-sm text-[#40565d]">
                      Email:{" "}
                      <a href="mailto:formulabyumaira@gmail.com" className="font-semibold text-[#086473] hover:underline">
                        formulabyumaira@gmail.com
                      </a>
                    </p>
                    <p className="text-sm text-[#40565d]">
                      Contact:{" "}
                      <a href="tel:+916379871054" className="font-semibold text-[#086473] hover:underline">
                        +91 63798 71054
                      </a>
                    </p>
                    <p className="text-sm text-[#40565d]">
                      WhatsApp:{" "}
                      <a href="https://wa.me/918887088872" target="_blank" rel="noopener noreferrer" className="font-semibold text-[#086473] hover:underline">
                        +91 88870 88872
                      </a>
                    </p>
                  </div>
                )}
              </div>
            </section>
          ))}
        </div>

        <p className="mt-12 text-center text-xs text-[#40565d]">
          © 2026 Honey N Beaute (OPC) Pvt Ltd. All Rights Reserved.
        </p>
      </main>

      <FormulaFooter />
    </div>
  );
}
