import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import TrustedBrands from '@/components/TrustedBrands';
import Features from '@/components/Features';
import HowItWorks from '@/components/HowItWorks';
import Testimonials from '@/components/Testimonials';
import Pricing from '@/components/Pricing';
import FinalCTA from '@/components/FinalCTA';
import Footer from '@/components/Footer';
import ScrollToAnchor from '@/components/ScrollToAnchor';
import { motion } from 'framer-motion';
import { Zap, Lock, Code2, FileCheck } from 'lucide-react';

function DeveloperExperience() {
  const features = [
    {
      icon: Zap,
      title: "Under 50ms Latency",
      description: "Lightning-fast API response times across the ASEAN backbone for real-time transaction processing."
    },
    {
      icon: Code2,
      title: "Interactive API Reference",
      description: "Comprehensive documentation with Postman collections and code examples in Node.js, Python, Go, and PHP."
    },
    {
      icon: FileCheck,
      title: "Complete Sandbox",
      description: "Isolated sandbox environment to simulate all local payment flows, currency conversions, and regulatory responses."
    },
    {
      icon: Lock,
      title: "PCI DSS Level 1",
      description: "Enterprise-grade security certified and compliant with all regional regulatory requirements."
    }
  ];

  return (
    <section id="developers" className="py-20 px-6 bg-[var(--bg-dark)]">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h3 className="text-sm font-semibold text-[var(--primary-color)] tracking-wider uppercase mb-4">
            DEVELOPER EXPERIENCE
          </h3>
          <h2 className="text-4xl md:text-5xl font-bold text-[var(--text-primary)] mb-6">
            Built by Developers, for the Future of ASEAN Fintech
          </h2>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
                className="bg-[var(--bg-card)] border border-[var(--bg-muted)] rounded-lg p-8 hover:border-[var(--border-primary)] transition-all duration-300 group"
              >
                <div className="mb-6">
                  <div className="w-12 h-12 bg-[var(--primary-color)]/10 rounded-lg flex items-center justify-center group-hover:bg-[var(--primary-color)]/20 transition-colors duration-300">
                    <IconComponent className="w-6 h-6 text-[var(--primary-color)]" />
                  </div>
                </div>
                
                <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-4 group-hover:text-[var(--primary-color)] transition-colors duration-300">
                  {feature.title}
                </h3>
                
                <p className="text-[var(--text-secondary)] leading-relaxed text-sm">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Security() {
  return (
    <section className="py-20 px-6 bg-[var(--bg-gray-900)]">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h3 className="text-sm font-semibold text-[var(--primary-color)] tracking-wider uppercase mb-4">
            SECURITY & COMPLIANCE
          </h3>
          <h2 className="text-4xl md:text-5xl font-bold text-[var(--text-primary)] mb-6">
            Trust is Our Foundation
          </h2>
          <p className="text-xl text-[var(--text-secondary)] max-w-3xl mx-auto">
            Regulatory excellence in every market with global certifications and regional partnerships.
          </p>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-[var(--bg-card)] border border-[var(--bg-muted)] rounded-lg p-8"
          >
            <h3 className="text-2xl font-bold text-[var(--text-primary)] mb-6">Certifications</h3>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-[var(--primary-color)] rounded-full mt-2 flex-shrink-0"></div>
                <span className="text-[var(--text-secondary)]">PCI DSS Level 1 Certified</span>
              </li>
              <li className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-[var(--primary-color)] rounded-full mt-2 flex-shrink-0"></div>
                <span className="text-[var(--text-secondary)]">ISO 27001 Compliant</span>
              </li>
              <li className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-[var(--primary-color)] rounded-full mt-2 flex-shrink-0"></div>
                <span className="text-[var(--text-secondary)]">SOC 2 Type II Audited</span>
              </li>
            </ul>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-[var(--bg-card)] border border-[var(--bg-muted)] rounded-lg p-8"
          >
            <h3 className="text-2xl font-bold text-[var(--text-primary)] mb-6">Regional Compliance</h3>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-[var(--primary-color)] rounded-full mt-2 flex-shrink-0"></div>
                <span className="text-[var(--text-secondary)]">MAS (Singapore)</span>
              </li>
              <li className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-[var(--primary-color)] rounded-full mt-2 flex-shrink-0"></div>
                <span className="text-[var(--text-secondary)]">OJK (Indonesia)</span>
              </li>
              <li className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-[var(--primary-color)] rounded-full mt-2 flex-shrink-0"></div>
                <span className="text-[var(--text-secondary)]">BNM (Malaysia)</span>
              </li>
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <ScrollToAnchor />
      <div className="min-h-screen bg-gray-900 text-white">
        <Navigation />
        <main>
          <Hero />
          <TrustedBrands />
          <Features />
          <HowItWorks />
          <DeveloperExperience />
          <Testimonials />
          <Security />
          <Pricing />
          <FinalCTA />
        </main>
        <Footer />
      </div>
    </>
  );
}

