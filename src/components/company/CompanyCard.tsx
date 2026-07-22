// components/CompanyCard.tsx
import type { Company } from '@/type/companyType';
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function CompanyCard({ company }:{company:Company}) {
 console.log(company)
  return (
    <motion.div 
      whileHover={{ y: -10 }}
      className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700 transition-colors"
    >
      <img src={company.logo} alt={company.name} className="w-16 h-16 rounded-full mb-4" />
      <h3 className="text-xl font-bold dark:text-white">{company.name}</h3>
      <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">{company.tagline}</p>
      
      <div className="mt-4 flex flex-wrap gap-2">
        {company.technologies.slice(0, 3).map((tech: string) => (
          <span key={tech} className="bg-slate-100 dark:bg-slate-700 px-2 py-1 text-xs rounded text-[#3B3B98] dark:text-blue-300">
            {tech}
          </span>
        ))}
      </div>

      <Link href={`/campaigns/${company._id}`}>
        <button className="mt-6 w-full bg-[#3B3B98] text-white py-2 rounded-lg hover:bg-indigo-800 transition-colors">
          More Details
        </button>
      </Link>
    </motion.div>
  );
}