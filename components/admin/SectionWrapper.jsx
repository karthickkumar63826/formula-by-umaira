"use client";
import { Save } from "lucide-react";

export default function SectionWrapper({ title, onSave, saving, children }) {
  return (
    <div className="space-y-5">
      <div className="overflow-hidden rounded-2xl border border-[#e6e0d4] bg-white shadow-sm">
        <div className="border-b border-[#e6e0d4]  px-5 py-4">
          <h2 className="text-base font-bold text-[#173d31]">{title}</h2>
          <p className="mt-1 text-xs text-[#6d716e]">
            Fill in the content fields below
          </p>
        </div>
        <div className="p-5 space-y-4">{children}</div>
      </div>
      <button
        onClick={onSave}
        disabled={saving}
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-950 px-5 py-3 text-sm font-bold text-white shadow-md shadow-[#173d31]/15 transition hover:bg-[#245543] disabled:opacity-50"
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
