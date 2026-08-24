import type { MultilingualText } from "@/lib/types";

interface MultilingualInputProps {
  label: string;
  value: MultilingualText;
  onChange: (value: MultilingualText) => void;
  rows?: number;
}

export default function MultilingualInput({
  label,
  value,
  onChange,
  rows = 3,
}: MultilingualInputProps) {
  const fields: { key: keyof MultilingualText; label: string; dir?: string }[] = [
    { key: "urdu", label: "Urdu", dir: "rtl" },
    { key: "roman", label: "Roman Urdu" },
    { key: "english", label: "English" },
  ];

  return (
    <div className="space-y-3">
      <label className="block text-sm font-medium text-warq-text">{label}</label>
      {fields.map((field) => (
        <div key={field.key}>
          <span className="mb-1 block text-xs text-warq-muted">
            {field.label}
          </span>
          {rows > 1 ? (
            <textarea
              value={value[field.key]}
              onChange={(e) =>
                onChange({ ...value, [field.key]: e.target.value })
              }
              rows={rows}
              dir={field.dir}
              className={`w-full rounded-lg border border-warq-border bg-warq-bg px-4 py-2 text-warq-text focus:border-warq-accent focus:outline-none ${field.key === "urdu" ? "font-urdu text-right" : ""}`}
            />
          ) : (
            <input
              type="text"
              value={value[field.key]}
              onChange={(e) =>
                onChange({ ...value, [field.key]: e.target.value })
              }
              dir={field.dir}
              className={`w-full rounded-lg border border-warq-border bg-warq-bg px-4 py-2 text-warq-text focus:border-warq-accent focus:outline-none ${field.key === "urdu" ? "font-urdu text-right" : ""}`}
            />
          )}
        </div>
      ))}
    </div>
  );
}
