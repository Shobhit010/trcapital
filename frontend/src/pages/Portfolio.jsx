import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ExternalLink } from "lucide-react";
import portfolioData from "../data/portfolioData";

const sectorBadgeColor = {
  EdTech: "badge-teal",
  DevTools: "badge-violet",
  "B2B SaaS": "badge-gold",
  "Social Platform": "badge-slate",
  Fintech: "badge-gold",
};

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
  exit: { opacity: 0, y: -10, transition: { duration: 0.2 } },
};

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState("All");

  const sectors = ["All", ...new Set(portfolioData.map((p) => p.sector))];

  const filteredData =
    activeFilter === "All"
      ? portfolioData
      : portfolioData.filter((p) => p.sector === activeFilter);

  return (
    <div className="bg-[#0a0f1e]">
      {/* Page Header */}
      <section className="relative min-h-[40vh] flex items-end hero-mesh pt-24 pb-12">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="badge badge-gold mb-5 inline-block">
              Portfolio
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#f1f5f9] mb-4">
              Our <span className="text-gradient-gold">Portfolio</span>
            </h1>
            <p className="text-[#94a3b8] text-lg max-w-xl">
              Six companies. Six bets on founders who are redefining their
              industries. Each represents our highest-conviction view on where
              value will be created.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter + Grid */}
      <section className="section-padding">
        <div className="container-custom">
          {/* Filter Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="flex gap-2 overflow-x-auto no-scrollbar pb-2 mb-10"
          >
            {sectors.map((sector) => (
              <button
                key={sector}
                onClick={() => setActiveFilter(sector)}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-150 flex-shrink-0 ${
                  activeFilter === sector
                    ? "bg-[#d4af37] text-[#0a0f1e] font-semibold"
                    : "border border-[rgba(13,148,136,0.4)] text-[#94a3b8] hover:border-[#d4af37] hover:text-[#d4af37]"
                }`}
              >
                {sector}
              </button>
            ))}
          </motion.div>

          {/* Portfolio Grid */}
          <AnimatePresence mode="wait">
            {filteredData.length === 0 ? (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-center py-20"
              >
                <p className="text-[#94a3b8] text-lg mb-4">
                  No companies found in this sector.
                </p>
                <button
                  onClick={() => setActiveFilter("All")}
                  className="btn-secondary"
                >
                  View All Companies
                </button>
              </motion.div>
            ) : (
              <motion.div
                key={activeFilter}
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                exit={{ opacity: 0 }}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {filteredData.map((company) => (
                  <motion.div
                    key={company.slug}
                    variants={cardVariants}
                    className="card-premium group flex flex-col"
                  >
                    {/* Sector Badge */}
                    <div className="mb-4">
                      <span
                        className={`badge ${sectorBadgeColor[company.sector] || "badge-slate"}`}
                      >
                        {company.sector}
                      </span>
                    </div>

                    {/* Company Name */}
                    <h3 className="text-[#f1f5f9] font-bold text-xl mb-2 group-hover:text-[#d4af37] transition-colors">
                      {company.name}
                    </h3>

                    {/* Description */}
                    <p className="text-[#94a3b8] text-sm leading-relaxed flex-1 mb-6">
                      {company.description}
                    </p>

                    {/* Footer */}
                    <div className="flex items-center justify-between pt-4 border-t border-white/[0.06]">
                      <span className="text-[#64748b] text-xs">
                        {company.investedDate}
                      </span>
                      <div className="flex items-center gap-3">
                        {company.website && (
                          <a
                            href={company.website}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#64748b] hover:text-[#94a3b8] transition-colors"
                            aria-label={`Visit ${company.name}`}
                            onClick={(e) => e.stopPropagation()}
                          >
                            <ExternalLink size={14} />
                          </a>
                        )}
                        <Link
                          to={`/portfolio/${company.slug}`}
                          className="flex items-center gap-1 text-[#d4af37] text-sm font-medium hover:gap-2 transition-all"
                        >
                          Read More
                          <ArrowRight size={14} />
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </div>
  );
}
