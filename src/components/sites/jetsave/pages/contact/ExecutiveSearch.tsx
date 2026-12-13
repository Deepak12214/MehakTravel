"use client";

import { useState } from "react";
import { executiveCountries, executiveRows, executiveSearchLabel } from "@/data/contact";

/** Native version of the jetsavetours.net/countryemployee iframe: pick a country, see the matching executives. */
export function ExecutiveSearch() {
  const [country, setCountry] = useState("");
  const matches = country
    ? executiveRows.filter((r) => r.contactFor.split(",").some((c) => c.trim().toLowerCase() === country.toLowerCase()))
    : [];

  return (
    <div className="h-[265px] w-full overflow-y-auto font-jet-serif">
      <div className="flex items-center gap-[30px]">
        <span className="w-full max-w-[180px] text-[20px] font-bold text-jet-ink">{executiveSearchLabel}</span>
        <select
          aria-label="Country"
          value={country}
          onChange={(e) => setCountry(e.target.value)}
          className="w-full appearance-none rounded-[20px] border-0 bg-white bg-[url('/sites/jetsave/uploads/2024/05/arrow_drop_down.svg')] bg-[length:24px_auto] bg-[position:right_20px_top_10px] bg-no-repeat px-5 py-2 text-[20px] font-bold text-[#8E8E8E]"
        >
          <option value="">Country</option>
          {executiveCountries.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>
      {country && (
        <div className="mt-5 rounded-[20px] bg-jet-cream p-5 text-[20px]">
          {matches.length === 0 ? (
            <p className="text-jet-ink">No executive found for {country}.</p>
          ) : (
            matches.map((r) => (
              <div key={r.lines[0]} className="mb-3 text-[#4E4E4E] last:mb-0">
                {r.lines.map((l, i) => (
                  <p key={l} className={i === 0 ? "font-bold text-jet-ink" : "text-[16px]"}>
                    {l}
                  </p>
                ))}
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
