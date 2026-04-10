import { motion } from "framer-motion";
import {
  Rocket,
  Users,
  TrendingUp,
  Cpu,
  Heart,
  DollarSign,
  ShoppingBag,
  Code,
  Brain,
  Building,
  Check,
} from "lucide-react";

const pillars = [
  {
    icon: Rocket,
    title: "Invest at Seed",
    description:
      "We write our first check at the earliest possible stage — idea to pre-seed. We want to be there from day zero.",
  },
  {
    icon: Users,
    title: "Back Unconventional Teams",
    description:
      "The founders who build category-defining companies rarely look like the ones who came before. We actively seek them out.",
  },
  {
    icon: TrendingUp,
    title: "Support Through Series B",
    description:
      "We don't disappear after the first check. We remain active partners — helping with follow-on fundraising, hiring, and strategy through your growth stages.",
  },
  {
    icon: Check,
    title: "Concentrated Portfolio",
    description:
      "We make fewer, higher-conviction bets. Our founders get more time, attention, and resources than any typical spray-and-pray fund.",
  },
];

const sectors = [
  {
    icon: Building,
    name: "B2B SaaS",
    description:
      "Vertical SaaS and horizontal tools that create durable workflow moats.",
  },
  {
    icon: DollarSign,
    name: "Fintech",
    description:
      "Credit infrastructure, embedded finance, and digital-native financial services.",
  },
  {
    icon: Brain,
    name: "EdTech",
    description:
      "Adaptive learning, workforce training, and credentialing for the next generation.",
  },
  {
    icon: Cpu,
    name: "Deep Tech",
    description:
      "AI/ML applications with defensible technical moats and compounding data advantages.",
  },
  {
    icon: Heart,
    name: "Healthcare",
    description:
      "Digital health infrastructure, diagnostics, and care delivery for India's massive patient population.",
  },
  {
    icon: ShoppingBag,
    name: "Consumer",
    description:
      "Brand-led consumer companies with strong unit economics and organic community flywheel.",
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 25 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export default function Partnerships() {
  return (
    <div className="bg-[#0a0f1e]">
      {/* Page Header */}
      <section className="relative min-h-[50vh] flex items-center hero-mesh pt-24 pb-16">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <span className="badge badge-teal mb-5 inline-block">
              Investment Philosophy
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#f1f5f9] leading-tight mb-6">
              Our Investment{" "}
              <span className="text-gradient-gold">Philosophy</span>
            </h1>
            <p className="text-[#94a3b8] text-lg sm:text-xl max-w-2xl leading-relaxed">
              We invest in people before products. We believe the quality of a
              founding team — their depth of conviction, speed of learning, and
              ability to attract talent — is the single greatest predictor of
              startup success.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="section-padding bg-[#0a0f1e]">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            {/* Left: Text */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl font-bold text-[#f1f5f9] mb-6">
                How We Think About{" "}
                <span className="text-gradient-gold">Capital Deployment</span>
              </h2>
              <div className="space-y-4 text-[#94a3b8] leading-relaxed">
                <p>
                  Most venture funds talk about "adding value." We prefer to
                  talk about what we actually do: show up when it matters,
                  connect founders to people who can move the needle, and
                  provide unflinching honesty when the path ahead is unclear.
                </p>
                <p>
                  Our portfolio is intentionally concentrated. We make fewer
                  bets per year than most funds our size — which means we can
                  give each founder more of our time and attention. We don't
                  believe in writing checks and disappearing.
                </p>
                <p>
                  We focus on the Indian market, with particular attention to
                  Tier 2 and Tier 3 cities where digital penetration is growing
                  fastest and where the most overlooked founders are building.
                  We believe India's next wave of breakout companies will come
                  from places that most VCs aren't visiting.
                </p>
              </div>
            </motion.div>

            {/* Right: Pillars */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              className="space-y-4"
            >
              {pillars.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <motion.div
                    key={pillar.title}
                    variants={itemVariants}
                    className="flex gap-4 p-5 rounded-xl border border-white/[0.06] bg-[#111827] hover:border-[rgba(212,175,55,0.2)] transition-all group"
                  >
                    <div className="w-10 h-10 rounded-lg bg-[rgba(212,175,55,0.1)] flex items-center justify-center flex-shrink-0 group-hover:bg-[rgba(212,175,55,0.15)] transition-colors">
                      <Icon size={18} className="text-[#d4af37]" />
                    </div>
                    <div>
                      <h3 className="text-[#f1f5f9] font-semibold text-sm mb-1">
                        {pillar.title}
                      </h3>
                      <p className="text-[#94a3b8] text-sm leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Sectors We Back */}
      <section className="section-padding bg-[#0f172a]">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5 }}
            className="text-center mb-14"
          >
            <p className="text-[#d4af37] text-sm font-semibold uppercase tracking-widest mb-3">
              Where We Play
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#f1f5f9] mb-4">
              Sectors We Back
            </h2>
            <p className="text-[#94a3b8] max-w-xl mx-auto">
              We concentrate our portfolio in high-conviction sectors where we
              have deep pattern recognition, networks, and genuine operator
              experience.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {sectors.map((sector) => {
              const Icon = sector.icon;
              return (
                <motion.div
                  key={sector.name}
                  variants={itemVariants}
                  className="card-premium group cursor-default"
                >
                  <div className="w-12 h-12 rounded-xl bg-[rgba(13,148,136,0.1)] flex items-center justify-center mb-4 group-hover:bg-[rgba(13,148,136,0.15)] transition-colors">
                    <Icon size={22} className="text-[#14b8a6]" />
                  </div>
                  <h3 className="text-[#f1f5f9] font-semibold text-lg mb-2">
                    {sector.name}
                  </h3>
                  <p className="text-[#94a3b8] text-sm leading-relaxed">
                    {sector.description}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* CTA Strip */}
      <section className="py-16 bg-[#0a0f1e]">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-2xl sm:text-3xl font-bold text-[#f1f5f9] mb-4">
              Building in one of these sectors?
            </h2>
            <p className="text-[#94a3b8] mb-8">
              We'd love to learn about what you're working on.
            </p>
            <motion.a
              href="/contact-us"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="btn-primary inline-flex"
            >
              Submit Your Pitch
            </motion.a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
