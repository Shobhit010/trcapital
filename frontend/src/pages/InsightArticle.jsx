import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Clock, Calendar, Mail } from "lucide-react";
import insightsData from "../data/insightsData";

const tagColors = {
  "Market Trends": "badge-gold",
  Talent: "badge-slate",
  "Deep Tech": "badge-violet",
  Fundraising: "badge-teal",
  Fintech: "badge-teal",
  Growth: "badge-gold",
};

export default function InsightArticle() {
  const { slug } = useParams();
  const [email, setEmail] = useState("");

  const article = insightsData.find((a) => a.slug === slug);

  if (!article) {
    return (
      <div className="bg-white min-h-screen flex items-center justify-center">
        <div className="text-center px-6">
          <h1 className="text-3xl font-bold text-[#111827] mb-4">
            Article not found.
          </h1>
          <p className="text-[#6B7280] mb-8">
            The article you're looking for doesn't exist or may have been
            removed.
          </p>
          <Link to="/insights" className="btn-primary inline-flex">
            <ArrowLeft size={16} />
            Back to Research
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen">
      <div className="container-custom pt-28 pb-20">
        {/* Back Link */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
        >
          <Link
            to="/insights"
            className="inline-flex items-center gap-2 text-[#6B7280] hover:text-[#d4af37] text-sm font-medium transition-colors mb-10 group"
          >
            <ArrowLeft
              size={15}
              className="group-hover:-translate-x-1 transition-transform"
            />
            Back to Research
          </Link>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          {/* Article Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-8"
          >
            <span
              className={`badge ${tagColors[article.tag] || "badge-slate"} mb-4 inline-block`}
            >
              {article.tag}
            </span>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#111827] mb-5 leading-tight">
              {article.title}
            </h1>

            <div className="flex items-center gap-5 text-[#9CA3AF] text-sm">
              <div className="flex items-center gap-2">
                <Calendar size={14} />
                <span>{article.date}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock size={14} />
                <span>{article.readTime}</span>
              </div>
            </div>
          </motion.div>

          {/* Hero Image */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="mb-10 rounded-2xl overflow-hidden h-[400px] border border-[#E5E7EB]"
          >
            <img
              src={article.image}
              alt={article.title}
              className="w-full h-full object-cover"
            />
          </motion.div>

          {/* Excerpt (Lead) */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-[#4B5563] text-xl leading-relaxed mb-10 font-medium border-l-4 border-[#d4af37] pl-5"
          >
            {article.excerpt}
          </motion.p>

          {/* Article Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            {article.content}
          </motion.div>

          {/* Footer nav */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-16 pt-10 border-t border-gray-100"
          >
            <Link
              to="/insights"
              className="btn-ghost inline-flex items-center gap-2"
            >
              <ArrowLeft size={15} />
              All Research
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Newsletter CTA */}
      <section className="section-padding bg-[#F8F9FB]">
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
            <h2 className="text-2xl font-bold text-[#111827] mb-3">
              Stay Ahead of the Market
            </h2>
            <p className="text-[#6B7280] mb-6">
              Get TR Capital's research delivered to your inbox. No spam.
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
          </motion.div>
        </div>
      </section>
    </div>
  );
}
