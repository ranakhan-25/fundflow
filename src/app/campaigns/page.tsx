// app/companies/page.tsx
"use client";
import { useState, useEffect } from "react";
import CompanyCard from "@/components/company/CompanyCard";
import {Company} from "@/type/companyType";



export default function CompaniesPage() {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 9;

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/api/company`)
      .then((res) => res.json())
      .then((data) => {
        setCompanies(data.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const filteredData = companies.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase()),
  );

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredData.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 p-8">
      <div className="h-64 bg-[#3B3B98] rounded-3xl mb-12 flex items-center justify-center text-white text-4xl font-bold shadow-2xl">
        Explore Top Companies
      </div>

      <div className="mb-8 flex gap-4">
        <input
          type="text"
          placeholder="Search companies..."
          className="p-3 rounded-lg w-full border border-slate-300 dark:bg-slate-800 dark:text-white"
          onChange={(e) => {
            setSearch(e.target.value);
            setCurrentPage(1);
          }}
        />
      </div>

      {loading ? (
        <div className="text-center text-[#3B3B98]">Loading...</div>
      ) : currentItems.length > 0 ? (
        <>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {currentItems.map((company) => (
              <CompanyCard key={company._id} company={company} />
            ))}
          </div>

          {/* Pagination Controls */}
          <div className="flex justify-center items-center gap-2 mt-12">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((prev) => prev - 1)}
              className="px-4 py-2 bg-[#3B3B98] text-white rounded-lg hover:bg-indigo-900 disabled:opacity-50 transition-all"
            >
              Prev
            </button>

            {/* Page Numbers */}
            <div className="flex gap-1">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                (page) => (
                  <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className={`w-10 h-10 rounded-lg font-bold transition-all ${
                      currentPage === page
                        ? "bg-[#3B3B98] text-white"
                        : "bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-300"
                    }`}
                  >
                    {page}
                  </button>
                ),
              )}
            </div>

            <button
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage((prev) => prev + 1)}
              className="px-4 py-2 bg-[#3B3B98] text-white rounded-lg hover:bg-indigo-900 disabled:opacity-50 transition-all"
            >
              Next
            </button>
          </div>
        </>
      ) : (
        <div className="text-center text-slate-500 py-20">Not Found</div>
      )}
    </div>
  );
}
