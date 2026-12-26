import HomeNavbar from "@/components/HomeNavbar";
import FormulaFooter from "@/components/FormulaFooter";

export const metadata = {
  title: "Privacy Policy | Formula by Umaira",
  description:
    "Privacy Policy for Formula By Umaira, owned and operated by Honey N Beaute (OPC) Pvt Ltd.",
};

const SECTIONS = [
  {
    number: "1",
    title: "Information We Collect",
    content: ["Depending on the services you use, we may collect the following information:"],
    groups: [
      {
        heading: "Personal Information",
        items: [
          "Full name",
          "Email address",
          "Mobile number",
          "WhatsApp number",
          "Billing address",
          "Shipping address",
          "Country, state and city",
          "Educational and professional information voluntarily provided by you",
        ],
      },
      {
        heading: "Transaction Information",
        items: [
          "Order details",
          "Workshop registration details",
          "Payment status",
          "Transaction reference numbers",
          "Invoice and billing information",
          "Purchase history",
        ],
      },
      {
        heading: "Technical Information",
        items: [
          "IP address",
          "Browser and device information",
          "Website activity",
          "Cookies and usage information",
          "Referral and advertising information",
        ],
      },
    ],
  },
  {
    number: "2",
    title: "How We Use Your Information",
    content: ["We may use your information for the following purposes:"],
    list: [
      "Processing orders and workshop registrations.",
      "Confirming payments and issuing invoices.",
      "Delivering formulation books, kits and other products.",
      "Providing workshop access links and learning materials.",
      "Issuing eligible participation or completion certificates.",
      "Providing customer support.",
      "Sending important programme updates and reminders.",
      "Improving website functionality and educational services.",
      "Preventing fraudulent transactions and unauthorized access.",
      "Complying with legal and regulatory obligations.",
      "Sending promotional communications where permitted.",
    ],
    after: [
      "We process personal information based on applicable legal grounds, including consent where required.",
    ],
  },
  {
    number: "3",
    title: "Payment Security",
    content: [
      "Online payments may be processed through third-party payment gateway providers.",
      "We do not request customers to share their banking passwords, UPI PINs, card PINs or payment OTPs with our team.",
      "Customers should complete payments only through authorized payment links or checkout facilities.",
    ],
  },
  {
    number: "4",
    title: "Sharing of Personal Information",
    content: [
      "We do not sell or rent your personal information.",
      "We may share necessary information with authorized service providers, including:",
    ],
    list: [
      "Payment gateway providers",
      "Courier and logistics partners",
      "Website hosting providers",
      "Email and WhatsApp communication providers",
      "Online learning and meeting platforms",
      "Customer relationship management providers",
      "Analytics and advertising service providers",
      "Government or regulatory authorities where legally required",
    ],
    after: [
      "Information is shared only for legitimate business, service delivery and legally permitted purposes.",
    ],
  },
  {
    number: "5",
    title: "Cookies and Website Tracking",
    content: [
      "Our website may use cookies and similar technologies to improve user experience, understand website performance, remember preferences and measure marketing effectiveness.",
      "These technologies may include essential cookies, analytics cookies and advertising cookies.",
      "Where required, we will obtain appropriate consent for non-essential tracking technologies.",
      "Users may manage their cookie preferences through available website controls or browser settings.",
    ],
  },
  {
    number: "6",
    title: "Marketing Communications",
    content: [
      "Customers may receive information about upcoming workshops, formulation books, new courses, special offers and educational updates through email, SMS or WhatsApp, subject to applicable consent requirements.",
      "You may opt out of promotional communications by using the available unsubscribe option or contacting our customer support team.",
      "Essential order-related and programme-related communications may continue where necessary to fulfil our services.",
    ],
  },
  {
    number: "7",
    title: "Student Reviews, Testimonials and Images",
    content: [
      "We may request permission to publish student testimonials, workshop feedback, photographs, videos and learning experiences for educational or promotional purposes.",
      "Identifiable student photographs, videos or testimonials will be used for promotional purposes only with appropriate permission or another valid legal basis.",
      "Students may contact us to withdraw consent for future promotional use, subject to applicable law.",
    ],
  },
  {
    number: "8",
    title: "Data Security",
    content: [
      "We take reasonable technical and organizational measures to protect personal information against unauthorized access, disclosure, alteration and misuse.",
      "However, no online transmission or electronic storage system can guarantee absolute security.",
      "Customers are encouraged to protect their account credentials and avoid sharing sensitive payment information.",
    ],
  },
  {
    number: "9",
    title: "Data Retention",
    content: [
      "Personal information will be retained only for as long as reasonably necessary to provide our services, maintain transaction records, comply with legal obligations, resolve disputes and fulfil legitimate business requirements.",
      "Information that is no longer required will be deleted or anonymized where appropriate.",
    ],
  },
  {
    number: "10",
    title: "Your Privacy Rights",
    content: ["Subject to applicable law, you may have the right to:"],
    list: [
      "Request information about your personal data.",
      "Request correction or updating of inaccurate information.",
      "Request deletion of eligible personal information.",
      "Withdraw consent where processing is based on consent.",
      "Opt out of promotional communications.",
      "Raise a privacy-related grievance.",
      "Exercise other rights available under applicable data protection laws.",
    ],
    after: [
      "Requests may be submitted to our official email address. Identity verification may be required before processing certain requests.",
    ],
  },
  {
    number: "11",
    title: "Children's Privacy",
    content: [
      "Our services are primarily intended for adults.",
      "Where participation by individuals under 18 years of age is permitted, appropriate parental or legal guardian consent and safeguards will be required in accordance with applicable law.",
    ],
  },
  {
    number: "12",
    title: "International Customers",
    content: [
      "Formula By Umaira may provide educational services to customers outside India.",
      "Personal information may be processed in India or other locations where authorized service providers operate, subject to applicable data protection requirements.",
    ],
  },
  {
    number: "13",
    title: "Third-Party Websites",
    content: [
      "Our website may contain links to external websites and services.",
      "We are not responsible for the privacy practices of independent third-party websites. Users are encouraged to review their respective privacy policies.",
    ],
  },
  {
    number: "14",
    title: "Applicable Data Protection Laws",
    content: [
      "We aim to process personal information in accordance with applicable Indian data protection and information technology laws, including the Digital Personal Data Protection Act, 2023, and applicable rules and requirements as they come into force.",
    ],
  },
  {
    number: "15",
    title: "Privacy Grievances",
    content: ["For privacy-related questions, data correction requests, consent withdrawal or complaints, please contact:"],
    contact: true,
  },
  {
    number: "16",
    title: "Policy Updates",
    content: [
      "This Privacy Policy may be updated periodically to reflect changes in our services, technology or legal obligations.",
      "The updated policy will be published on our website.",
    ],
  },
];

export default function PrivacyPolicyPage() {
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
            Privacy Policy
          </h1>
          <p className="mt-4 text-sm text-white/55">Effective Date: 25 December 2026</p>
        </div>
      </div>

      {/* Intro */}
      <div className="mx-auto max-w-4xl px-5 pt-10 sm:px-8">
        <p className="text-sm leading-7 text-[#40565d]">
          Formula By Umaira, owned and operated by Honey N Beaute (OPC) Pvt Ltd, respects your privacy and is committed to protecting your personal information.
        </p>
        <p className="mt-3 text-sm leading-7 text-[#40565d]">
          This Privacy Policy explains how we collect, use, store, process and protect information when you visit our website, purchase our products or participate in our educational programmes.
        </p>
      </div>

      {/* Sections */}
      <main className="mx-auto max-w-4xl px-5 py-10 sm:px-8 sm:py-12">
        <div className="space-y-6">
          {SECTIONS.map(({ number, title, content, list, after, groups, contact }) => (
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

                {groups && (
                  <div className="space-y-5 pt-1">
                    {groups.map(({ heading, items }) => (
                      <div key={heading}>
                        <p className="mb-2 text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#086473]">
                          {heading}
                        </p>
                        <ul className="space-y-1.5">
                          {items.map((item, i) => (
                            <li key={i} className="flex items-start gap-2.5 text-sm leading-6 text-[#40565d]">
                              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#77d2df]" />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                )}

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
                    <p className="text-sm font-black text-[#101b20]">Privacy and Grievance Support</p>
                    <p className="text-sm font-bold text-[#101b20]">Formula By Umaira</p>
                    <p className="text-sm text-[#40565d]">Honey N Beaute (OPC) Pvt Ltd</p>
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
                    <p className="text-sm text-[#40565d]">Grievance Officer: [Insert authorized officer&apos;s name]</p>
                    <p className="text-sm text-[#40565d]">Registered Office: [Insert registered office address]</p>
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
