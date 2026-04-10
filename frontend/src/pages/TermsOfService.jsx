import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FileText } from "lucide-react";

const sections = [
  {
    title: "1. Acceptance of Terms",
    content: `By accessing and using the TR Capital website (trcapital.in), you accept and agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our website.

These Terms of Service apply to all visitors, users, and others who access or use the website. TR Capital reserves the right to update these terms at any time, and your continued use of the website constitutes acceptance of any modifications.`,
  },
  {
    title: "2. Eligibility",
    content: `You must be at least 18 years of age to use this website. By using the website, you represent and warrant that you are at least 18 years old and have the legal capacity to enter into these terms.

The website is intended for use by founders, investors, and ecosystem participants interested in venture capital and startup investment. Use of the website for any purpose not expressly permitted by these terms is prohibited.`,
  },
  {
    title: "3. User Responsibilities",
    content: `When using our website and submitting information through our contact form, you agree to:
• Provide accurate, truthful, and complete information
• Not misrepresent your identity, company, or investment opportunity
• Not submit false, misleading, or fraudulent pitch submissions
• Maintain the confidentiality of any non-public information you access
• Use the website only for lawful purposes

You are solely responsible for all content you submit through the website.`,
  },
  {
    title: "4. Intellectual Property",
    content: `The TR Capital website and its original content, features, and functionality are owned by TR Capital and are protected by applicable intellectual property laws.

You may not reproduce, distribute, modify, create derivative works of, publicly display, publicly perform, republish, download, store, or transmit any of the material on our website without TR Capital's prior written consent.

Any research articles, portfolio information, and content published on the website are the intellectual property of TR Capital.`,
  },
  {
    title: "5. Prohibited Activities",
    content: `You agree not to engage in any of the following prohibited activities:
• Using the website for any illegal purpose or in violation of any laws
• Attempting to probe, scan, or test the vulnerability of our systems
• Scraping, crawling, or data mining the website without authorization
• Interfering with or disrupting the website or servers
• Impersonating any person or entity
• Submitting malicious code, viruses, or harmful content
• Using the website to spam or engage in unsolicited communications
• Attempting to gain unauthorized access to our systems or user accounts`,
  },
  {
    title: "6. Limitation of Liability",
    content: `To the maximum extent permitted by applicable law, TR Capital shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including lost profits, lost revenue, lost data, or business interruption, arising out of or in connection with your use of the website.

TR Capital's total liability for any claims arising from these terms or your use of the website shall not exceed INR 1,000 (one thousand rupees).

The website and its content are provided "as is" without warranties of any kind, either express or implied.`,
  },
  {
    title: "7. Indemnification",
    content: `You agree to indemnify, defend, and hold harmless TR Capital and its officers, directors, employees, agents, and affiliates from and against any claims, liabilities, damages, judgments, awards, losses, costs, expenses, or fees (including reasonable attorneys' fees) arising out of or relating to your violation of these Terms of Service or your use of the website.`,
  },
  {
    title: "8. Governing Law",
    content: `These Terms of Service shall be governed by and construed in accordance with the laws of India, without regard to its conflict of law provisions.

Any disputes arising under these terms shall be subject to the exclusive jurisdiction of the courts located in New Delhi, India. You consent to the personal and exclusive jurisdiction of such courts.`,
  },
  {
    title: "9. Dispute Resolution",
    content: `Before filing any formal legal proceeding, you agree to attempt to resolve any dispute informally by contacting TR Capital at info@trcapital.in. We will attempt to resolve the dispute through good-faith negotiations within 30 days.

If the dispute cannot be resolved through informal negotiations, either party may initiate formal legal proceedings in the courts specified under the Governing Law section.`,
  },
  {
    title: "10. Changes to Terms",
    content: `TR Capital reserves the right to modify or replace these Terms of Service at any time at our sole discretion. We will indicate the date of the latest revision at the top of this page.

Your continued use of the website after any changes to the Terms of Service constitutes your acceptance of the new terms. If you do not agree with the modified terms, you should discontinue use of the website.`,
  },
  {
    title: "11. Contact Information",
    content: `If you have questions about these Terms of Service or our practices, please contact us:

TR Capital
Email: info@trcapital.in
Website: trcapital.in

We will respond to your inquiry within 15 business days.`,
  },
];

export default function TermsOfService() {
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
              <div className="w-10 h-10 rounded-xl bg-[rgba(13,148,136,0.1)] flex items-center justify-center">
                <FileText size={20} className="text-[#14b8a6]" />
              </div>
              <span className="badge badge-teal">Legal</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold text-[#f1f5f9] mb-4">
              Terms of Service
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
              Please read these Terms of Service carefully before using the TR
              Capital website. These terms govern your use of our website and
              services. By accessing or using our website, you agree to be
              bound by these terms.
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
              <Link to="/privacy-policy" className="btn-secondary text-sm">
                Privacy Policy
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
