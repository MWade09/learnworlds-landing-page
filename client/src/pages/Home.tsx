import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle, Users, TrendingUp, Zap, Shield, BarChart3, Smartphone } from "lucide-react";
import { motion } from "framer-motion";

/**
 * Modern Minimalist Design System
 * - Color Palette: White background, #1A1A1A text, #00D9FF teal accents
 * - Typography: Poppins (headlines), Inter (body)
 * - Spacing: 40-60px between sections, 16-24px between elements
 * - Animations: Powered by Framer Motion for smooth, physics-based interactions
 */

// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-[#1A1A1A] overflow-x-hidden">
      {/* Navigation */}
      <motion.nav 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-[#E5E5E5] shadow-sm"
      >
        <div className="container flex items-center justify-between py-4">
          <div className="text-2xl font-bold font-poppins tracking-tight">LearnWorlds</div>
          <div className="hidden md:flex items-center gap-8">
            {["Features", "Benefits", "Pricing"].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`} 
                className="text-sm font-medium hover:text-[#00D9FF] transition-colors relative group"
              >
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#00D9FF] transition-all group-hover:w-full"></span>
              </a>
            ))}
          </div>
          <motion.a 
            href="https://get.learnworlds.com/ai_unveiled" 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="btn-primary text-sm shadow-lg shadow-[#00D9FF]/20"
          >
            Get Started
          </motion.a>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section className="py-20 md:py-32 bg-white overflow-hidden">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Left: Text Content */}
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
            >
              <motion.h1 variants={fadeInUp} className="text-5xl md:text-6xl font-bold font-poppins mb-6 leading-tight">
                Create and Sell <span className="underline-accent">Online Courses</span> That Transform Lives
              </motion.h1>
              <motion.p variants={fadeInUp} className="text-lg text-gray-600 mb-8 leading-relaxed">
                LearnWorlds is the all-in-one platform for course creators, entrepreneurs, and businesses. Build engaging courses, manage students, and grow your revenue—all in one place.
              </motion.p>
              <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4">
                <motion.a 
                  href="https://get.learnworlds.com/ai_unveiled" 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="btn-primary inline-flex items-center justify-center gap-2 shadow-xl shadow-[#00D9FF]/30"
                >
                  Start Free Trial
                  <ArrowRight size={18} />
                </motion.a>
                <motion.button 
                  whileHover={{ scale: 1.02, backgroundColor: "#F5F5F5" }}
                  whileTap={{ scale: 0.98 }}
                  className="btn-secondary inline-flex items-center justify-center gap-2"
                >
                  Watch Demo
                </motion.button>
              </motion.div>
              <motion.p variants={fadeInUp} className="text-sm text-gray-500 mt-6 flex items-center gap-2">
                <CheckCircle size={14} className="text-[#00D9FF]" /> No credit card required. 30-day free trial.
              </motion.p>
            </motion.div>

            {/* Right: Hero Image */}
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              whileHover={{ y: -10 }}
            >
              <img 
                src="/images/hero-learning.png" 
                alt="Online learning illustration" 
                className="w-full h-auto rounded-2xl shadow-2xl shadow-gray-200"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 md:py-32 bg-[#F5F5F5]">
        <div className="container">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold font-poppins mb-4">
              Everything You Need to Succeed
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Comprehensive tools designed to help you create, market, and sell courses with confidence.
            </p>
          </motion.div>

          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
          >
            {[
              {
                icon: <Zap size={32} className="text-[#00D9FF]" />,
                title: "Easy Course Creation",
                description: "Build beautiful, interactive courses with drag-and-drop simplicity. No coding required.",
              },
              {
                icon: <Users size={32} className="text-[#00D9FF]" />,
                title: "Student Management",
                description: "Track progress, manage enrollments, and communicate with students all in one place.",
              },
              {
                icon: <TrendingUp size={32} className="text-[#00D9FF]" />,
                title: "Marketing Tools",
                description: "Built-in email marketing, landing pages, and affiliate tools to grow your business.",
              },
              {
                icon: <BarChart3 size={32} className="text-[#00D9FF]" />,
                title: "Advanced Analytics",
                description: "Detailed insights into student engagement, course performance, and revenue metrics.",
              },
              {
                icon: <Shield size={32} className="text-[#00D9FF]" />,
                title: "Secure & Reliable",
                description: "Enterprise-grade security, SSL encryption, and 99.9% uptime guarantee.",
              },
              {
                icon: <Smartphone size={32} className="text-[#00D9FF]" />,
                title: "Mobile Responsive",
                description: "Your courses look perfect on all devices—desktop, tablet, and mobile.",
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
              >
                <motion.div
                  whileHover={{ y: -10, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)" }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="bg-white p-8 rounded-xl shadow-sm border border-[#E5E5E5] transition-colors hover:border-[#00D9FF]/30 h-full"
                >
                  <div className="mb-4 p-3 bg-[#00D9FF]/10 rounded-lg w-fit">{feature.icon}</div>
                  <h3 className="text-xl font-bold font-poppins mb-3">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="benefits" className="py-20 md:py-32 bg-white">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Left: Image */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <img 
                src="/images/features.png" 
                alt="Features illustration" 
                className="w-full h-auto rounded-lg hover:scale-[1.02] transition-transform duration-500"
              />
            </motion.div>

            {/* Right: Text Content */}
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
            >
              <motion.h2 variants={fadeInUp} className="text-4xl md:text-5xl font-bold font-poppins mb-8">
                Why Choose LearnWorlds?
              </motion.h2>

              <div className="space-y-6">
                {[
                  {
                    title: "Flexible Pricing",
                    description: "Set your own course prices, offer discounts, and manage payment methods with ease.",
                  },
                  {
                    title: "Global Reach",
                    description: "Reach students worldwide with multi-language support and international payment processing.",
                  },
                  {
                    title: "Community Features",
                    description: "Build engaged communities with discussion forums, peer interactions, and social learning.",
                  },
                  {
                    title: "Gamification",
                    description: "Increase engagement with badges, certificates, leaderboards, and progress tracking.",
                  },
                ].map((benefit, index) => (
                  <motion.div 
                    key={index} 
                    variants={fadeInUp}
                    className="flex gap-4 group"
                  >
                    <div className="mt-1">
                      <CheckCircle size={24} className="text-[#00D9FF] group-hover:scale-110 transition-transform" />
                    </div>
                    <div>
                      <h3 className="font-bold font-poppins mb-2 group-hover:text-[#00D9FF] transition-colors">{benefit.title}</h3>
                      <p className="text-gray-600">{benefit.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 md:py-32 bg-[#F5F5F5]">
        <div className="container">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold font-poppins mb-4">
              Trusted by Thousands of Course Creators
            </h2>
            <p className="text-lg text-gray-600">
              Join successful educators and entrepreneurs who are building thriving online businesses.
            </p>
          </motion.div>

          <motion.div 
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            {[
              {
                quote: "LearnWorlds transformed my teaching. I went from zero to six figures in revenue within a year.",
                author: "Sarah Johnson",
                role: "Online Course Creator",
              },
              {
                quote: "The platform is intuitive, powerful, and the support team is amazing. Highly recommended!",
                author: "Michael Chen",
                role: "Business Coach",
              },
              {
                quote: "Finally, a platform that handles everything—from course creation to student management to payments.",
                author: "Emma Rodriguez",
                role: "Corporate Trainer",
              },
            ].map((testimonial, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
              >
                <motion.div
                  whileHover={{ y: -5 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="bg-white p-8 rounded-xl shadow-sm border border-[#E5E5E5] relative h-full"
                >
                  <div className="absolute top-6 right-8 text-6xl text-[#00D9FF]/10 font-serif">"</div>
                  <p className="text-gray-600 mb-6 italic relative z-10">"{testimonial.quote}"</p>
                  <div>
                    <p className="font-bold font-poppins">{testimonial.author}</p>
                    <p className="text-sm text-gray-500">{testimonial.role}</p>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 md:py-32 bg-white">
        <div className="container">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold font-poppins mb-4">
              Simple, Transparent Pricing
            </h2>
            <p className="text-lg text-gray-600">
              Choose the plan that fits your needs. All plans include a 30-day free trial.
            </p>
          </motion.div>

          <motion.div 
            className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            {[
              {
                name: "Starter",
                price: "$99",
                period: "/month",
                description: "Perfect for beginners",
                features: ["Up to 5 courses", "Unlimited students", "Basic analytics", "Email support"],
                cta: "Start Free Trial",
              },
              {
                name: "Professional",
                price: "$299",
                period: "/month",
                description: "For growing businesses",
                features: ["Unlimited courses", "Advanced analytics", "Marketing tools", "Priority support", "Custom branding"],
                cta: "Start Free Trial",
                highlighted: true,
              },
              {
                name: "Enterprise",
                price: "Custom",
                period: "pricing",
                description: "For large organizations",
                features: ["Everything in Pro", "Dedicated support", "Custom integrations", "SLA guarantee"],
                cta: "Contact Sales",
              },
            ].map((plan, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
              >
                <motion.div
                  whileHover={{ y: -15 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className={`rounded-xl border-2 p-8 transition-colors duration-300 h-full flex flex-col ${
                    plan.highlighted
                      ? "border-[#00D9FF] bg-white shadow-xl z-10"
                      : "border-[#E5E5E5] bg-white hover:shadow-lg hover:border-[#00D9FF]/50"
                  }`}
                >
                  {plan.highlighted && (
                    <div className="inline-block bg-[#00D9FF] text-[#1A1A1A] px-4 py-1 rounded-full text-sm font-bold mb-4 shadow-md w-fit">
                      Most Popular
                    </div>
                  )}
                  <h3 className="text-2xl font-bold font-poppins mb-2">{plan.name}</h3>
                  <p className="text-gray-600 text-sm mb-6">{plan.description}</p>
                  <div className="mb-6">
                    <span className="text-5xl font-bold font-poppins">{plan.price}</span>
                    <span className="text-gray-600 ml-2">{plan.period}</span>
                  </div>
                  <div className="mt-auto">
                    <motion.a
                      href="https://get.learnworlds.com/ai_unveiled"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className={`w-full block text-center py-3 rounded-lg font-semibold transition-all duration-200 mb-8 ${
                        plan.highlighted
                          ? "btn-primary shadow-lg shadow-[#00D9FF]/20"
                          : "btn-secondary"
                      }`}
                    >
                      {plan.cta}
                    </motion.a>
                    <ul className="space-y-4">
                      {plan.features.map((feature, i) => (
                        <li key={i} className="flex items-center gap-3">
                          <CheckCircle size={18} className="text-[#00D9FF] flex-shrink-0" />
                          <span className="text-gray-700">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Success Stories Section */}
      <section className="py-20 md:py-32 bg-[#F5F5F5]">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Left: Image */}
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <img 
                src="/images/success-stories.png" 
                alt="Success stories illustration" 
                className="w-full h-auto rounded-2xl"
              />
            </motion.div>

            {/* Right: Text Content */}
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
            >
              <motion.h2 variants={fadeInUp} className="text-4xl md:text-5xl font-bold font-poppins mb-8">
                Real Success Stories
              </motion.h2>
              <motion.p variants={fadeInUp} className="text-lg text-gray-600 mb-8">
                LearnWorlds has helped thousands of educators and entrepreneurs build thriving online businesses. From earning their first dollar to six-figure revenues, our creators are transforming lives through education.
              </motion.p>
              <motion.ul variants={staggerContainer} className="space-y-4 mb-8">
                {[
                  "Average course creator earns $2,000+ per month",
                  "500,000+ students learning on the platform",
                  "Courses available in 100+ countries",
                  "95% customer satisfaction rate",
                ].map((stat, index) => (
                  <motion.li key={index} variants={fadeInUp} className="flex items-center gap-3">
                    <CheckCircle size={20} className="text-[#00D9FF] flex-shrink-0" />
                    <span className="text-gray-700 font-medium">{stat}</span>
                  </motion.li>
                ))}
              </motion.ul>
              <motion.a 
                href="https://get.learnworlds.com/ai_unveiled" 
                variants={fadeInUp}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary inline-flex items-center gap-2 shadow-lg shadow-[#00D9FF]/20"
              >
                Join Our Community
                <ArrowRight size={18} />
              </motion.a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 md:py-32 bg-white">
        <motion.div 
          className="container text-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
        >
          <motion.h2 variants={fadeInUp} className="text-4xl md:text-5xl font-bold font-poppins mb-6">
            Ready to Start Your Course Business?
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
            Join thousands of successful course creators. Get started with a free 30-day trial—no credit card required.
          </motion.p>
          <motion.a 
            href="https://get.learnworlds.com/ai_unveiled" 
            variants={fadeInUp}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-primary inline-flex items-center gap-2 text-lg px-10 py-4 shadow-xl shadow-[#00D9FF]/30"
          >
            Start Your Free Trial Today
            <ArrowRight size={20} />
          </motion.a>
          <motion.p variants={fadeInUp} className="text-gray-500 text-sm mt-6">
            Questions? <a href="https://get.learnworlds.com/ai_unveiled" className="text-[#00D9FF] hover:underline">Contact our sales team</a>
          </motion.p>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1A1A1A] text-white py-12">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="font-bold font-poppins mb-4 text-xl">LearnWorlds</h4>
              <p className="text-gray-400 text-sm">The all-in-one platform for course creators.</p>
            </div>
            <div>
              <h5 className="font-semibold mb-4 text-[#00D9FF]">Product</h5>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="https://get.learnworlds.com/ai_unveiled" className="hover:text-white transition-colors hover:translate-x-1 inline-block">Features</a></li>
                <li><a href="https://get.learnworlds.com/ai_unveiled" className="hover:text-white transition-colors hover:translate-x-1 inline-block">Pricing</a></li>
                <li><a href="https://get.learnworlds.com/ai_unveiled" className="hover:text-white transition-colors hover:translate-x-1 inline-block">Security</a></li>
              </ul>
            </div>
            <div>
              <h5 className="font-semibold mb-4 text-[#00D9FF]">Company</h5>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="https://get.learnworlds.com/ai_unveiled" className="hover:text-white transition-colors hover:translate-x-1 inline-block">About</a></li>
                <li><a href="https://get.learnworlds.com/ai_unveiled" className="hover:text-white transition-colors hover:translate-x-1 inline-block">Blog</a></li>
                <li><a href="https://get.learnworlds.com/ai_unveiled" className="hover:text-white transition-colors hover:translate-x-1 inline-block">Contact</a></li>
              </ul>
            </div>
            <div>
              <h5 className="font-semibold mb-4 text-[#00D9FF]">Legal</h5>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="https://get.learnworlds.com/ai_unveiled" className="hover:text-white transition-colors hover:translate-x-1 inline-block">Privacy</a></li>
                <li><a href="https://get.learnworlds.com/ai_unveiled" className="hover:text-white transition-colors hover:translate-x-1 inline-block">Terms</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-700 pt-8 text-center text-gray-400 text-sm">
            <p>&copy; 2024 LearnWorlds Affiliate. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
