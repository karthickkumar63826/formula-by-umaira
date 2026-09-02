"use client";

export default function SectionWrapper({ title, onSave, saving, children }) {
  return (
    <div className="space-y-4">
      <h2 className="text-lg font-bold text-gray-900">{title}</h2>
      <div className="space-y-4">{children}</div>
      <button
        onClick={onSave}
        disabled={saving}
        className="w-full px-5 py-2 rounded-lg bg-black text-white text-sm font-semibold hover:bg-gray-800 disabled:opacity-50 transition"
      >
        {saving ? "Saving..." : "Save Section"}
      </button>
    </div>
  );
}
