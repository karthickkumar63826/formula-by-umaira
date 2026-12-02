"use client";
import { useState, useEffect } from "react";
import SectionWrapper from "@/components/admin/SectionWrapper";
import { Field } from "@/components/admin/Field";
import { SubHeading } from "@/components/admin/SubHeading";
import { DEFAULT_WEBINAR_FOOTER_CTA } from "@/constants/webinarFooterCta";

function init(data) {
  return {
    cta: { ...DEFAULT_WEBINAR_FOOTER_CTA.cta, ...data?.cta },
  };
}

export default function FooterCtaSection({ data, onSave, saving }) {
  const [form, setForm] = useState(init(data));

  useEffect(() => {
    setForm(init(data));
  }, [JSON.stringify(data)]);

  function save() {
    onSave({ cta: form.cta });
  }

  return (
    <SectionWrapper
      title="Final Call to Action"
      onSave={save}
      saving={saving}
    >
      <SubHeading label="Registration button" />
      <Field
        label="Button text"
        value={form.cta.text}
        onChange={(value) =>
          setForm((previous) => ({
            ...previous,
            cta: { ...previous.cta, text: value },
          }))
        }
      />
    </SectionWrapper>
  );
}
