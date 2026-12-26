import HomeNavbar from "@/components/HomeNavbar";
import FormulaFooter from "@/components/FormulaFooter";

export const metadata = {
  title: "Terms and Conditions | Formula by Umaira",
  description:
    "Terms and Conditions for Formula By Umaira, owned and operated by Honey N Beaute (OPC) Pvt Ltd.",
};

const SECTIONS = [
  {
    number: "1",
    title: "Introduction",
    content: [
      "Welcome to Formula By Umaira.",
      "Formula By Umaira is a cosmetic science, formulation and educational platform owned and operated by Honey N Beaute (OPC) Pvt Ltd, India.",
      "Our mission is to provide accessible, science-based cosmetic formulation education to aspiring formulators, homemakers, students, entrepreneurs and beauty professionals.",
      "By accessing our website, registering for a workshop, purchasing educational materials or using our services, you agree to these Terms and Conditions.",
    ],
  },
  {
    number: "2",
    title: "Our Products and Services",
    content: [
      "Formula By Umaira provides educational products and services, including:",
    ],
    list: [
      "Online cosmetic formulation workshops",
      "Live masterclasses",
      "Skincare and haircare formulation courses",
      "Cosmetic formulation books",
      "E-books and digital educational resources",
      "Cosmetic formulation kits",
      "Professional learning programmes",
      "Cosmetic business education",
      "Certificates of participation or completion, where applicable",
    ],
    after: [
      "The availability, pricing, duration and inclusions of each product or service will be communicated on its respective registration or purchase page.",
    ],
  },
  {
    number: "3",
    title: "Eligibility",
    content: [
      "Participants must be at least 18 years of age or participate with the consent and supervision of a parent or legal guardian.",
      "Customers are responsible for providing accurate personal information, contact details and delivery addresses during registration and purchase.",
    ],
  },
  {
    number: "4",
    title: "Registration and Payment",
    content: [
      "Registration is confirmed upon successful payment and acceptance of the applicable programme conditions.",
      "Participants are responsible for providing a valid email address and mobile number to receive workshop links, instructions and other important communications.",
      "Registration may be limited based on available seats, kit availability or programme requirements.",
    ],
  },
  {
    number: "5",
    title: "Workshop and Course Participation",
    content: ["Participants are expected to:"],
    list: [
      "Join workshops at the scheduled date and time.",
      "Follow the instructions provided by the trainer.",
      "Maintain respectful and professional behaviour.",
      "Arrange the required equipment and materials as communicated.",
      "Follow appropriate cosmetic formulation safety procedures.",
      "Avoid sharing private workshop links with unauthorized individuals.",
    ],
    after: [
      "Workshop recordings will be provided only when explicitly mentioned in the programme description.",
      "Formula By Umaira reserves the right to restrict access in cases of misconduct, unauthorized recording, content distribution or misuse of educational materials.",
    ],
  },
  {
    number: "6",
    title: "Intellectual Property Rights",
    content: [
      "All original content created and published by Formula By Umaira is protected under applicable intellectual property laws.",
      "This includes:",
    ],
    list: [
      "Cosmetic formulation books and educational materials",
      "Original formulation documentation",
      "Workshop presentations",
      "Training videos",
      "Photographs and graphics",
      "Course recordings",
      "E-books and downloadable resources",
      "Brand logos and website content",
      "Proprietary teaching methods and materials",
    ],
    after: [
      "Unless otherwise stated, these materials are owned by Honey N Beaute (OPC) Pvt Ltd or used under appropriate authorization.",
      "Customers may use purchased educational materials for their personal learning and authorized formulation activities.",
      "Customers are not permitted to reproduce, resell, redistribute, publicly upload, translate for commercial distribution or commercially republish our educational materials without prior written permission.",
      "Purchasing a formulation book or attending a workshop does not transfer ownership of the underlying copyrighted educational content.",
    ],
  },
  {
    number: "7",
    title: "Cosmetic Formulation and Safety Disclaimer",
    content: [
      "All information provided through Formula By Umaira is intended for educational and informational purposes.",
      "Cosmetic formulations may require further development, stability testing, microbial testing, preservative efficacy testing, packaging compatibility testing and safety evaluation before commercial production.",
      "Participants are responsible for:",
    ],
    list: [
      "Selecting appropriate raw materials.",
      "Maintaining hygienic manufacturing conditions.",
      "Following suitable laboratory safety procedures.",
      "Conducting necessary product testing.",
      "Obtaining applicable manufacturing licences and approvals.",
      "Complying with cosmetic regulations and labelling requirements.",
    ],
    after: [
      "Educational formulations should not be interpreted as medical advice or guaranteed commercially validated products.",
      "Formula By Umaira does not guarantee specific cosmetic results, product shelf life or commercial suitability without appropriate independent validation.",
    ],
  },
  {
    number: "8",
    title: "Business and Income Disclaimer",
    content: [
      "Our workshops and educational programmes are designed to develop knowledge and practical formulation skills.",
      "Participation does not guarantee business success, employment, sales, profits or a specific level of income.",
      "Individual outcomes depend on practical experience, product quality, regulatory compliance, business strategy and market conditions.",
    ],
  },
  {
    number: "9",
    title: "Certificates",
    content: [
      "Certificates will be issued only for programmes that explicitly include certification and upon fulfilment of the applicable completion requirements.",
      "Unless expressly stated otherwise, certificates represent participation or completion of an educational programme.",
      "They do not constitute a government-recognized professional qualification, manufacturing licence or regulatory approval.",
    ],
  },
  {
    number: "10",
    title: "Physical Product and Kit Delivery",
    content: [
      "Formulation kits, printed books and other physical products will be dispatched according to the delivery timelines communicated at the time of purchase.",
      "Delivery timelines may vary depending on location, stock availability, courier operations and circumstances beyond our reasonable control.",
      "Customers must provide accurate shipping details and remain available to receive their orders.",
      "Any delivery-related concerns may be reported to our customer support team.",
    ],
  },
  {
    number: "11",
    title: "Programme Changes and Cancellation",
    content: [
      "Formula By Umaira may reschedule or modify a programme due to technical difficulties, trainer availability, emergencies or other unavoidable circumstances.",
      "Registered participants will be informed of significant changes through their registered contact details.",
      "Where a programme is cancelled or materially changed, appropriate remedies will be provided in accordance with our Refund and Cancellation Policy and applicable law.",
    ],
  },
  {
    number: "12",
    title: "Third-Party Services",
    content: [
      "Our website may use third-party payment gateways, courier partners, communication platforms and online meeting applications.",
      "These services may be subject to their own terms and privacy policies.",
    ],
  },
  {
    number: "13",
    title: "Limitation of Liability",
    content: [
      "To the extent permitted by applicable law, Formula By Umaira and Honey N Beaute (OPC) Pvt Ltd shall not be responsible for losses arising from unauthorized use of educational materials, unsafe formulation practices, improper ingredient handling or failure to comply with applicable regulations.",
      "Nothing in these Terms and Conditions excludes or restricts any consumer rights or liabilities that cannot legally be excluded.",
    ],
  },
  {
    number: "14",
    title: "Governing Law",
    content: [
      "These Terms and Conditions shall be governed by the applicable laws of India.",
      "Any disputes shall be subject to the jurisdiction of the competent courts and consumer dispute resolution authorities in accordance with applicable law.",
    ],
  },
  {
    number: "15",
    title: "Changes to Terms and Conditions",
    content: [
      "We may update these Terms and Conditions from time to time.",
      "The latest version will be published on our website with the applicable effective date.",
    ],
  },
  {
    number: "16",
    title: "Contact Information",
    content: ["For questions regarding these Terms and Conditions, please contact:"],
    contact: true,
  },
];

export default function TermsPage() {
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
            Terms and Conditions
          </h1>
          <p className="mt-4 text-sm text-white/55">
            Effective Date: 25 December 2026
          </p>
        </div>
      </div>

      {/* Content */}
      <main className="mx-auto max-w-4xl px-5 py-14 sm:px-8 sm:py-16">
        <div className="space-y-10">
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
                  <p key={i} className="text-sm leading-7 text-[#40565d]">
                    {para}
                  </p>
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

                {after &&
                  after.map((para, i) => (
                    <p key={i} className="text-sm leading-7 text-[#40565d]">
                      {para}
                    </p>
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
