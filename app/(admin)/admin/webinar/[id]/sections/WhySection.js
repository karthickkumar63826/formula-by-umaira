"use client";

import { useEffect, useState } from "react";
import SectionWrapper from "@/components/admin/SectionWrapper";
import { ArrayField } from "@/components/admin/ArrayField";
import { Field } from "@/components/admin/Field";

const DEFAULT = {
  eyebrow: "Why stop at using skincare?",
  headline: "You've Been Using Skincare. Now Learn to Make It.",
  lead: "You know how to apply a serum. But do you know how it's made?",
  questions: [
    "What ingredients go into it?",
    "How much of each ingredient should you add?",
    "What should you mix first?",
    "How do these ingredients come together to create a serum?",
  ],
  explanation: "That's exactly what we're going to teach you.",
  reassurance:
    "You don't need a chemistry degree or previous formulation experience. We'll guide you through the process in a simple, practical way.",
  closing: "This time, you're not just the skincare user. You're the creator.",
  ctaText: "I WANT TO LEARN",
};

function createForm(data) {
  return {
    ...DEFAULT,
    ...data,
    questions: data?.questions?.length ? data.questions : DEFAULT.questions,
  };
}

export default function WhySection({ data, onSave, saving }) {
  const [form, setForm] = useState(() => createForm(data));

  useEffect(() => {
    setForm(createForm(data));
  }, [JSON.stringify(data)]);

  function set(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  return (
    <SectionWrapper
      title="Why learn formulation?"
      onSave={() => onSave(form)}
      saving={saving}
    >
      <Field
        label="Eyebrow"
        value={form.eyebrow}
        onChange={(value) => set("eyebrow", value)}
      />
      <Field
        label="Headline"
        value={form.headline}
        onChange={(value) => set("headline", value)}
      />
      <Field
        label="Opening question"
        value={form.lead}
        onChange={(value) => set("lead", value)}
      />
      <ArrayField
        label="Questions to explore"
        items={form.questions}
        onChange={(index, value) =>
          set(
            "questions",
            form.questions.map((item, itemIndex) =>
              itemIndex === index ? value : item,
            ),
          )
        }
        onAdd={() => set("questions", [...form.questions, ""])}
        onRemove={(index) =>
          set(
            "questions",
            form.questions.filter((_, itemIndex) => itemIndex !== index),
          )
        }
        textarea
      />
      <Field
        label="What the class teaches"
        value={form.explanation}
        onChange={(value) => set("explanation", value)}
        textarea
      />
      <Field
        label="Beginner reassurance"
        value={form.reassurance}
        onChange={(value) => set("reassurance", value)}
        textarea
      />
      <Field
        label="Closing statement"
        value={form.closing}
        onChange={(value) => set("closing", value)}
        textarea
      />
      <Field
        label="Button text"
        value={form.ctaText}
        onChange={(value) => set("ctaText", value)}
      />
    </SectionWrapper>
  );
}
