import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { RainbowButton } from './magicui/rainbow-button';
import crmDashboard from '../assets/crm-dashboard.webp';

function Hero() {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start start', 'end end']
  });
  
  // Transform for 3D rotation effect - starts inclined and becomes upright
  const rotateX = useTransform(scrollYProgress, [0, 0.5], [15, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [0.9, 1]);

  return (
    <section ref={container} className="relative py-20 px-6 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[var(--bg-dark)] via-[var(--bg-dark-alt)] to-[var(--bg-dark)]"></div>
      
      <div className="relative container mx-auto text-center">
        {/* Main content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto mb-4"
        >
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
            <span className="bg-gradient-to-b from-[var(--primary-color)] to-[var(--accent-color)] bg-clip-text text-transparent">
              Unlock Asia's $300 Billion
              <br />
              Digital Economy
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-[var(--text-secondary)] mb-8 max-w-3xl mx-auto leading-relaxed">
            The only financial platform engineered from the ground up to integrate, automate, and scale your revenue across every Southeast Asian market.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <RainbowButton size="lg">
              Start Free Trial
            </RainbowButton>
            <button className="text-[var(--primary-color)] hover:text-[var(--primary-hover)] font-semibold transition-colors duration-200">
              Explore Local Payment Methods →
            </button>
          </div>
        </motion.div>
        
        {/* Social Proof */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-3xl mx-auto mb-12 text-center"
        >
          <p className="text-[var(--text-secondary)] text-sm mb-4">Trusted by regional leaders</p>
          <div className="flex justify-center items-center gap-8 flex-wrap">
            <span className="text-[var(--text-muted)] font-semibold">Go-Market</span>
            <span className="text-[var(--text-muted)] font-semibold">Travel-Hub</span>
            <span className="text-[var(--text-muted)] font-semibold">Edu-Tech</span>
          </div>
        </motion.div>
        
        {/* Dashboard Preview */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          style={{
            rotateX: rotateX,
            scale: scale,
            transformPerspective: 1000,
            transformStyle: 'preserve-3d'
          }}
          className="relative max-w-6xl mx-auto"
          >
            <img 
              src={crmDashboard} 
              alt="Financely Platform" 
              className="w-full rounded-lg shadow-2xl border border-[var(--bg-muted)]"
            />
          </motion.div>
      </div>
    </section>
  );
}

export default Hero;

