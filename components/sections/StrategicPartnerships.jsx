'use client';

import { motion } from 'framer-motion';
import { FaExternalLinkAlt, FaMapMarkerAlt } from 'react-icons/fa';
import { partners } from '@/data/partners';
import { fadeUpVariant, staggerContainer } from '@/lib/animations';

export default function StrategicPartnerships() {
  return (
    <section className="py-16 md:py-20 bg-[#F8FAFC] dark:bg-[#030712] overflow-hidden transition-colors duration-300">
      <div className="container mx-auto px-4">
        <h2 className="font-['Poppins'] text-3xl md:text-2xl font-bold text-[#FF4500] text-center tracking-widest uppercase mb-4 transition-colors duration-300">
          Our Strategic Partnerships
        </h2>
        <p className="text-center text-[#1E3A8A] dark:text-white text-xl md:text-3xl font-bold max-w-3xl mx-auto tracking-tight mb-10 md:mb-12 transition-colors duration-300">
          Marine machinery and control systems from specialists in Spain and Greece.
        </p>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-[1200px] mx-auto"
        >
          {partners.map((partner) => (
            <PartnerCard key={partner.name} partner={partner} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

const PartnerCard = ({ partner }) => (
  <motion.article
    variants={fadeUpVariant}
    className="flex flex-col rounded-[24px] overflow-hidden bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-md transition-colors duration-300"
  >
    <div
      className={`flex items-center justify-center h-40 md:h-48 px-8 border-b border-gray-200 dark:border-gray-700 ${
        partner.darkLogoBg ? 'bg-slate-900' : 'bg-white'
      }`}
    >
      <img
        src={partner.logo}
        alt={`${partner.name} logo`}
        width={partner.logoWidth}
        height={partner.logoHeight}
        loading="lazy"
        decoding="async"
        className="w-full max-w-[300px] h-auto max-h-24 object-contain"
      />
    </div>

    <div className="flex flex-col flex-grow p-6 md:p-8">
      <h3 className="font-['Poppins'] text-2xl font-bold text-[#251A66] dark:text-white">
        {partner.name}
      </h3>
      <p className="flex items-center gap-2 mt-1 text-sm text-gray-500 dark:text-gray-400">
        <FaMapMarkerAlt className="text-[#FF4500]" aria-hidden="true" />
        {partner.location}
      </p>

      <p className="mt-4 text-[#1A1A24] dark:text-gray-200 leading-relaxed">
        {partner.description}
      </p>

      <ul className="grid grid-cols-1 lg:grid-cols-2 gap-x-6 gap-y-2 mt-5 mb-7 pl-5 list-disc marker:text-[#FF4500] text-sm text-gray-600 dark:text-gray-300">
        {partner.supplies.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      <a
        href={partner.url}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 self-start mt-auto py-2 font-bold text-brand-purple dark:text-purple-300 hover:text-[#FF4500] dark:hover:text-[#FF4500] underline underline-offset-4 transition-colors duration-300"
      >
        Visit {partner.name} website
        <FaExternalLinkAlt className="text-xs" aria-hidden="true" />
        <span className="sr-only">(opens in a new tab)</span>
      </a>
    </div>
  </motion.article>
);
