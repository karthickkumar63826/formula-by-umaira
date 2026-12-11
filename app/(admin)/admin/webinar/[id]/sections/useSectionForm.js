import { useState, useEffect } from "react";

export function useSectionForm(data, defaultValue) {
  const [form, setForm] = useState(() => mergeDeep(defaultValue, data));

  useEffect(() => {
    setForm(mergeDeep(defaultValue, data));
  }, [JSON.stringify(data)]);

  return [form, setForm];
}

function mergeDeep(defaults, incoming) {
  if (!incoming || Object.keys(incoming).length === 0) return { ...defaults };
  const result = { ...defaults };
  for (const key of Object.keys(defaults)) {
    if (incoming[key] !== undefined) {
      result[key] = incoming[key];
    }
  }
  return result;
}
