"use client";

import { useState } from "react";
import { queryForm } from "@/data/about";

type Values = Record<string, string>;

/** The source's "Query form" (Elementor popup 1526). Client-side validation only, no backend. */
export function QueryForm() {
  const [values, setValues] = useState<Values>({});
  const [errors, setErrors] = useState<Values>({});
  const [done, setDone] = useState(false);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const next: Values = {};
    for (const f of queryForm.fields) {
      const v = (values[f.name] ?? "").trim();
      if (f.required && !v) next[f.name] = "This field is required";
      else if (f.type === "email" && v && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) next[f.name] = "Please enter a valid email address.";
    }
    setErrors(next);
    if (Object.keys(next).length === 0) setDone(true);
  }

  const input =
    "w-full rounded-[10px] border border-[#8E8E8E] bg-[#FFF5E0] px-4 py-2 text-[18px] text-jet-muted placeholder:text-jet-muted/70 outline-none focus:border-jet-red md:text-[20px]";

  return (
    <div className="mx-auto w-full max-w-[760px] rounded-[20px] bg-[#FFF5E0] p-10">
      <h2 className="mb-6 text-center text-[32px] font-semibold leading-none text-jet-ink md:text-[40px]">{queryForm.title}</h2>
      {done ? (
        <p role="status" className="text-center text-[20px] font-medium text-[#4E4E4E]">
          {queryForm.success}
        </p>
      ) : (
        <form noValidate onSubmit={submit} aria-label={queryForm.title} className="flex flex-col gap-6">
          {queryForm.fields.map((f) => (
            <div key={f.name} className="flex flex-col gap-1">
              <label htmlFor={`qf-${f.name}`} className="text-[16px] font-medium text-[#4E4E4E] md:text-[20px]">
                {f.label}
              </label>
              {f.type === "textarea" ? (
                <textarea
                  id={`qf-${f.name}`}
                  rows={4}
                  placeholder={queryForm.placeholder}
                  value={values[f.name] ?? ""}
                  onChange={(e) => setValues({ ...values, [f.name]: e.target.value })}
                  className={input}
                />
              ) : (
                <input
                  id={`qf-${f.name}`}
                  type={f.type}
                  placeholder={queryForm.placeholder}
                  value={values[f.name] ?? ""}
                  onChange={(e) => setValues({ ...values, [f.name]: e.target.value })}
                  className={input}
                />
              )}
              {errors[f.name] && <span className="text-[14px] text-jet-red">{errors[f.name]}</span>}
            </div>
          ))}
          <p className="text-[16px] font-medium text-[#4E4E4E] md:text-[20px]">{queryForm.note}</p>
          <div>
            <button type="submit" className="rounded-[30px] bg-jet-red px-[30px] py-[10px] text-[18px] font-semibold leading-none text-white md:text-[20px]">
              {queryForm.submit}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
