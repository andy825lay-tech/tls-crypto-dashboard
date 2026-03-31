function SectionPanel({ title, subtitle, children }) {
  return (
    <section className="glass-panel shadow-neon rounded-3xl p-5 sm:p-6">
      <div className="mb-5 flex flex-col gap-2">
        <h2 className="text-xl font-semibold text-white">{title}</h2>
        <p className="text-sm text-slate-400">{subtitle}</p>
      </div>
      {children}
    </section>
  );
}

export default SectionPanel;
