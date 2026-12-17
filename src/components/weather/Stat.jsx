const Stat = ({ s }) => {
  const Icon = s.icon;
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-line bg-(--chip) px-4 py-3.5 transition-transform hover:-translate-y-0.5">
      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-surface-solid text-brand">
        <Icon size={18} strokeWidth={2.25} />
      </span>
      <div className="min-w-0">
        <span className="block text-xs font-semibold text-muted">{s.label}</span>
        <span className="block text-base font-bold leading-tight">{s.value}</span>
      </div>
    </div>
  );
};

export default Stat;
