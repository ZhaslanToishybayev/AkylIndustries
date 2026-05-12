"use client";

import { useState } from "react";
import { submitLead } from "@/actions/leads";

type Field = {
  name: string;
  label: string;
  type: "text" | "email" | "tel" | "textarea" | "select";
  options?: string[];
  required?: boolean;
};

type Props = {
  fields: Field[];
  submitLabel?: string;
  formType?: string;
};

export default function ContactForm({ fields, submitLabel = "Отправить запрос", formType = "general" }: Props) {
  const [values, setValues] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await submitLead({ formType, ...values });
      setSubmitted(true);
    } catch {
      setError("Ошибка отправки. Попробуйте ещё раз.");
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div
        className="p-8 rounded-lg text-center"
        style={{ backgroundColor: "#1C0F07", border: "1px solid rgba(72,199,217,0.3)" }}
      >
        <div className="text-2xl mb-3" style={{ color: "#48C7D9" }}>◉</div>
        <h3
          className="text-sm font-bold mb-2"
          style={{ color: "#F0E8DC", fontFamily: "var(--font-unbounded)" }}
        >
          Запрос принят
        </h3>
        <p
          className="text-xs leading-relaxed"
          style={{ color: "rgba(240,232,220,0.5)", fontFamily: "var(--font-commissioner)" }}
        >
          Наш специалист свяжется с вами в течение 24 часов в рабочие дни.
        </p>
      </div>
    );
  }

  const baseStyle = {
    backgroundColor: "#120A04",
    border: "1px solid rgba(230, 199, 122, 0.15)",
    color: "#F0E8DC",
    fontFamily: "var(--font-commissioner)",
    outline: "none",
    borderRadius: "4px",
  };
  const labelStyle = {
    color: "rgba(240,232,220,0.45)",
    fontFamily: "var(--font-unbounded)",
    fontSize: "10px",
    letterSpacing: "0.1em",
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      {fields.map((field) => (
        <div key={field.name} className="flex flex-col gap-1.5">
          <label style={labelStyle} className="uppercase tracking-widest">
            {field.label}
            {field.required && <span style={{ color: "#E6C77A" }}> *</span>}
          </label>
          {field.type === "textarea" ? (
            <textarea
              name={field.name}
              required={field.required}
              rows={4}
              className="px-4 py-3 text-sm resize-none"
              style={baseStyle}
              value={values[field.name] ?? ""}
              onChange={(e) => setValues((v) => ({ ...v, [field.name]: e.target.value }))}
              onFocus={(e) => { e.target.style.borderColor = "rgba(230, 199, 122, 0.45)"; }}
              onBlur={(e) => { e.target.style.borderColor = "rgba(230, 199, 122, 0.15)"; }}
            />
          ) : field.type === "select" ? (
            <select
              name={field.name}
              required={field.required}
              className="px-4 py-3 text-sm"
              style={{ ...baseStyle, cursor: "pointer" }}
              value={values[field.name] ?? ""}
              onChange={(e) => setValues((v) => ({ ...v, [field.name]: e.target.value }))}
              onFocus={(e) => { e.target.style.borderColor = "rgba(230, 199, 122, 0.45)"; }}
              onBlur={(e) => { e.target.style.borderColor = "rgba(230, 199, 122, 0.15)"; }}
            >
              <option value="" disabled>Выберите...</option>
              {field.options?.map((opt) => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
          ) : (
            <input
              type={field.type}
              name={field.name}
              required={field.required}
              className="px-4 py-3 text-sm"
              style={baseStyle}
              value={values[field.name] ?? ""}
              onChange={(e) => setValues((v) => ({ ...v, [field.name]: e.target.value }))}
              onFocus={(e) => { e.target.style.borderColor = "rgba(230, 199, 122, 0.45)"; }}
              onBlur={(e) => { e.target.style.borderColor = "rgba(230, 199, 122, 0.15)"; }}
            />
          )}
        </div>
      ))}

      {error && (
        <p className="text-xs" style={{ color: "#F87171", fontFamily: "var(--font-commissioner)" }}>
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="mt-2 px-8 py-3.5 text-xs tracking-widest uppercase font-semibold transition-all duration-200"
        style={{
          backgroundColor: loading ? "rgba(230,199,122,0.5)" : "#E6C77A",
          color: "#080503",
          fontFamily: "var(--font-unbounded)",
          borderRadius: "4px",
          border: "none",
          cursor: loading ? "not-allowed" : "pointer",
        }}
        onMouseEnter={(e) => { if (!loading) (e.target as HTMLButtonElement).style.backgroundColor = "#FFD700"; }}
        onMouseLeave={(e) => { if (!loading) (e.target as HTMLButtonElement).style.backgroundColor = "#E6C77A"; }}
      >
        {loading ? "Отправка..." : submitLabel}
      </button>
    </form>
  );
}
