import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ExternalLink, Calendar } from "lucide-react";
import portfolioData from "../data/portfolioData";

const sectorBadgeColor = {
  EdTech: "badge-teal",
  DevTools: "badge-violet",
  "B2B SaaS": "badge-gold",
  "Social Platform": "badge-slate",
  Fintech: "badge-gold",
};

export default function PortfolioArticle() {
  const { slug } = useParams();
  const company = portfolioData.find((p) => p.slug === slug);

  if (!company) {
    return (
      <div className="bg-[#0a0f1e] min-h-screen flex items-center justify-center">
        <div className="text-center px-6">
          <h1 className="text-3xl font-bold text-[#f1f5f9] mb-4">
            Company not found.
          </h1>
          <p className="text-[#94a3b8] mb-8">
            The portfolio company you're looking for doesn't exist or may have
            been removed.
          </p>
          <Link to="/portfolio" className="btn-primary inline-flex">
            <ArrowLeft size={16} />
            Back to Portfolio
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#0a0f1e] min-h-screen">
      <div className="container-custom pt-28 pb-20">
        {/* Back Link */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
        >
          <Link
            to="/portfolio"
            className="inline-flex items-center gap-2 text-[#94a3b8] hover:text-[#d4af37] text-sm font-medium transition-colors mb-10 group"
          >
            <ArrowLeft
              size={15}
              className="group-hover:-translate-x-1 transition-transform"
            />
            Back to Portfolio
          </Link>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          {/* Article Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-10"
          >
            <span
              className={`badge ${sectorBadgeColor[company.sector] || "badge-slate"} mb-4 inline-block`}
            >
              {company.sector}
            </span>

            <h1 className="text-4xl sm:text-5xl font-bold text-[#f1f5f9] mb-5 leading-tight">
              {company.name}
            </h1>

            <div className="flex flex-wrap items-center gap-5 text-[#64748b] text-sm">
              <div className="flex items-center gap-2">
                <Calendar size={14} />
                <span>Invested: {company.investedDate}</span>
              </div>
              {company.website && (
                <a
                  href={company.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-[#14b8a6] hover:text-[#d4af37] transition-colors"
                >
                  <ExternalLink size={14} />
                  Visit Website
                </a>
              )}
            </div>
          </motion.div>

          {/* Description Callout */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="p-6 rounded-xl bg-[#111827] border-l-4 border-[#d4af37] mb-10"
          >
            <p className="text-[#94a3b8] text-base leading-relaxed italic">
              {company.description}
            </p>
          </motion.div>

          {/* Article Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.25 }}
          >
            {company.content}
          </motion.div>

          {/* Footer CTA */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-16 pt-10 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-6"
          >
            <Link
              to="/portfolio"
              className="btn-ghost inline-flex items-center gap-2"
            >
              <ArrowLeft size={15} />
              All Portfolio Companies
            </Link>
            {company.website && (
              <a
                href={company.website}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary inline-flex items-center gap-2"
              >
                Visit {company.name}
                <ExternalLink size={14} />
              </a>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
