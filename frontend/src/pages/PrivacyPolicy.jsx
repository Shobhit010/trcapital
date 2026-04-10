import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Shield } from "lucide-react";

const sections = [
  {
    title: "1. Information We Collect",
    content: `We collect information you provide directly to us when you submit a startup pitch through our Contact form. This includes your full name, email address, LinkedIn profile URL, company name, business sector, problem description, solution description, and pitch deck link.

We may also collect certain information automatically when you visit our website, including your IP address, browser type, operating system, referring URLs, and pages visited. This information is collected through standard web server logs and cookies.`,
  },
  {
    title: "2. How We Use Your Information",
    content: `We use the information we collect to:
• Review and evaluate your startup pitch submission
• Communicate with you regarding your submission
• Improve our website and services
• Analyze usage patterns and optimize user experience
• Comply with legal obligations

We do not use your personal information for marketing purposes without your explicit consent.`,
  },
  {
    title: "3. Cookies and Tracking Technologies",
    content: `Our website uses cookies and similar tracking technologies to enhance your browsing experience. These may include:
• Essential cookies required for website functionality
• Analytics cookies to understand how visitors interact with our site

You can control cookie settings through your browser preferences. Disabling certain cookies may affect website functionality.`,
  },
  {
    title: "4. Data Sharing and Disclosure",
    content: `We do not sell, trade, or rent your personal information to third parties. We may share your information in the following limited circumstances:
• With service providers who assist us in operating our website (subject to confidentiality agreements)
• When required by law, court order, or governmental authority
• To protect the rights, property, or safety of TR Capital, our users, or the public

Pitch submission data is reviewed only by TR Capital's investment team.`,
  },
  {
    title: "5. Data Security",
    content: `We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. Our database is hosted on MongoDB Atlas with industry-standard security practices.

However, no method of transmission over the internet or electronic storage is 100% secure. While we strive to protect your personal information, we cannot guarantee its absolute security.`,
  },
  {
    title: "6. Data Retention",
    content: `We retain pitch submission data for as long as necessary to evaluate your submission and for a reasonable period thereafter. If you would like your submission data deleted, please contact us at info@trcapital.in and we will process your request within 30 days.

Website analytics data is retained in aggregate, anonymized form for trend analysis.`,
  },
  {
    title: "7. Your Rights",
    content: `Depending on your location, you may have the following rights regarding your personal data:
• Right to access the personal data we hold about you
• Right to correct inaccurate personal data
• Right to request deletion of your personal data
• Right to object to or restrict processing of your data
• Right to data portability

To exercise any of these rights, please contact us at info@trcapital.in.`,
  },
  {
    title: "8. Third-Party Services",
    content: `Our website may contain links to third-party websites. This Privacy Policy does not apply to those sites, and we encourage you to review the privacy policies of any third-party sites you visit.

We use Google Maps for our office location display. Google's privacy practices are governed by Google's Privacy Policy.`,
  },
  {
    title: "9. Children's Privacy",
    content: `Our services are not directed to individuals under the age of 18. We do not knowingly collect personal information from children. If you believe we have inadvertently collected information from a minor, please contact us immediately at info@trcapital.in.`,
  },
  {
    title: "10. Changes to This Policy",
    content: `We may update this Privacy Policy from time to time to reflect changes in our practices or applicable laws. We will notify you of any material changes by posting the new policy on this page with an updated effective date.

Your continued use of our website after any changes indicates your acceptance of the updated Privacy Policy.`,
  },
  {
    title: "11. Contact Information",
    content: `If you have questions, concerns, or requests regarding this Privacy Policy or our data practices, please contact us:

TR Capital
Email: info@trcapital.in
Website: trcapital.in

We will respond to your inquiry within 30 business days.`,
  },
];

export default function PrivacyPolicy() {
  return (
    <div className="bg-[#0a0f1e] min-h-screen">
      {/* Header */}
      <section className="relative hero-mesh pt-24 pb-12">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl bg-[rgba(212,175,55,0.1)] flex items-center justify-center">
                <Shield size={20} className="text-[#d4af37]" />
              </div>
              <span className="badge badge-gold">Legal</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold text-[#f1f5f9] mb-4">
              Privacy Policy
            </h1>
            <p className="text-[#94a3b8] text-sm">
              Effective Date: January 1, 2024 · Last Updated: April 10, 2026
            </p>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="pb-20 pt-4">
        <div className="container-custom">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="p-5 rounded-xl bg-[#111827] border border-white/[0.06] mb-10 text-[#94a3b8] text-sm leading-relaxed"
            >
              This Privacy Policy describes how TR Capital ("we," "our," or
              "us") collects, uses, and protects the personal information of
              visitors to our website at trcapital.in. By using our website,
              you agree to the practices described in this policy.
            </motion.div>

            <div className="space-y-8">
              {sections.map((section, idx) => (
                <motion.div
                  key={section.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.1 + idx * 0.03 }}
                  className="border-b border-white/[0.06] pb-8 last:border-0"
                >
                  <h2 className="text-[#f1f5f9] font-semibold text-lg mb-3">
                    {section.title}
                  </h2>
                  <div className="text-[#94a3b8] text-sm leading-relaxed whitespace-pre-line">
                    {section.content}
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.5 }}
              className="mt-12 pt-8 border-t border-white/[0.06] flex gap-4"
            >
              <Link to="/terms-of-service" className="btn-secondary text-sm">
                Terms of Service
              </Link>
              <Link to="/" className="btn-ghost text-sm">
                Back to Home
              </Link>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
