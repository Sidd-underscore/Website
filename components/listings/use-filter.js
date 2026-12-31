import { useState } from "react";

function countValues(items, field) {
  const counts = {};
  for (const value of items.flatMap((item) => item[field])) {
    counts[value] = (counts[value] ?? 0) + 1;
  }
  return counts;
}

export function useFilter({ label, field, items, initial }) {
  const [selected, setSelected] = useState(initial);

  function allows(item) {
    if (selected.length === 0) return true;
    return item[field].some((value) => selected.includes(value));
  }

  function toggle(value) {
    const others = selected.filter((other) => other !== value);
    const wasSelected = others.length < selected.length;
    setSelected(wasSelected ? others : [...selected, value]);
  }

  return {
    label,
    selected,
    counts: countValues(items, field),
    allows,
    toggle,
    showOnly: (value) => setSelected([value]),
    clear: () => setSelected([]),
  };
}
