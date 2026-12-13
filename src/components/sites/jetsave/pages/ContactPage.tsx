import { ContactDirectory } from "./contact/ContactDirectory";
import { contactIntro, headOffice } from "@/data/contact";

function Ornament() {
  return (
    <svg aria-hidden xmlns="http://www.w3.org/2000/svg" width="584" height="28" viewBox="0 0 584 28" fill="none" className="mx-auto h-auto w-[70%] max-w-[584px] md:mx-0 md:w-[584px] md:max-w-none">
      <rect x="464.344" y="9.56641" width="6.13197" height="6.13197" rx="0.245279" transform="rotate(-15 464.344 9.56641)" fill="#2E2E2E" />
      <rect x="455" y="15.1016" width="6.13197" height="6.13197" rx="0.245279" transform="rotate(-30 455 15.1016)" fill="#2E2E2E" />
      <rect width="6.13197" height="6.13197" rx="0.245279" transform="matrix(-0.965926 -0.258819 -0.258819 0.965926 496.656 9.56641)" fill="#2E2E2E" />
      <rect width="6.13197" height="6.13197" rx="0.245279" transform="matrix(-0.866025 -0.5 -0.5 0.866025 506 15.1016)" fill="#2E2E2E" />
      <path d="M479.105 1.37224V5.21775L473.922 9.276V10.7254L479.105 8.69625L479.681 13.914L478.241 15.3634V15.9431L480.544 15.3634L482.848 15.9431V15.3634L481.408 13.914L481.696 8.69625L487.167 10.7254V9.276L482.039 5.21775V1.37224L480.832 0H480.256L479.105 1.37224Z" fill="#2E2E2E" />
      <path d="M451 14.9995H23.5C16.5 14.6661 2.2 16.5995 1 26.9995" stroke="#2E2E2E" />
      <path d="M510 14.9995H560.5C567.5 14.6661 581.8 16.5995 583 26.9995" stroke="#2E2E2E" />
    </svg>
  );
}

export function ContactPage() {
  return (
    <div className="font-jet-serif text-[#4E4E4E]">
      <section className="mx-auto mb-10 mt-[175px] flex w-full max-w-[950px] flex-col gap-5 p-[10px]">
        <h2 className="text-center text-[16px] font-semibold leading-[1.3] text-jet-red md:text-[18px] lg:text-[20px]">{contactIntro.eyebrow}</h2>
        <h2 className="text-center text-[32px] font-semibold leading-none text-jet-ink md:text-[38px] lg:text-[40px]">{contactIntro.title}</h2>
        <h2 className="text-center text-[20px] font-semibold leading-none text-jet-ink md:text-[22px] lg:text-[24px]">{contactIntro.subtitle}</h2>
      </section>

      <section className="bg-[url('/sites/jetsave/uploads/2024/03/Vector-10-2.svg')] bg-auto bg-[position:left_top] bg-no-repeat px-[10px] pb-[70px] pt-20">
        <div className="mx-auto w-full max-w-[1040px]">
          <div className="mb-0 md:mr-[100px] md:flex md:justify-end">
            <Ornament />
          </div>
          <div className="-mt-[5px] flex flex-wrap rounded-[20px] bg-black/50 backdrop-blur-[7.5px] md:-mt-[10px]">
            <div className="flex w-full flex-col gap-5 overflow-hidden p-5 md:w-[45%] md:p-[50px]">
              <h2 className="text-[16px] font-medium leading-[1.3] text-white md:text-[18px] lg:text-[20px]">{headOffice.title}</h2>
              <ul className="flex flex-col gap-[14px] text-[16px] font-medium leading-[1.3] text-white md:text-[18px] lg:text-[20px]">
                {headOffice.lines.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
              <h2 className="flex items-center text-[16px] font-medium leading-[1.3] text-white after:ml-[10px] after:inline-block after:h-[5px] after:w-[60px] after:bg-white after:content-[''] md:text-[18px] lg:text-[20px]">
                {headOffice.socialTitle}
              </h2>
              <ul className="-mx-[15px] flex flex-wrap text-[14px] font-semibold leading-[0.78] text-white lg:text-[16px]">
                {headOffice.social.map((s) => (
                  <li key={s.label} className="mx-[15px]">
                    <a href={s.href} className="inline-block px-0 transition-colors hover:bg-jet-red/40 hover:px-[5px]">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="w-full md:w-[55%]">
              <div className="overflow-hidden rounded-b-[20px] md:rounded-b-none md:rounded-r-[20px]">
                <iframe
                  title={headOffice.mapTitle}
                  aria-label={headOffice.mapTitle}
                  src={headOffice.mapSrc}
                  loading="lazy"
                  className="block h-[400px] w-full border-0"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto mb-[140px] w-full max-w-[1200px] p-[10px]">
        <ContactDirectory />
      </section>
    </div>
  );
}
