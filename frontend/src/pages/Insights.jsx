import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Mail } from "lucide-react";
import insightsData from "../data/insightsData";

const tagColors = {
  "Market Trends": "badge-gold",
  Talent: "badge-slate",
  "Deep Tech": "badge-violet",
  Fundraising: "badge-teal",
  Fintech: "badge-teal",
  Growth: "badge-gold",
};

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: "easeOut" },
  },
};

export default function Insights() {
  const [email, setEmail] = useState("");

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
            <span className="badge badge-teal mb-5 inline-block">Research</span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#f1f5f9] mb-4">
              TR Capital <span className="text-gradient-gold">Research</span>
            </h1>
            <p className="text-[#94a3b8] text-lg max-w-xl">
              Insights on markets, technology, and the companies we back.
              Written for founders and investors thinking about what's next.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="section-padding">
        <div className="container-custom">
          {insightsData.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-[#94a3b8] text-lg mb-4">
                Research articles coming soon.
              </p>
              <p className="text-[#64748b] text-sm">
                Subscribe to our newsletter to be notified when we publish.
              </p>
            </div>
          ) : (
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {insightsData.map((article) => (
                <motion.div key={article.slug} variants={cardVariants}>
                  <Link
                    to={`/insights/${article.slug}`}
                    className="group block card-premium h-full overflow-hidden p-0 flex flex-col"
                  >
                    {/* Cover Image */}
                    <div className="h-48 overflow-hidden flex-shrink-0">
                      <img
                        src={article.image}
                        alt={article.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                    </div>

                    {/* Content */}
                    <div className="p-6 flex flex-col flex-1">
                      <div className="flex items-center gap-2 mb-3">
                        <span
                          className={`badge ${tagColors[article.tag] || "badge-slate"}`}
                        >
                          {article.tag}
                        </span>
                      </div>

                      <h2 className="text-[#f1f5f9] font-semibold text-lg leading-snug mb-2 line-clamp-2 group-hover:text-[#d4af37] transition-colors flex-shrink-0">
                        {article.title}
                      </h2>

                      <p className="text-[#64748b] text-sm leading-relaxed line-clamp-3 flex-1 mb-4">
                        {article.excerpt}
                      </p>

                      <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/[0.06]">
                        <div className="flex items-center gap-2 text-[#64748b] text-xs">
                          <span>{article.date}</span>
                          <span>·</span>
                          <span>{article.readTime}</span>
                        </div>
                        <span className="flex items-center gap-1 text-[#d4af37] text-xs font-medium group-hover:gap-2 transition-all">
                          Read
                          <ArrowRight size={12} />
                        </span>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          )}
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="section-padding bg-[#0f172a]">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl mx-auto text-center"
          >
            <div className="w-12 h-12 rounded-full bg-[rgba(212,175,55,0.1)] flex items-center justify-center mx-auto mb-5">
              <Mail size={22} className="text-[#d4af37]" />
            </div>
            <h2 className="text-3xl font-bold text-[#f1f5f9] mb-3">
              Stay Ahead of the Market
            </h2>
            <p className="text-[#94a3b8] mb-8">
              Get TR Capital's research and insights delivered to your inbox.
              No spam. Unsubscribe any time.
            </p>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
            >
              <input
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input-field flex-1"
              />
              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="btn-primary flex-shrink-0"
              >
                Subscribe
              </motion.button>
            </form>
            <p className="text-[#64748b] text-xs mt-3">
              By subscribing, you agree to our{" "}
              <Link
                to="/privacy-policy"
                className="text-[#94a3b8] hover:text-[#d4af37] underline transition-colors"
              >
                Privacy Policy
              </Link>
              .
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
