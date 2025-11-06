import { motion } from 'framer-motion';
import { FileText, Globe, MessageCircle, BarChart3, Users, CheckCircle } from 'lucide-react';

function Features() {
  const features = [
    {
      icon: Globe,
      title: "100+ Local Payment Methods",
      description: "Accept e-wallets (GrabPay, GoPay, ShopeePay), bank transfers (InstaPay, PromptPay), and local card schemes with a single API call."
    },
    {
      icon: BarChart3,
      title: "Real-Time Cross-Border FX",
      description: "Instantly convert and settle funds between 10+ ASEAN currencies (IDR, VND, PHP) with transparent, competitive mid-market rates."
    },
    {
      icon: CheckCircle,
      title: "Local Compliance Engine",
      description: "Automated KYC/AML screening and localized compliance reporting, keeping you compliant with MAS, OJK, BSP, and BNM standards."
    },
    {
      icon: Users,
      title: "Single API for All Markets",
      description: "Replace 11 integrations with one. Access all regional features through the same modern REST API and SDKs."
    },
    {
      icon: MessageCircle,
      title: "Adaptive Checkout Suite",
      description: "Dynamically displays the most relevant local payment methods based on customer geolocation to maximize conversion."
    },
    {
      icon: FileText,
      title: "Instant Payouts",
      description: "Pay vendors, gig workers, and sellers instantly via local bank rails across the region with real-time settlement."
    }
  ];

  return (
    <section id="features" className="py-20 px-6 bg-[var(--bg-dark)]">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h3 className="text-sm font-semibold text-[var(--primary-color)] tracking-wider uppercase mb-4">
            THE FRAGMENTATION SOLVER
          </h3>
          <h2 className="text-4xl md:text-5xl font-bold text-[var(--text-primary)] mb-6">
            Beyond Payments: Unified Infrastructure for a Fragmented Region
          </h2>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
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
                    <IconComponent className="w-12 h-12 text-[var(--primary-color)]" />
                  </div>
                </div>
                
                <h3 className="text-xl font-semibold text-[var(--text-primary)] mb-4 group-hover:text-[var(--primary-color)] transition-colors duration-300">
                  {feature.title}
                </h3>
                
                <p className="text-[var(--text-secondary)] leading-relaxed">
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

export default Features;

