import { ArrowUpRight, MapPin, Briefcase } from 'lucide-react';

export default function JobCard({ job }) {
  return (
    <div className="bg-surface border border-border p-6 rounded-lg hover:border-primary/50 transition-all group cursor-pointer h-full flex flex-col">
      <div className="flex justify-between items-start mb-4">
        <span className="text-xs font-semibold tracking-widest uppercase text-text-secondary">
          0{job.id} / {job.type}
        </span>
        <ArrowUpRight size={18} className="text-text-secondary group-hover:text-primary transition-colors" />
      </div>
      
      <h3 className="text-2xl font-serif font-bold text-white mb-2">{job.title}</h3>
      
      <div className="flex items-center gap-2 mb-6 text-sm">
        <span className="text-text-secondary">{job.company}</span>
        {job.verified && (
          <span className="flex items-center gap-1 text-primary text-xs">
            <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
            verified
          </span>
        )}
      </div>
      
      <div className="mt-auto space-y-4">
        <div className="flex flex-wrap gap-4 text-xs text-text-secondary">
          <div className="flex items-center gap-1.5">
            <MapPin size={14} />
            {job.location}
          </div>
          <div className="flex items-center gap-1.5">
            <Briefcase size={14} />
            {job.workType}
          </div>
          {job.salary && (
            <div className="font-mono">{job.salary}</div>
          )}
        </div>
        
        <div className="flex flex-wrap gap-2">
          {job.tags.map(tag => (
            <span key={tag} className="bg-background border border-border px-3 py-1 rounded-md text-xs text-text-secondary">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
