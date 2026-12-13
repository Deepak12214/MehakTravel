"use client";

import { useState } from "react";
import { DiamondHeading } from "@/components/sites/jetsave/ui/DiamondHeading";
import { NewsletterOrnament } from "@/components/sites/jetsave/home/bottom/NewsletterOrnament";
import { PhotoColumn } from "@/components/sites/jetsave/home/bottom/PhotoColumn";
import { newsletter, newsletterColumns } from "@/data/home-bottom";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const css = `
@keyframes nl-up { from { transform: translateY(0); } to { transform: translateY(-50%); } }
@keyframes nl-down { from { transform: translateY(-50%); } to { transform: translateY(0); } }
.nl-col-track { animation-timing-function: linear; animation-iteration-count: infinite; will-change: transform; }
.nl-col-forward { animation-name: nl-up; }
.nl-col-reverse { animation-name: nl-down; }
@media (prefers-reduced-motion: reduce) { .nl-col-track { animation: none; } }
`;

export function HomeNewsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "success">("idle");

  // Client-side only: no backend. Validates the address and shows the source's success text.
  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!EMAIL_RE.test(email.trim())) {
      setStatus("error");
      return;
    }
    setStatus("success");
    setEmail("");
  }

  return (
    <section className="relative z-[2] mb-[140px] flex flex-col max-md:mb-0 max-md:p-[10px] md:flex-row">
      <style>{css}</style>

      <div className="w-full pb-[10px] pl-[10px] pr-[10px] pt-[120px] max-md:p-[10px] md:w-1/2 md:pl-[max(10px,calc((100%-1185px)/2))]">
        <div className="w-full max-w-[500px] px-[10px] max-md:max-w-full">
          <div className="relative z-[1] mx-auto flex w-full max-w-[265px] justify-center bg-jet-cream py-[30px] max-md:max-w-full max-md:py-10 md:mx-0">
            <DiamondHeading className="text-[40px] max-lg:text-[38px] max-md:text-[32px]">
              Sign Up for Our
              <br />
              Newsletter
            </DiamondHeading>
          </div>
          <p className="mt-[10px] text-[16px] font-light leading-[1.3] text-jet-ink max-md:text-center">{newsletter.helper}</p>

          <NewsletterOrnament className="mx-auto mt-[20px] block h-auto w-[454px] max-w-[calc(100%-26px)] max-md:max-w-[70%]" />
          <form onSubmit={onSubmit} noValidate aria-label="Subscribe Form" className="-mt-[2px]">
            <label htmlFor="home-newsletter-email" className="sr-only">
              {newsletter.placeholder}
            </label>
            <input
              id="home-newsletter-email"
              type="email"
              name="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (status !== "idle") setStatus("idle");
              }}
              placeholder={newsletter.placeholder}
              required
              aria-invalid={status === "error"}
              className="block h-[59px] w-full rounded-[20px] border border-white bg-white px-5 text-[24px] font-medium text-jet-ink shadow-[0_1px_4px_rgba(0,0,0,0.12)] outline-none placeholder:text-jet-muted focus:border-jet-red/40"
            />
            <button
              type="submit"
              className="mt-5 block w-[250px] rounded-[30px] bg-jet-red px-[30px] py-3 text-[20px] font-semibold leading-none text-white transition-colors hover:bg-[#b81414] max-md:mx-auto"
            >
              {newsletter.button}
            </button>
            <p
              role={status === "idle" ? undefined : "status"}
              className={`mt-3 min-h-[1.3em] text-[16px] font-medium ${status === "error" ? "text-jet-red" : "text-[#2E7D32]"}`}
            >
              {status === "error" ? newsletter.invalid : status === "success" ? newsletter.success : ""}
            </p>
          </form>
        </div>
      </div>

      <div className="relative hidden overflow-hidden md:block md:w-1/2">
        <div className="relative grid grid-cols-3 pl-[60px]">
          {newsletterColumns.map((col, i) => (
            <PhotoColumn key={i} slides={col.slides} secondsPerSlide={col.secondsPerSlide} reverse={col.reverse} />
          ))}
          <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-[200px] bg-gradient-to-b from-jet-cream/0 to-jet-cream" />
          <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-[200px] bg-gradient-to-t from-jet-cream/0 to-jet-cream" />
        </div>
      </div>
    </section>
  );
}
