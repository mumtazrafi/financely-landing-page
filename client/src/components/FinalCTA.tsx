import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

function FinalCTA() {
  return (
    <section className="py-20 px-6">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-[var(--primary-color)] to-[var(--accent-color)] rounded-2xl p-12 md:p-16 text-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Scale Your Southeast Asian Ambition?
          </h2>
          
          <div className="max-w-2xl mx-auto mb-8">
            <p className="text-xl text-white/90">
              Get started with a free API key today and unlock the power of unified financial infrastructure across ASEAN.
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gray-900 hover:bg-gray-800 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-200 shadow-lg hover:shadow-xl inline-flex items-center space-x-2"
            >
              <span>Get Started Free</span>
              <ArrowRight className="w-5 h-5" />
            </motion.button>
            <button className="text-white hover:text-white/80 font-semibold transition-colors duration-200">
              Talk to a Regional Expert
            </button>
          </div>
          <p className="text-white/80 mt-4">No credit card required.</p>
        </motion.div>
      </div>
    </section>
  );
}

export default FinalCTA;

