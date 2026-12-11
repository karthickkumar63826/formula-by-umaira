export function Field({ label, value, onChange, textarea, type = "text", step, min }) {
  const cls =
    "w-full rounded-xl border border-[#d9ded9] bg-[#fbfcfa] px-4 text-sm text-[#222] placeholder:text-slate-400 transition focus:border-[#173d31] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#d8bb83]/35";
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-sm font-semibold text-slate-700">{label}</label>
      {textarea ? (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          rows={3}
          className={`${cls} resize-none py-2.5`}
        />
      ) : (
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          step={step}
          min={min}
          className={`${cls} h-11`}
        />
      )}
    </div>
  );
}
