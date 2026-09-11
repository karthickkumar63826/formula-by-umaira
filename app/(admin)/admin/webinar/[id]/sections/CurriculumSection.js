"use client";
import { useState, useEffect } from "react";
import { Plus, Trash2 } from "lucide-react";
import SectionWrapper from "@/components/admin/SectionWrapper";
import { Field } from "@/components/admin/Field";
import { ArrayField } from "@/components/admin/ArrayField";

const EMPTY_ITEM = { title: "", description: "", points: [""] };
const DEFAULT = { headline: "", items: [{ ...EMPTY_ITEM }] };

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
      : [{ ...EMPTY_ITEM }],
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
          className="inline-flex items-center gap-1 rounded-lg bg-indigo-50 border border-indigo-100 px-2.5 py-1 text-xs font-semibold text-indigo-600 hover:bg-indigo-100 transition"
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
