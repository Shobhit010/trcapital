import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  TrendingUp,
  Users,
  Lightbulb,
  Building2,
} from "lucide-react";
import Spotlight from "../components/ui/Spotlight";
import insightsData from "../data/insightsData";

const valueProps = [
  {
    icon: Users,
    title: "Long-term Partnership",
    description:
      "We don't just write checks. We sit alongside founders through the hard moments—product pivots, fundraising winters, team challenges. Our commitment spans the life of your company.",
  },
  {
    icon: TrendingUp,
    title: "Deep Sector Focus",
    description:
      "Our portfolio is concentrated by design. We invest in EdTech, Fintech, B2B SaaS, and Deep Tech—domains where our pattern recognition and network create genuine value for founders.",
  },
  {
    icon: Lightbulb,
    title: "Founder-First Approach",
    description:
      "Every decision we make starts with one question: is this good for the founder? We give founders the resources, introductions, and candid feedback they need—without the politics.",
  },
];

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
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

export default function Home() {
  const latestInsights = insightsData.slice(0, 3);

  return (
    <div className="bg-white">
      {/* ===== HERO SECTION ===== */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden hero-mesh">
        <Spotlight
          className="-top-40 left-0 md:left-60 md:-top-20"
          fill="rgba(212,175,55,0.08)"
        />

        <div className="container-custom relative z-10 pt-24 pb-20 text-center">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div variants={itemVariants} className="mb-6">
              <span className="badge badge-gold">
                Venture Capital · Early Stage
              </span>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="text-4xl sm:text-5xl lg:text-[72px] font-extrabold leading-[1.05] tracking-tight mb-6 text-[#111827]"
            >
              Capital for{" "}
              <span className="text-gradient-gold">Builders</span>
              <br className="hidden sm:block" /> of Tomorrow
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="text-[#6B7280] text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed mb-10"
            >
              TR Capital backs early-stage founders in EdTech, Fintech, B2B
              SaaS, and Deep Tech — providing capital, conviction, and the
              long-term partnership needed to build category-defining companies.
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Link to="/contact-us" className="btn-primary text-base px-8 py-3.5">
                  Pitch Your Startup
                  <ArrowRight size={18} />
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Link to="/portfolio" className="btn-secondary text-base px-8 py-3.5">
                  View Portfolio
                </Link>
              </motion.div>
            </motion.div>

            {/* Stats */}
            <motion.div
              variants={itemVariants}
              className="mt-16 grid grid-cols-3 gap-8 max-w-lg mx-auto"
            >
              {[
                { value: "6+", label: "Portfolio Companies" },
                { value: "Seed", label: "Stage Focus" },
                { value: "₹∞", label: "Conviction" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-2xl sm:text-3xl font-bold text-gradient-gold">
                    {stat.value}
                  </div>
                  <div className="text-[#9CA3AF] text-xs sm:text-sm mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          <div className="w-5 h-8 rounded-full border-2 border-gray-200 flex items-start justify-center pt-1.5">
            <div className="w-1 h-2 bg-[#d4af37] rounded-full" />
          </div>
        </motion.div>
      </section>

      {/* ===== VALUE PROPOSITIONS ===== */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5 }}
            className="text-center mb-14"
          >
            <p className="text-[#d4af37] text-sm font-semibold uppercase tracking-widest mb-3">
              Why Founders Choose Us
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#111827]">
              Why Founders Choose TR Capital
            </h2>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {valueProps.map((prop) => {
              const Icon = prop.icon;
              return (
                <motion.div
                  key={prop.title}
                  variants={itemVariants}
                  className="card-premium group"
                >
                  <div className="w-12 h-12 rounded-xl bg-[rgba(212,175,55,0.1)] flex items-center justify-center mb-5 group-hover:bg-[rgba(212,175,55,0.15)] transition-colors">
                    <Icon size={22} className="text-[#d4af37]" />
                  </div>
                  <h3 className="text-[#111827] font-semibold text-lg mb-3">
                    {prop.title}
                  </h3>
                  <p className="text-[#6B7280] text-sm leading-relaxed">
                    {prop.description}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* ===== LATEST INSIGHTS ===== */}
      <section className="section-padding bg-[#F8F9FB]">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5 }}
            className="flex items-end justify-between mb-12"
          >
            <div>
              <p className="text-[#d4af37] text-sm font-semibold uppercase tracking-widest mb-3">
                Research
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#111827]">
                Latest Research
              </h2>
            </div>
            <Link
              to="/insights"
              className="hidden sm:flex items-center gap-2 text-[#6B7280] hover:text-[#d4af37] text-sm font-medium transition-colors group"
            >
              View All
              <ArrowRight
                size={15}
                className="group-hover:translate-x-1 transition-transform"
              />
            </Link>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {latestInsights.map((article) => (
              <motion.div key={article.slug} variants={itemVariants}>
                <Link
                  to={`/insights/${article.slug}`}
                  className="group block card-premium h-full overflow-hidden p-0"
                >
                  {/* Image */}
                  <div className="h-44 overflow-hidden">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                  </div>
                  {/* Content */}
                  <div className="p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <span
                        className={`badge ${tagColors[article.tag] || "badge-slate"}`}
                      >
                        {article.tag}
                      </span>
                    </div>
                    <h3 className="text-[#111827] font-semibold text-base leading-snug mb-2 line-clamp-2 group-hover:text-[#d4af37] transition-colors">
                      {article.title}
                    </h3>
                    <p className="text-[#9CA3AF] text-sm leading-relaxed line-clamp-2 mb-4">
                      {article.excerpt}
                    </p>
                    <div className="flex items-center gap-2 text-[#9CA3AF] text-xs">
                      <span>{article.date}</span>
                      <span>·</span>
                      <span>{article.readTime}</span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>

          <div className="sm:hidden mt-8 text-center">
            <Link to="/insights" className="btn-secondary">
              View All Research
            </Link>
          </div>
        </div>
      </section>

      {/* ===== CTA SECTION ===== */}
      <section className="section-padding bg-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[rgba(212,175,55,0.03)] via-transparent to-[rgba(13,148,136,0.03)]" />
        <div className="container-custom relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5 }}
          >
            <Building2
              size={40}
              className="text-[#d4af37] mx-auto mb-6 opacity-80"
            />
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#111827] mb-4">
              Ready to Build the Future?
            </h2>
            <p className="text-[#6B7280] text-lg mb-10 max-w-xl mx-auto">
              If you're building something extraordinary, we want to hear about
              it. Submit your pitch and we'll be in touch within 7 business
              days.
            </p>
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Link
                to="/contact-us"
                className="btn-primary text-base px-10 py-4"
              >
                Submit Your Pitch
                <ArrowRight size={18} />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
