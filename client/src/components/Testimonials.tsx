import { motion } from 'framer-motion';
import { Marquee } from './magicui/marquee';

function Testimonials() {
  const testimonials = [
    {
      name: "Sarah Chen",
      company: "Go-Market",
      quote: "Expanded into Vietnam and Indonesia seamlessly. Financely handled all the complexity. Conversion rate increased significantly.",
      avatar: "SC",
      stat: "+40% Conversion"
    },
    {
      name: "Rajesh Kumar",
      company: "Travel-Hub",
      quote: "Simplified subscription billing across 5 markets. Billing reconciliation time reduced dramatically. Absolutely game-changing.",
      avatar: "RK",
      stat: "-80% Reconciliation"
    },
    {
      name: "Maria Santos",
      company: "Edu-Tech",
      quote: "Real-time settlement across ASEAN. No more waiting for international transfers. Financely is our competitive advantage.",
      avatar: "MS",
      stat: "Real-time Settlement"
    },
    {
      name: "Ahmed Hassan",
      company: "E-commerce Platform",
      quote: "Compliance automation saved us months of work. MAS, OJK, BSP - all handled automatically. Highly recommend!",
      avatar: "AH",
      stat: "Automated Compliance"
    },
    {
      name: "Lisa Wong",
      company: "SaaS Startup",
      quote: "The developer experience is incredible. API documentation, sandbox environment, SDKs in multiple languages. Best fintech platform.",
      avatar: "LW",
      stat: "<50ms Latency"
    },
    {
      name: "Priya Patel",
      company: "Gig Economy Platform",
      quote: "Instant payouts to workers across 11 countries. Financely makes it possible. Our workers love the speed and reliability.",
      avatar: "PP",
      stat: "Instant Payouts"
    },
    {
      name: "David Lim",
      company: "Fintech Startup",
      quote: "From 11 integrations to 1 API. Financely simplified our entire tech stack. Saved us thousands in development costs.",
      avatar: "DL",
      stat: "11 to 1 Integration"
    },
    {
      name: "Natasha Volkov",
      company: "Cross-border Marketplace",
      quote: "Real-time FX with transparent rates. No hidden markups. Our customers appreciate the honesty and speed.",
      avatar: "NV",
      stat: "Transparent Pricing"
    },
    {
      name: "Carlos Rodriguez",
      company: "Payment Aggregator",
      quote: "100+ local payment methods integrated seamlessly. Our conversion rates have never been better. Financely is the future.",
      avatar: "CR",
      stat: "100+ Payment Methods"
    }
  ];

  // Split testimonials into 3 columns
  const column1 = [testimonials[0], testimonials[3], testimonials[6]];
  const column2 = [testimonials[1], testimonials[4], testimonials[7]];
  const column3 = [testimonials[2], testimonials[5], testimonials[8]];

  const TestimonialCard = ({ testimonial, size = "normal" }: { testimonial: typeof testimonials[0], size?: "normal" | "medium" | "large" }) => (
    <div className={`bg-gray-800/80 border border-gray-700/50 rounded-lg p-6 mb-4 backdrop-blur-sm hover:border-[var(--primary-color)]/30 transition-all duration-300 ${
      size === "large" ? "min-h-[280px]" : size === "medium" ? "min-h-[240px]" : "min-h-[200px]"
    }`}>
      <p className="text-gray-300 leading-relaxed mb-6 text-sm">
        "{testimonial.quote}"
      </p>
      
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-br from-[var(--primary-color)] to-[var(--accent-color)] rounded-full flex items-center justify-center text-white font-bold text-sm">
            {testimonial.avatar}
          </div>
          <div>
            <h4 className="text-white font-semibold text-sm">
              {testimonial.name}
            </h4>
            <p className="text-gray-400 text-xs">
              {testimonial.company}
            </p>
          </div>
        </div>
        <div className="text-[var(--primary-color)] font-semibold text-xs text-right">
          {testimonial.stat}
        </div>
      </div>
    </div>
  );

  return (
    <section className="py-20 px-6 bg-gray-900 relative overflow-hidden">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h3 className="text-sm font-semibold text-[var(--primary-color)] tracking-wider uppercase mb-4">
            CASE STUDIES & IMPACT
          </h3>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Real Growth, Real Results
          </h2>
        </motion.div>
        
        {/* Desktop Layout */}
        <div className="hidden md:flex justify-center items-start gap-6 h-[700px] overflow-hidden max-w-5xl mx-auto">
          {/* First Column - Moving Up */}
          <div className="w-80">
            <Marquee vertical pauseOnHover className="h-full">
              <TestimonialCard testimonial={column1[0]} size="medium" />
              <TestimonialCard testimonial={column1[1]} size="large" />
              <TestimonialCard testimonial={column1[2]} size="normal" />
            </Marquee>
          </div>
          
          {/* Second Column - Moving Down */}
          <div className="w-80">
            <Marquee vertical reverse pauseOnHover className="h-full">
              <TestimonialCard testimonial={column2[0]} size="large" />
              <TestimonialCard testimonial={column2[1]} size="medium" />
              <TestimonialCard testimonial={column2[2]} size="normal" />
            </Marquee>
          </div>
          
          {/* Third Column - Moving Up */}
          <div className="w-80">
            <Marquee vertical pauseOnHover className="h-full">
              <TestimonialCard testimonial={column3[0]} size="normal" />
              <TestimonialCard testimonial={column3[1]} size="medium" />
              <TestimonialCard testimonial={column3[2]} size="large" />
            </Marquee>
          </div>
        </div>

        {/* Mobile Layout */}
        <div className="md:hidden">
          <Marquee pauseOnHover className="h-[400px]">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="mr-4">
                <TestimonialCard testimonial={testimonial} size="normal" />
              </div>
            ))}
          </Marquee>
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
