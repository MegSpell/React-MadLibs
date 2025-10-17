import { useEffect, useMemo, useState } from "react";

export default function MadlibForm({ fields, onSubmit }) {
  // Build initial state shape from fields
  const initial = useMemo(
    () =>
      Object.fromEntries(
        fields.map((f) => [f.name, ""])
      ),
    [fields]
  );

  const [form, setForm] = useState(initial);
  const [touched, setTouched] = useState({}); // for tiny UX hinting

  // If fields change (user switches story), reset
  useEffect(() => {
    setForm(initial);
    setTouched({});
  }, [initial]);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  }

  function handleBlur(e) {
    const { name } = e.target;
    setTouched((t) => ({ ...t, [name]: true }));
  }

  // Bonus validation: every field must be non-empty after trimming
  const allFilled = useMemo(
    () => Object.values(form).every((v) => v.trim().length > 0),
    [form]
  );

  function submit(e) {
    e.preventDefault();
    if (!allFilled) return; // guard
    // Normalize values by trimming
    const trimmed = Object.fromEntries(
      Object.entries(form).map(([k, v]) => [k, v.trim()])
    );
    onSubmit(trimmed);
  }

  return (
    <form className="madlib-form" onSubmit={submit} noValidate>
      <h2>Fill in the blanks</h2>

      <div className="grid">
        {fields.map((f) => {
          const value = form[f.name] ?? "";
          const isError = (touched[f.name] || value !== "") && value.trim() === "";
          return (
            <label key={f.name} className={`field ${isError ? "error" : ""}`}>
              <span>{f.label}</span>
              <input
                type={f.type ?? "text"}
                name={f.name}
                value={value}
                placeholder={f.placeholder ?? ""}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={isError}
                aria-describedby={isError ? `${f.name}-err` : undefined}
              />
              {isError && (
                <small id={`${f.name}-err`} className="err">
                  Required
                </small>
              )}
            </label>
          );
        })}
      </div>

      <div className="actions">
        <button className="btn primary" disabled={!allFilled}> 
          Create Story
        </button>
      </div>
    </form>
  );
}
