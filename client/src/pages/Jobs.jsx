import { useState } from 'react';
import { Search, MapPin, Briefcase, DollarSign, Filter, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { jobs } from '../data/mockData';

const JOB_TYPES = ['All', 'FULL-TIME', 'INTERNSHIP', 'CONTRACT', 'PART-TIME'];
const LOCATIONS = ['All', 'Remote', 'Hybrid', 'On-site'];

export default function Jobs() {
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('All');
  const [locFilter, setLocFilter] = useState('All');
  const [showFilters, setShowFilters] = useState(false);

  const filtered = jobs.filter(job => {
    const matchesSearch =
      job.title.toLowerCase().includes(search.toLowerCase()) ||
      job.company.toLowerCase().includes(search.toLowerCase()) ||
      job.tags.some(t => t.toLowerCase().includes(search.toLowerCase()));
    const matchesType = typeFilter === 'All' || job.type === typeFilter;
    const matchesLoc = locFilter === 'All' || job.workType === locFilter;
    return matchesSearch && matchesType && matchesLoc;
  });

  const clearFilters = () => {
    setSearch('');
    setTypeFilter('All');
    setLocFilter('All');
  };

  return (
    <div className="px-6 md:px-12 py-16 max-w-7xl mx-auto w-full">
      {/* Header */}
      <div className="mb-10">
        <div className="section-label">Jobs</div>
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-3">
          Find your next role.
        </h1>
        <p className="text-zinc-400">Browse {jobs.length} hand-picked roles from verified companies.</p>
      </div>

      {/* Search + Filters */}
      <div className="mb-8 space-y-4">
        <div className="flex gap-3">
          <div className="relative flex-1">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
            <input
              className="input-field pl-10 text-sm"
              placeholder="Search by title, company, or skill…"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`btn-outline text-sm px-4 py-2.5 ${showFilters ? 'border-primary text-primary' : ''}`}
          >
            <Filter size={16} /> Filters
          </button>
        </div>

        {showFilters && (
          <div className="card flex flex-wrap gap-6 items-center">
            <div>
              <label className="text-xs text-zinc-500 mb-2 block">Job Type</label>
              <div className="flex flex-wrap gap-2">
                {JOB_TYPES.map(t => (
                  <button
                    key={t}
                    onClick={() => setTypeFilter(t)}
                    className={`text-xs px-3 py-1.5 rounded-full border transition-all ${
                      typeFilter === t ? 'bg-primary border-primary text-white' : 'border-border text-zinc-400 hover:border-zinc-500'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="text-xs text-zinc-500 mb-2 block">Work Mode</label>
              <div className="flex flex-wrap gap-2">
                {LOCATIONS.map(l => (
                  <button
                    key={l}
                    onClick={() => setLocFilter(l)}
                    className={`text-xs px-3 py-1.5 rounded-full border transition-all ${
                      locFilter === l ? 'bg-primary border-primary text-white' : 'border-border text-zinc-400 hover:border-zinc-500'
                    }`}
                  >
                    {l}
                  </button>
                ))}
              </div>
            </div>
            {(search || typeFilter !== 'All' || locFilter !== 'All') && (
              <button onClick={clearFilters} className="text-xs text-zinc-500 hover:text-white flex items-center gap-1 ml-auto">
                <X size={13} /> Clear all
              </button>
            )}
          </div>
        )}

        {/* Result count */}
        <p className="text-xs text-zinc-500">
          Showing <span className="text-white font-medium">{filtered.length}</span> of {jobs.length} roles
        </p>
      </div>

      {/* Job Grid */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map(job => (
            <Link key={job.id} to={`/jobs/${job.id}`} className="card group hover:border-primary/40 flex flex-col h-full">
              <div className="flex justify-between items-start mb-4">
                <span className="text-[10px] font-semibold tracking-widest uppercase text-zinc-500">
                  {job.type}
                </span>
                <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full border ${
                  job.workType === 'Remote' ? 'border-green-800/50 text-green-400 bg-green-950/30' :
                  job.workType === 'Hybrid' ? 'border-yellow-800/50 text-yellow-400 bg-yellow-950/30' :
                  'border-blue-800/50 text-blue-400 bg-blue-950/30'
                }`}>
                  {job.workType}
                </span>
              </div>
              <h3 className="text-xl font-serif font-bold text-white mb-1 group-hover:text-primary transition-colors">{job.title}</h3>
              <div className="flex items-center gap-2 mb-5 text-sm">
                <span className="text-zinc-400">{job.company}</span>
                {job.verified && (
                  <span className="flex items-center gap-1 text-primary text-xs">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>verified
                  </span>
                )}
              </div>
              <div className="mt-auto space-y-3">
                <div className="flex flex-wrap gap-3 text-xs text-zinc-500">
                  <span className="flex items-center gap-1"><MapPin size={12} />{job.location}</span>
                  {job.salary && <span className="flex items-center gap-1 font-mono"><DollarSign size={12} />{job.salary}</span>}
                </div>
                <div className="flex flex-wrap gap-2">
                  {job.tags.map(t => (
                    <span key={t} className="bg-background border border-border px-2.5 py-0.5 rounded text-xs text-zinc-400">{t}</span>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="text-center py-24">
          <Search size={40} className="mx-auto text-zinc-700 mb-4" />
          <p className="text-zinc-400 text-lg mb-2">No roles found</p>
          <p className="text-zinc-600 text-sm">Try adjusting your search or filters</p>
        </div>
      )}
    </div>
  );
}
