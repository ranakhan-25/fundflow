// app/companies/[id]/page.tsx
"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import { Company } from "@/type/companyType";
import { accessToken, accessUser } from "@/lib/auth/accessUser";

export default function CompanyDetails() {
  const { id } = useParams();
  const [company, setCompany] = useState<Company | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fethData = async () => {
      const token = await accessToken();
      fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/api/company/${id}`, {
        headers: {
          authorization: `Bearer ${token}`,
        },
      })
        .then((res) => res.json())
        .then((data) => {
          setCompany(data.data);
          setLoading(false);
        })
        .catch(() => setLoading(false));
    };
    fethData();
  }, [id]);

  if (loading)
    return (
      <div className="text-center mt-20 text-[#3B3B98]">Loading Details...</div>
    );
  if (!company)
    return <div className="text-center mt-20">Company not found!</div>;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-5xl mx-auto p-6 md:p-12 dark:text-white"
    >
      {/* Banner */}
      <div className="h-72 w-full rounded-3xl overflow-hidden shadow-2xl mb-8">
        <img
          src={company.banner || "/default-banner.jpg"}
          alt="Banner"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Left Side: Basic Info */}
        <div className="md:w-1/3 space-y-6">
          <img
            src={company.logo}
            alt="Logo"
            className="w-32 h-32 rounded-2xl shadow-lg border-4 border-white dark:border-slate-800"
          />
          <h1 className="text-4xl font-bold">{company.name}</h1>
          <p className="text-[#3B3B98] font-semibold">{company.tagline}</p>

          <div className="space-y-2 text-slate-600 dark:text-slate-300">
            <p>
              <strong>Industry:</strong> {company.industry}
            </p>
            <p>
              <strong>Founded:</strong> {company.founded}
            </p>
            <p>
              <strong>Size:</strong> {company.companySize}
            </p>
            <p>
              <strong>Headquarters:</strong> {company.headquarters}
            </p>
          </div>

          <a
            href={company.website}
            target="_blank"
            className="block w-full text-center bg-[#3B3B98] text-white py-3 rounded-xl hover:bg-indigo-800 transition"
          >
            Visit Website
          </a>
        </div>

        {/* Right Side: About & Tech */}
        <div className="md:w-2/3 space-y-8">
          <div className="bg-slate-100 dark:bg-slate-800 p-6 rounded-2xl">
            <h2 className="text-2xl font-bold mb-4">About Us</h2>
            <p className="leading-relaxed">{company.about}</p>
          </div>

          <div className="bg-slate-100 dark:bg-slate-800 p-6 rounded-2xl">
            <h2 className="text-2xl font-bold mb-4">Technologies</h2>
            <div className="flex flex-wrap gap-3">
              {company.technologies.map((tech: string) => (
                <span
                  key={tech}
                  className="bg-white dark:bg-slate-700 px-4 py-2 rounded-full border border-[#3B3B98] text-[#3B3B98] dark:text-blue-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
