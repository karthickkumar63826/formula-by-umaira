"use client";
import { Save } from "lucide-react";

export default function SectionWrapper({ title, onSave, saving, children }) {
  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-slate-100 bg-white shadow-sm overflow-hidden">
        <div className="border-b border-slate-100 bg-slate-50 px-5 py-3.5">
          <h2 className="text-sm font-bold text-slate-800">{title} Section</h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Fill in the content fields below
          </p>
        </div>
        <div className="p-5 space-y-4">{children}</div>
      </div>
      <button
        onClick={onSave}
        disabled={saving}
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#0f1f4b] to-[#1e3a8a] px-5 py-3 text-sm font-bold text-white shadow-md shadow-indigo-900/20 hover:opacity-90 disabled:opacity-50 transition"
      >
        {saving ? (
          <>
            <div className="h-4 w-4 rounded-full border-2 border-white border-t-transparent animate-spin" />{" "}
            Saving...
          </>
        ) : (
          <>
            <Save className="h-4 w-4" /> Save Section
          </>
        )}
      </button>
    </div>
  );
}
