export default function FeatureCard({ icon, title, description }) {
  return (
    <div className="bg-surface border border-border p-8 rounded-lg hover:border-primary/50 transition-all group">
      <div className="text-primary mb-6">
        {icon}
      </div>
      <h3 className="text-xl font-serif font-bold text-white mb-3">{title}</h3>
      <p className="text-sm text-text-secondary leading-relaxed">
        {description}
      </p>
    </div>
  );
}
