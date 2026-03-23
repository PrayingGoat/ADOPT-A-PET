export default function StatCard({ icon: Icon, value, label }) {
  return (
    <div className="text-center py-8 px-4">
      {Icon && (
        <div className="inline-flex items-center justify-center w-10 h-10 mb-3">
          <Icon size={24} className="text-lime-500" />
        </div>
      )}
      <div className="font-display text-4xl font-light text-forest-900 mb-1">
        {value}
      </div>
      <div className="text-warm-500 text-sm">{label}</div>
    </div>
  );
}
