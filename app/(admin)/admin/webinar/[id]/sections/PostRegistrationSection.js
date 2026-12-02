"use client";
import { useState, useEffect } from "react";
import { Plus, Trash2 } from "lucide-react";
import SectionWrapper from "@/components/admin/SectionWrapper";
import { Field } from "@/components/admin/Field";

const DEFAULT = {
  headline: "Five Simple Steps to Your First Serum",
  steps: [
    { title: "Register", description: "Reserve your place for ₹999." },
    { title: "Receive your free kit", description: "The required raw materials and shipping are included." },
    { title: "Join the live class", description: "Learn with Umaira in Tamil and English." },
    { title: "Make your serum", description: "Follow the formulation step by step with live guidance." },
    { title: "Receive your certificate", description: "Complete the masterclass and celebrate your first formulation milestone." },
  ],
  bonuses: [],
};

export default function PostRegistrationSection({ data, onSave, saving }) {
  const [form, setForm] = useState({
    ...DEFAULT,
    ...data,
    steps: data?.steps?.length ? data.steps : DEFAULT.steps,
    bonuses: data?.bonuses?.length ? data.bonuses : DEFAULT.bonuses,
  });

  useEffect(() => {
    setForm({
      ...DEFAULT,
      ...data,
      steps: data?.steps?.length
        ? data.steps
        : DEFAULT.steps,
      bonuses: data?.bonuses?.length ? data.bonuses : DEFAULT.bonuses,
    });
  }, [JSON.stringify(data)]);

  function setItem(key, i, field, val) {
    setForm((p) => {
      const arr = [...p[key]];
      arr[i] = { ...arr[i], [field]: val };
      return { ...p, [key]: arr };
    });
  }
  function addItem(key) {
    setForm((p) => ({
      ...p,
      [key]: [...p[key], { title: "", description: "" }],
    }));
  }
  function removeItem(key, i) {
    setForm((p) => ({ ...p, [key]: p[key].filter((_, idx) => idx !== i) }));
  }

  function ItemList({ label, itemKey }) {
    return (
      <>
        <div className="flex items-center justify-between">
          <p className="text-sm font-semibold text-gray-700">{label}</p>
          <button
            type="button"
            onClick={() => addItem(itemKey)}
            className="inline-flex items-center gap-1 text-xs font-semibold text-gray-600 hover:text-black transition"
          >
            <Plus className="w-3.5 h-3.5" /> Add
          </button>
        </div>
        {form[itemKey].map((item, i) => (
          <div
            key={i}
            className="border border-gray-200 rounded-xl p-4 space-y-3 relative"
          >
            {form[itemKey].length > 1 && (
              <button
                type="button"
                onClick={() => removeItem(itemKey, i)}
                className="absolute top-3 right-3 w-7 h-7 flex items-center justify-center rounded-lg text-gray-400 hover:text-red-500 transition"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            )}
            <Field
              label="Title"
              value={item.title}
              onChange={(v) => setItem(itemKey, i, "title", v)}
            />
            <Field
              label="Description"
              textarea
              value={item.description}
              onChange={(v) => setItem(itemKey, i, "description", v)}
            />
          </div>
        ))}
      </>
    );
  }

  return (
    <SectionWrapper
      title="Post Registration"
      onSave={() => onSave(form)}
      saving={saving}
    >
      <Field
        label="Headline"
        value={form.headline}
        onChange={(v) => setForm((p) => ({ ...p, headline: v }))}
      />
      <ItemList label="Steps" itemKey="steps" />
      <ItemList label="Bonuses" itemKey="bonuses" />
    </SectionWrapper>
  );
}
