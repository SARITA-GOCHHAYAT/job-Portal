import { motion } from "framer-motion";

export default function Hero() {
  return (
    <header className="pt-28 pb-12">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="glass rounded-2xl p-10 card-glow"
        >
          <h2 className="text-4xl md:text-5xl font-extrabold mb-2 heading-accent">
            Find the job that fits your future
          </h2>
          <p className="text-slate-200/80 max-w-2xl">
            Explore curated roles from top companies — tech, product, design, delivery and more.
            Use filters, save or apply instantly. Built with premium glass UI and smooth transitions.
          </p>

          <div className="mt-6 flex gap-3">
            <input
              placeholder="Search role, skill, company..."
              className="flex-1 px-4 py-3 rounded-lg bg-transparent border border-slate-200/8 placeholder:text-slate-300/60 focus:outline-none"
            />
            <button className="px-6 py-3 rounded-lg bg-gradient-to-r from-indigo-500 to-violet-500">
              Search
            </button>
          </div>
        </motion.div>
      </div>
    </header>
  );
}
