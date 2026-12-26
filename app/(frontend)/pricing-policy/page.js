import HomeNavbar from "@/components/HomeNavbar";
import FormulaFooter from "@/components/FormulaFooter";

export const metadata = {
  title: "Pricing Policy | Formula by Umaira",
  description:
    "Pricing Policy for Formula By Umaira, owned and operated by Honey N Beaute (OPC) Pvt Ltd.",
};

const SECTIONS = [
  {
    number: "1",
    title: "Product and Service Pricing",
    content: ["Prices displayed on our website may apply to:"],
    list: [
      "Online workshops",
      "Cosmetic formulation masterclasses",
      "Educational courses",
      "Printed formulation books",
      "E-books and digital learning materials",
      "Cosmetic formulation kits",
      "Special educational packages",
      "Professional learning programmes",
    ],
    after: [
      "Each product or service will have its respective price, description and applicable inclusions displayed on the relevant purchase page.",
    ],
  },
  {
    number: "2",
    title: "Currency",
    content: [
      "All prices are displayed in Indian Rupees (INR) unless otherwise specified.",
      "International customers may be subject to currency conversion charges or international transaction fees imposed by their respective banks or payment service providers.",
    ],
  },
  {
    number: "3",
    title: "GST and Applicable Taxes",
    content: [
      "Applicable Goods and Services Tax (GST) and other statutory taxes will be charged in accordance with Indian tax regulations.",
      "Whether the displayed price is inclusive or exclusive of applicable taxes will be communicated on the product page or during checkout.",
      "The final payable amount, including applicable taxes and mandatory charges, will be disclosed before payment confirmation.",
      "GST invoices will be issued where applicable.",
    ],
    info: {
      heading: "Company and GST Information",
      rows: [
        ["Brand Name", "Formula By Umaira"],
        ["Operating Company", "Honey N Beaute (OPC) Pvt Ltd"],
        ["GST Registered Legal Name", "HONEYNBAUTE (OPC) PRIVATE LIMITED"],
        ["GSTIN", "[Insert GST Registration Number]"],
        ["Country of Registration", "India"],
      ],
    },
  },
  {
    number: "4",
    title: "Shipping and Delivery Charges",
    content: [
      "Shipping charges may apply to physical products, including formulation kits and printed books.",
      "Delivery charges will be communicated before payment confirmation.",
      "Free delivery will apply only where explicitly mentioned in the respective offer or product description.",
      "International shipments, where available, may be subject to additional shipping charges, customs duties and import taxes.",
    ],
  },
  {
    number: "5",
    title: "Promotional Offers and Discounts",
    content: ["Formula By Umaira may periodically introduce:"],
    list: [
      "Early-bird registration offers",
      "Limited-time discounts",
      "Workshop launch offers",
      "Student-exclusive offers",
      "Special book pricing",
      "Combo packages",
      "Seasonal promotions",
    ],
    after: [
      "Promotional prices are valid only during the specified offer period and subject to the communicated eligibility conditions.",
      "Discounts cannot be combined unless explicitly permitted.",
    ],
  },
  {
    number: "6",
    title: "Advance Payments and Instalments",
    content: [
      "Certain educational programmes or formulation books may offer advance payment or instalment options.",
      "The applicable advance amount, balance payment deadline, access conditions and cancellation terms will be communicated before payment.",
      "Customers must complete the remaining payment according to the agreed payment schedule.",
      "Any cancellation or refund of advance payments will be handled according to the disclosed purchase terms and applicable law.",
    ],
  },
  {
    number: "7",
    title: "Payment Methods",
    content: [
      "Customers may complete payments using the authorized payment methods available at checkout, which may include:",
    ],
    list: [
      "UPI",
      "Debit cards",
      "Credit cards",
      "Net banking",
      "Authorized payment links",
      "Other supported digital payment methods",
    ],
    after: [
      "Available payment methods may vary depending on the product, customer location and payment service provider.",
    ],
  },
  {
    number: "8",
    title: "Payment Confirmation",
    content: [
      "An order or workshop registration will be confirmed upon successful receipt and verification of payment.",
      "Customers should retain their payment confirmation and transaction reference number for future communication.",
    ],
  },
  {
    number: "9",
    title: "Pricing Changes",
    content: [
      "Formula By Umaira reserves the right to revise product and service prices, introduce new offers or discontinue existing promotions.",
      "Price revisions will generally apply to future purchases and will not alter the agreed price of an already confirmed order.",
    ],
  },
  {
    number: "10",
    title: "Pricing Errors",
    content: [
      "In the event of an incorrect price caused by a technical or administrative error, we will contact the affected customer to explain the issue and provide appropriate options, including a refund where applicable.",
      "No additional amount will be charged without the customer's authorization.",
    ],
  },
  {
    number: "11",
    title: "Unauthorized Payments",
    content: [
      "Customers are advised to make payments only through official Formula By Umaira payment channels.",
      "Our team will never request your UPI PIN, banking password or payment OTP.",
      "For payment verification or pricing-related questions, please contact our official support team.",
    ],
    contact: true,
  },
];

export default function PricingPolicyPage() {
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
            Pricing Policy
          </h1>
          <p className="mt-4 text-sm text-white/55">Effective Date: 25 December 2026</p>
        </div>
      </div>

      {/* Intro */}
      <div className="mx-auto max-w-4xl px-5 pt-10 sm:px-8">
        <p className="text-sm leading-7 text-[#40565d]">
          Formula By Umaira, owned and operated by Honey N Beaute (OPC) Pvt Ltd, is committed to maintaining transparent and fair pricing across its educational products and services.
        </p>
      </div>

      {/* Sections */}
      <main className="mx-auto max-w-4xl px-5 py-10 sm:px-8 sm:py-12">
        <div className="space-y-6">
          {SECTIONS.map(({ number, title, content, list, after, info, contact }) => (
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

                {info && (
                  <div className="mt-4 overflow-hidden rounded-xl border border-[#77d2df]/30 bg-[#f8fefe]">
                    <p className="border-b border-[#77d2df]/20 px-5 py-3 text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#086473]">
                      {info.heading}
                    </p>
                    <div className="divide-y divide-[#77d2df]/15">
                      {info.rows.map(([label, value]) => (
                        <div key={label} className="flex flex-col gap-0.5 px-5 py-3 sm:flex-row sm:items-center sm:gap-4">
                          <span className="w-full text-[11px] font-bold uppercase tracking-wide text-[#40565d] sm:w-52 sm:shrink-0">{label}</span>
                          <span className="text-sm text-[#101b20]">{value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {contact && (
                  <div className="mt-4 rounded-xl border border-[#77d2df]/30 bg-[#f8fefe] p-5 space-y-2">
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
