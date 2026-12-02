import { Plus, Trash2 } from "lucide-react";

export function ArrayField({
  label,
  items,
  onChange,
  onAdd,
  onRemove,
  textarea,
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center justify-between">
        <label className="text-sm font-semibold text-slate-700">{label}</label>
        <button
          type="button"
          onClick={onAdd}
          className="inline-flex items-center gap-1 rounded-lg border border-[#d8bb83]/60 bg-[#fbf7ed] px-2.5 py-1 text-xs font-semibold text-[#173d31] transition hover:bg-[#f4ecd9]"
        >
          <Plus className="w-3 h-3" /> Add
        </button>
      </div>
      <div className="space-y-2">
        {items.map((item, i) => (
          <div key={i} className="flex gap-2">
            {textarea ? (
              <textarea
                value={item}
                onChange={(e) => onChange(i, e.target.value)}
                rows={2}
                className="flex-1 resize-none rounded-xl border border-[#d9ded9] bg-[#fbfcfa] px-4 py-2.5 text-sm text-[#222] transition focus:border-[#173d31] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#d8bb83]/35"
              />
            ) : (
              <input
                value={item}
                onChange={(e) => onChange(i, e.target.value)}
                className="h-11 flex-1 rounded-xl border border-[#d9ded9] bg-[#fbfcfa] px-4 text-sm text-[#222] transition focus:border-[#173d31] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#d8bb83]/35"
              />
            )}
            {items.length > 1 && (
              <button
                type="button"
                onClick={() => onRemove(i)}
                className="h-11 w-11 flex items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-400 hover:border-red-200 hover:bg-red-50 hover:text-red-500 transition"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
