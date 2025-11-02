import { motion } from "framer-motion";

const JobCard = ({ job }) => {
  if (!job) return null;

  const salary =
    job.salary_min && job.salary_max
      ? `$${job.salary_min} - $${job.salary_max}`
      : "Not Disclosed";

  return (
    <motion.article
      whileHover={{ scale: 1.02, translateY: -4 }}
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
      className="glass p-5 rounded-xl card-glow border border-slate-200/6 cursor-pointer"
    >
      {/* Top Section */}
      <div className="flex justify-between items-start">
        <div className="flex gap-3">
          {/* <img
            src={job.logo || "https://via.placeholder.com/40"}
            alt="logo"
            className="w-12 h-12 rounded-md object-cover"
          /> */}

          <div>
            <h3 className="text-lg font-semibold text-white">{job.position}</h3>
            <p className="text-slate-300 text-sm mt-1">
              {job.company} • {job.location || "Worldwide"}
            </p>
          </div>
        </div>

        <div className="text-right">
          <div className="text-indigo-300 font-semibold">{salary}</div>
          <div className="mt-2 text-xs px-3 py-1 bg-slate-800/40 rounded-full">
            Remote
          </div>
        </div>
      </div>

      {/* Tags */}
      {job.tags?.length > 0 && (
        <div className="flex flex-wrap gap-2 mt-3">
          {job.tags.slice(0, 4).map((tag, index) => (
            <span
              key={index}
              className="px-3 py-1 text-xs bg-indigo-600/20 text-indigo-300 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      {/* Actions */}
      <div className="mt-4 flex gap-3">
        <a
          // href={job.apply_url}
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-2 rounded-md bg-indigo-600 text-white text-sm hover:bg-indigo-700"
        >
          Apply
        </a>

        <button className="px-4 py-2 rounded-md border border-slate-200/8 text-sm hover:bg-white/10">
          Save
        </button>
      </div>
    </motion.article>
  );
};

export default JobCard;
