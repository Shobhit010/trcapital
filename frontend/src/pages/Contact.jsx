import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ArrowLeft,
  CheckCircle,
  Loader2,
  MapPin,
  Mail,
  Phone,
  ChevronDown,
} from "lucide-react";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

const SECTORS = [
  "B2B SaaS",
  "Fintech",
  "EdTech",
  "HealthTech",
  "Consumer",
  "Deep Tech",
  "AI/ML",
  "Other",
];

const initialFormData = {
  fullName: "",
  email: "",
  linkedin: "",
  companyName: "",
  sector: "",
  problemGap: "",
  solution: "",
  deckLink: "",
};

const stepVariants = {
  enter: { x: 40, opacity: 0 },
  center: { x: 0, opacity: 1 },
  exit: { x: -40, opacity: 0 },
};

function InputField({ label, error, ...props }) {
  return (
    <div>
      <label className="block text-[#94a3b8] text-xs font-semibold uppercase tracking-widest mb-2">
        {label}
      </label>
      <input
        {...props}
        className={`input-field ${error ? "error" : ""}`}
      />
      {error && (
        <p className="mt-1.5 text-red-400 text-xs">{error}</p>
      )}
    </div>
  );
}

function TextareaField({ label, error, ...props }) {
  return (
    <div>
      <label className="block text-[#94a3b8] text-xs font-semibold uppercase tracking-widest mb-2">
        {label}
      </label>
      <textarea
        {...props}
        rows={5}
        className={`input-field resize-vertical ${error ? "error" : ""}`}
        style={{ minHeight: 120 }}
      />
      {error && (
        <p className="mt-1.5 text-red-400 text-xs">{error}</p>
      )}
    </div>
  );
}

export default function Contact() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState(initialFormData);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [submissionError, setSubmissionError] = useState("");

  const handleChange = (field) => (e) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const validate = (fields) => {
    const newErrors = {};
    fields.forEach((field) => {
      const value = formData[field]?.trim();
      if (!value) {
        newErrors[field] = "This field is required.";
      } else if (field === "email") {
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
          newErrors[field] = "Please enter a valid email address.";
        }
      } else if (field === "deckLink") {
        if (!/^https?:\/\/.+/.test(value)) {
          newErrors[field] =
            "Please enter a valid URL (starting with http:// or https://)";
        }
      }
    });
    return newErrors;
  };

  const handleNext = () => {
    let stepFields = [];
    if (step === 1) stepFields = ["fullName", "email", "linkedin"];
    if (step === 2) stepFields = ["companyName", "sector"];

    const newErrors = validate(stepFields);
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    setErrors({});
    setStep((s) => s + 1);
  };

  const handleBack = () => {
    setErrors({});
    setStep((s) => s - 1);
  };

  const handleSubmit = async () => {
    const stepFields = ["problemGap", "solution", "deckLink"];
    const newErrors = validate(stepFields);
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsSubmitting(true);
    setSubmissionError("");

    try {
      const response = await fetch(`${API_URL}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setIsSuccess(true);
      } else {
        const data = await response.json();
        setSubmissionError(
          data.error || "Something went wrong. Please try again later."
        );
      }
    } catch {
      setSubmissionError(
        "Connection failed. Please check your internet and try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const progressPercent = (step / 3) * 100;

  return (
    <div className="bg-[#0a0f1e] min-h-screen">
      <div className="container-custom pt-28 pb-20">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <span className="badge badge-gold mb-4 inline-block">
            Pitch Submission
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold text-[#f1f5f9] mb-4">
            Submit Your <span className="text-gradient-gold">Pitch</span>
          </h1>
          <p className="text-[#94a3b8] text-lg max-w-xl">
            Tell us about your startup. We review every submission and respond
            within 7 business days.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* ===== LEFT: FORM ===== */}
          <div>
            {isSuccess ? (
              /* Success State */
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="card-premium text-center py-12"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", delay: 0.2, stiffness: 200 }}
                >
                  <CheckCircle
                    size={56}
                    className="text-emerald-400 mx-auto mb-6"
                  />
                </motion.div>
                <h2 className="text-2xl font-bold text-[#f1f5f9] mb-3">
                  Pitch Received!
                </h2>
                <p className="text-[#94a3b8] max-w-sm mx-auto">
                  Thank you for submitting your startup pitch. We'll review
                  your submission and be in touch within 7 business days.
                </p>
              </motion.div>
            ) : (
              <div className="card-premium">
                {/* Progress Bar */}
                <div className="mb-8">
                  <div className="flex justify-between text-xs text-[#64748b] mb-2">
                    <span>Step {step} of 3</span>
                    <span>
                      {step === 1
                        ? "Founder Info"
                        : step === 2
                        ? "Company Info"
                        : "Pitch Details"}
                    </span>
                  </div>
                  <div className="h-1.5 bg-[#1a2236] rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-[#d4af37] to-[#f0d060] rounded-full"
                      initial={false}
                      animate={{ width: `${progressPercent}%` }}
                      transition={{ duration: 0.3, ease: "easeOut" }}
                    />
                  </div>
                </div>

                {/* Form Steps */}
                <AnimatePresence mode="wait">
                  {step === 1 && (
                    <motion.div
                      key="step1"
                      variants={stepVariants}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      transition={{ duration: 0.3, ease: "easeOut" }}
                      className="space-y-5"
                    >
                      <h3 className="text-[#f1f5f9] font-semibold text-lg mb-6">
                        Tell us about yourself
                      </h3>
                      <InputField
                        label="Full Name"
                        type="text"
                        placeholder="Priya Sharma"
                        value={formData.fullName}
                        onChange={handleChange("fullName")}
                        error={errors.fullName}
                      />
                      <InputField
                        label="Email Address"
                        type="email"
                        placeholder="priya@startup.com"
                        value={formData.email}
                        onChange={handleChange("email")}
                        error={errors.email}
                      />
                      <InputField
                        label="LinkedIn Profile URL"
                        type="url"
                        placeholder="https://linkedin.com/in/yourprofile"
                        value={formData.linkedin}
                        onChange={handleChange("linkedin")}
                        error={errors.linkedin}
                      />
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={handleNext}
                        className="btn-primary w-full mt-2 justify-center"
                      >
                        Next
                        <ArrowRight size={16} />
                      </motion.button>
                    </motion.div>
                  )}

                  {step === 2 && (
                    <motion.div
                      key="step2"
                      variants={stepVariants}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      transition={{ duration: 0.3, ease: "easeOut" }}
                      className="space-y-5"
                    >
                      <h3 className="text-[#f1f5f9] font-semibold text-lg mb-6">
                        About your company
                      </h3>
                      <InputField
                        label="Company Name"
                        type="text"
                        placeholder="StartupXYZ"
                        value={formData.companyName}
                        onChange={handleChange("companyName")}
                        error={errors.companyName}
                      />
                      {/* Sector Select */}
                      <div>
                        <label className="block text-[#94a3b8] text-xs font-semibold uppercase tracking-widest mb-2">
                          Sector
                        </label>
                        <div className="relative">
                          <select
                            value={formData.sector}
                            onChange={handleChange("sector")}
                            className={`input-field appearance-none pr-10 ${
                              errors.sector ? "error" : ""
                            }`}
                          >
                            <option value="" disabled>
                              Select a sector...
                            </option>
                            {SECTORS.map((s) => (
                              <option
                                key={s}
                                value={s}
                                className="bg-[#1a2236] text-[#f1f5f9]"
                              >
                                {s}
                              </option>
                            ))}
                          </select>
                          <ChevronDown
                            size={16}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-[#64748b] pointer-events-none"
                          />
                        </div>
                        {errors.sector && (
                          <p className="mt-1.5 text-red-400 text-xs">
                            {errors.sector}
                          </p>
                        )}
                      </div>

                      <div className="flex gap-3 pt-2">
                        <button
                          onClick={handleBack}
                          className="btn-ghost flex-1 justify-center border border-white/10"
                        >
                          <ArrowLeft size={15} />
                          Back
                        </button>
                        <motion.button
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={handleNext}
                          className="btn-primary flex-1 justify-center"
                        >
                          Next
                          <ArrowRight size={15} />
                        </motion.button>
                      </div>
                    </motion.div>
                  )}

                  {step === 3 && (
                    <motion.div
                      key="step3"
                      variants={stepVariants}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      transition={{ duration: 0.3, ease: "easeOut" }}
                      className="space-y-5"
                    >
                      <h3 className="text-[#f1f5f9] font-semibold text-lg mb-6">
                        Your pitch
                      </h3>
                      <TextareaField
                        label="Problem / Market Gap"
                        placeholder="What problem are you solving? How large is the market opportunity?"
                        value={formData.problemGap}
                        onChange={handleChange("problemGap")}
                        error={errors.problemGap}
                      />
                      <TextareaField
                        label="Your Solution"
                        placeholder="How does your product or service solve this problem?"
                        value={formData.solution}
                        onChange={handleChange("solution")}
                        error={errors.solution}
                      />
                      <InputField
                        label="Pitch Deck Link"
                        type="url"
                        placeholder="https://drive.google.com/file/d/..."
                        value={formData.deckLink}
                        onChange={handleChange("deckLink")}
                        error={errors.deckLink}
                      />

                      {submissionError && (
                        <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-sm">
                          {submissionError}
                        </div>
                      )}

                      <div className="flex gap-3 pt-2">
                        <button
                          onClick={handleBack}
                          disabled={isSubmitting}
                          className="btn-ghost flex-1 justify-center border border-white/10 disabled:opacity-50"
                        >
                          <ArrowLeft size={15} />
                          Back
                        </button>
                        <motion.button
                          whileHover={!isSubmitting ? { scale: 1.02 } : {}}
                          whileTap={!isSubmitting ? { scale: 0.98 } : {}}
                          onClick={handleSubmit}
                          disabled={isSubmitting}
                          className="btn-primary flex-1 justify-center disabled:opacity-60 disabled:cursor-not-allowed"
                        >
                          {isSubmitting ? (
                            <>
                              <Loader2 size={15} className="animate-spin" />
                              Submitting...
                            </>
                          ) : (
                            <>
                              Submit Pitch
                              <ArrowRight size={15} />
                            </>
                          )}
                        </motion.button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )}
          </div>

          {/* ===== RIGHT: MAP + INFO ===== */}
          <div className="hidden lg:block space-y-6">
            {/* Google Maps Embed */}
            <div className="rounded-2xl overflow-hidden border border-white/[0.06] h-64">
              <iframe
                title="TR Capital Office Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3501.674!2d77.2090!3d28.6139!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDM2JzUwLjAiTiA3N8KwMTInMzIuNCJF!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0, filter: "invert(0.9) hue-rotate(180deg)" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            {/* Info Card */}
            <div className="card-premium space-y-5">
              <h3 className="text-[#f1f5f9] font-semibold text-lg mb-1">
                Get in Touch
              </h3>
              <p className="text-[#94a3b8] text-sm leading-relaxed">
                Prefer to reach out directly? We're always open to founder
                conversations. Drop us an email or connect on LinkedIn.
              </p>

              <div className="space-y-4 pt-2">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[rgba(212,175,55,0.1)] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <MapPin size={16} className="text-[#d4af37]" />
                  </div>
                  <div>
                    <p className="text-[#94a3b8] text-sm font-medium mb-0.5">
                      Office
                    </p>
                    <p className="text-[#64748b] text-sm">
                      New Delhi, India
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[rgba(212,175,55,0.1)] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Mail size={16} className="text-[#d4af37]" />
                  </div>
                  <div>
                    <p className="text-[#94a3b8] text-sm font-medium mb-0.5">
                      Email
                    </p>
                    <a
                      href="mailto:info@trcapital.in"
                      className="text-[#64748b] text-sm hover:text-[#d4af37] transition-colors"
                    >
                      info@trcapital.in
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[rgba(212,175,55,0.1)] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Phone size={16} className="text-[#d4af37]" />
                  </div>
                  <div>
                    <p className="text-[#94a3b8] text-sm font-medium mb-0.5">
                      Response Time
                    </p>
                    <p className="text-[#64748b] text-sm">
                      Within 7 business days
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
