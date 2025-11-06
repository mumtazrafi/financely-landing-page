import { Marquee } from './magicui/marquee';

function TrustedBrands() {
  const stats = [
    { value: '$100B+', label: 'Processed Volume' },
    { value: '100+', label: 'Local Payment Methods' },
    { value: '5,000+', label: 'Active Developer Teams' },
    { value: '11', label: 'ASEAN Markets' },
  ];

  return (
    <section className="py-16 px-6 bg-gray-900">
      <div className="container mx-auto text-center">
        <h2 className="text-sm font-semibold text-gray-400 tracking-wider uppercase mb-12">
          IMPACT METRICS
        </h2>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
          {stats.map((stat, index) => (
            <div key={index} className="flex flex-col items-center">
              <div className="text-3xl md:text-4xl font-bold text-[var(--primary-color)] mb-2">
                {stat.value}
              </div>
              <div className="text-[var(--text-secondary)] text-sm">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default TrustedBrands;

