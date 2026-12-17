import Image from "next/image";
import { site } from "@/lib/site";

const career = [
  {
    title: "Head of Product Design · Neurocycle",
    meta: "January 2024 – Present · Remote",
  },
  {
    title: "Founder, Product Design Engineer · Multiverse Design Studio",
    meta: "June 2023 – Present · Remote",
  },
  {
    title: "UX/UI Designer · Despark",
    meta: "April 2023 – December 2023 · Remote",
  },
  {
    title: "UX/UI Designer · Splyt",
    meta: "April 2022 – April 2023 · Remote",
  },
  {
    title: "Technical Specialist · Apple",
    meta: "November 2019 – April 2022 · Edison, NJ",
  },
];

const pill =
  "inline-flex items-center rounded-full border border-cream/30 px-4 py-1.5 text-sm text-cream transition-colors hover:border-cream hover:bg-cream/5";

export function ResumePanel() {
  return (
    <div className="grid items-start gap-14 md:grid-cols-[minmax(280px,420px)_minmax(0,1fr)] md:gap-x-16 lg:gap-x-24">
      <aside>
        <div className="mb-5 overflow-hidden rounded-[24px]">
          <Image
            src="/images/home/portrait.jpg"
            alt="Burcu Payidarol, a young woman with dark hair in a black sweater, facing the camera on a white background"
            width={900}
            height={1200}
            className="aspect-[4/5] h-auto w-full object-cover object-top"
            priority
          />
        </div>
        <h2 className="text-[1.7rem] font-semibold tracking-tight text-cream">
          {site.displayName}
        </h2>
        <p className="mt-2 max-w-sm text-[15px] leading-snug text-cream">
          Head of Product Design · Design Systems, AI &amp; Product Experience
        </p>
        <a
          href={site.mailto}
          className="mt-5 block text-[15px] text-cream underline-offset-4 hover:underline"
        >
          {site.email}
        </a>
        <div className="mt-4 flex flex-wrap gap-2">
          <a href={site.linkedin} className={pill}>
            LinkedIn
          </a>
          <a href={site.resumeHref} download className={pill}>
            Download resume
          </a>
        </div>

        <section className="mt-8 border-t border-cream/15 pt-5">
          <h3 className="text-[11px] font-medium uppercase tracking-[0.16em] text-cream-soft">
            Professional career
          </h3>
          <ul className="mt-5 space-y-5">
            {career.map((job) => (
              <li key={job.title}>
                <p className="text-[15px] font-semibold leading-snug text-cream">
                  {job.title}
                </p>
                <p className="mt-1 text-[13px] text-cream-soft">{job.meta}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-6 border-t border-cream/15 pt-5">
          <h3 className="text-[11px] font-medium uppercase tracking-[0.16em] text-cream-soft">
            Education
          </h3>
          <div className="mt-5">
            <p className="text-[15px] font-semibold leading-snug text-cream">
              Rutgers University
            </p>
            <p className="mt-1 max-w-xs text-[13px] leading-snug text-cream-soft">
              Bachelor&apos;s Degree · Information Technology and Informatics
              and Psychology
            </p>
          </div>
        </section>
      </aside>

      <div className="max-w-xl md:pt-1">
        <div className="space-y-5 text-[15px] leading-relaxed text-cream">
          <p>
            The best products come from real collaboration. You get a strategic
            partner who learns your business, your users, and your goals, then
            helps you grow through product strategy and ideas that land with
            both users and stakeholders.
          </p>
          <p>
            You&apos;ll find me exploring NYC&apos;s coffee scene, getting lost
            in a good book, traveling to new places, or analyzing opportunities
            in the stock market.
          </p>
        </div>
        <p className="mt-10 text-[13px] text-cream-soft">Currently reading</p>
        <figure className="mt-3">
          <Image
            src="/images/home/east-of-eden.jpg"
            alt="East of Eden by John Steinbeck book cover"
            width={400}
            height={600}
            className="h-auto w-[168px] object-cover"
          />
          <figcaption className="mt-2 text-[13px] text-cream-soft">
            East of Eden — John Steinbeck
          </figcaption>
        </figure>
      </div>
    </div>
  );
}
