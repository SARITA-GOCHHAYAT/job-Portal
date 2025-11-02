import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import JobCard from "../components/jobs/JobCard";
import FilterPanel from "../components/jobs/FilterPanel";
import { fetchJobs } from "../components/utils/jobApi";

export default function Jobs({ theme }) {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadJobs();
  }, []);

  const loadJobs = async () => {
    const data = await fetchJobs();
    setJobs(data);
    setLoading(false);
  };

  return (
    <main className="pb-24 pt-14">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-4 gap-8">

        {/* Filters */}
        <motion.aside
          initial={{ x: -15, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.4 }}
          className={`lg:col-span-1 p-5 rounded-xl shadow-lg border 
            ${theme === "light" 
              ? "bg-white/60 backdrop-blur-xl border-gray-200" 
              : "bg-white/10 backdrop-blur-xl border-white/10"
            }`}
        >
          <h4 className="font-semibold text-lg mb-3">Filters</h4>
          <FilterPanel />
        </motion.aside>

        {/* Jobs List */}
        <section className="lg:col-span-3">
          <div className="flex items-center justify-between mb-6">
            <div className={`text-sm ${theme === "light" ? "text-gray-500" : "text-gray-300"}`}>
              Showing {jobs.length} results
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {loading ? (
              [...Array(6)].map((_, i) => (
                <div key={i} className="animate-pulse h-40 bg-gray-300/30 rounded-xl"></div>
              ))
            ) : (
              jobs.map((job, i) => (
                <motion.div
                  key={job.id}
                  initial={{ opacity: 0, y: 25 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                >
                  <JobCard job={job} />
                </motion.div>
              ))
            )}

          </div>

        </section>
      </div>
    </main>
  );
}
