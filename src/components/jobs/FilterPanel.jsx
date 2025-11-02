import { useState } from "react";

export default function FilterPanel() {
  const [search, setSearch] = useState("");

  return (
    <div className="space-y-5 text-sm max-h-[auto] overflow-y-auto pr-2 custom-scroll">

      {/* 🔍 Search by Position */}
      <div>
        <label className="block mb-2 font-medium">Search Job Title</label>
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="e.g. Frontend Developer"
          className="w-full rounded-md px-3 py-2 bg-transparent border border-slate-200/20 focus:border-indigo-500 outline-none"
        />
      </div>

      

      {/* Salary Range */}
      <div>
        <label className="block mb-2 font-medium">Salary Range (USD)</label>
        <div className="flex items-center gap-2">
          <input type="number" placeholder="Min" className="w-1/2 px-3 py-2 bg-transparent border border-slate-200/20 rounded-md" />
          <input type="number" placeholder="Max" className="w-1/2 px-3 py-2 bg-transparent border border-slate-200/20 rounded-md" />
        </div>
      </div>

      {/* Posted Date */}
      <div>
        <label className="block mb-2 font-medium">Posted</label>
        <select className="w-full rounded-md px-3 py-2 bg-transparent border border-slate-200/20">
          <option value="">Any time</option>
          <option value="7">Last 7 Days</option>
          <option value="30">Last 30 Days</option>
          <option value="90">Last 3 Months</option>
          <option value="180">Last 6 Months</option>
        </select>
      </div>

      {/* Company */}
      <div>
        <label className="block mb-2 font-medium">Company</label>
        <input placeholder="Search company" className="w-full px-3 py-2 bg-transparent border border-slate-200/20 rounded-md" />
      </div>

      {/* Position */}
      <div>
        <label className="block mb-2 font-medium">Position / Role</label>
        <input placeholder="e.g. Backend, UI/UX, DevOps" className="w-full px-3 py-2 bg-transparent border border-slate-200/20 rounded-md" />
      </div>

      {/* Country */}
      <div>
        <label className="block mb-2 font-medium">Country</label>
        <select className="w-full rounded-md px-3 py-2 bg-transparent border border-slate-200/20">
          <option value="">All countries</option>
          <option>USA</option>
          <option>India</option>
          <option>UK</option>
          <option>Germany</option>
          <option>Remote</option>
        </select>
      </div>

      {/* Tags */}
      <div>
        <label className="block mb-2 font-medium">Tags</label>
        <div className="flex gap-2 flex-wrap">
          {["React", "Node", "Python", "AWS", "UI/UX", "Design", "Fullstack", "DevOps"].map(tag => (
            <button key={tag} className="px-3 py-1 rounded-full border border-slate-200/20 hover:bg-white/10 transition">
              {tag}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
