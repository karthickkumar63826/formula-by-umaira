"use client";
import { useState, useEffect } from "react";
import { Plus, Trash2 } from "lucide-react";
import SectionWrapper from "@/components/admin/SectionWrapper";
import { Field } from "@/components/admin/Field";
import { ArrayField } from "@/components/admin/ArrayField";

const EMPTY_ITEM = { title: "", description: "", points: [""] };
const DEFAULT = {
  headline: "From Raw Materials to Your First Creation",
  items: [
    { title: "Know Your Ingredients", description: "Understand what goes into your serum and why.", points: [], imageUrl: "" },
    { title: "Get the Measurements Right", description: "Learn the quantity of each ingredient used in the formula.", points: [], imageUrl: "" },
    { title: "Master the Mixing Process", description: "Learn the right order and practical mixing techniques.", points: [], imageUrl: "" },
    { title: "Create Your Own Serum", description: "Make your Fast Whitening Serum with live guidance.", points: [], imageUrl: "" },
    { title: "Formulate Independently", description: "Learn to prepare the same serum on your own.", points: [], imageUrl: "" },
    { title: "Earn Your Certificate", description: "Receive your Course Completion Certificate.", points: [], imageUrl: "" },
    { title: "Start Your Brand Journey", description: "Take a first step toward creating your own cosmetic products.", points: [], imageUrl: "" },
  ],
};

function init(d) {
  return {
    ...DEFAULT,
    ...d,
    items: d?.items?.length
      ? d.items.map((item) => ({
          ...EMPTY_ITEM,
          ...item,
          points: item.points?.length ? item.points : [""],
        }))
      : DEFAULT.items.map((item) => ({ ...item, points: [...item.points] })),
  };
}

export default function CurriculumSection({ data, onSave, saving }) {
  const [form, setForm] = useState(init(data));

  useEffect(() => {
    setForm(init(data));
  }, [JSON.stringify(data)]);

  function setItem(i, field, val) {
    setForm((p) => {
      const items = [...p.items];
      items[i] = { ...items[i], [field]: val };
      return { ...p, items };
    });
  }
  function setPoint(i, pi, val) {
    setForm((p) => {
      const items = [...p.items];
      const points = [...items[i].points];
      points[pi] = val;
      items[i] = { ...items[i], points };
      return { ...p, items };
    });
  }

  return (
    <SectionWrapper
      title="Curriculum"
      onSave={() => onSave(form)}
      saving={saving}
    >
      <Field
        label="Headline"
        value={form.headline}
        onChange={(v) => setForm((p) => ({ ...p, headline: v }))}
      />
      <p className="-mt-2 text-xs text-slate-500">Use one card per learning milestone. Add an original ingredient or process photo URL where available.</p>

      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold text-slate-700">Items</p>
        <button
          type="button"
          onClick={() =>
            setForm((p) => ({
              ...p,
              items: [...p.items, { ...EMPTY_ITEM, points: [""] }],
            }))
          }
          className="inline-flex items-center gap-1 rounded-lg border border-[#d8bb83]/50 bg-[#f8f5ee] px-2.5 py-1 text-xs font-semibold text-[#173d31] transition hover:bg-[#eee7d8]"
        >
          <Plus className="w-3 h-3" /> Add Item
        </button>
      </div>

      {form.items.map((item, i) => (
        <div
          key={i}
          className="rounded-xl border border-slate-200 bg-slate-50/50 p-4 space-y-3 relative"
        >
          {form.items.length > 1 && (
            <button
              type="button"
              onClick={() =>
                setForm((p) => ({
                  ...p,
                  items: p.items.filter((_, idx) => idx !== i),
                }))
              }
              className="absolute top-3 right-3 w-7 h-7 flex items-center justify-center rounded-lg text-slate-400 hover:bg-red-50 hover:text-red-500 transition"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          )}
          <Field
            label="Title"
            value={item.title}
            onChange={(v) => setItem(i, "title", v)}
          />
          <Field
            label="Description"
            textarea
            value={item.description}
            onChange={(v) => setItem(i, "description", v)}
          />
          <Field
            label="Original photo URL (optional)"
            value={item.imageUrl || ""}
            onChange={(v) => setItem(i, "imageUrl", v)}
          />
          <ArrayField
            label="Points"
            items={item.points}
            onChange={(pi, v) => setPoint(i, pi, v)}
            onAdd={() => setItem(i, "points", [...item.points, ""])}
            onRemove={(pi) =>
              setItem(
                i,
                "points",
                item.points.filter((_, idx) => idx !== pi),
              )
            }
          />
        </div>
      ))}
    </SectionWrapper>
  );
}
