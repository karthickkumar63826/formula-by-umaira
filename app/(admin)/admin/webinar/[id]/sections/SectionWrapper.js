"use client";

export default function SectionWrapper({ title, onSave, saving, children }) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold text-gray-900">{title}</h2>
        <button
          onClick={onSave}
          disabled={saving}
          className="px-5 py-2 rounded-lg bg-black text-white text-sm font-semibold hover:bg-gray-800 disabled:opacity-50 transition"
        >
          {saving ? "Saving..." : "Save Section"}
        </button>
      </div>
      <div className="space-y-4">{children}</div>
    </div>
  );
}
