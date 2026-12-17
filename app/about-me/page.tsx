import type { Metadata } from "next";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About me",
  description:
    "NYC-based product designer and founder of Multiverse Design Studio. Experience includes Neurocycle, Despark, and Splyt.",
};

const experience = [
  {
    company: "Neurocycle",
    role: "Head of product",
    dates: "Jan 2024 – now",
    note: "Lead end-to-end redesign decreasing user error by 40% and improving App Store ratings from 3.2 to 4.0 and Google Play from 3.0 to 3.8.",
    mark: "N",
  },
  {
    company: "Multiverse Design Studio",
    role: "Product design engineer",
    dates: "Jun 2023 – now",
    note: "Design and build live digital products, from design systems and a website-integrated POS to AI-assisted client workflows.",
    mark: "M",
  },
  {
    company: "Despark",
    role: "UX UI designer",
    dates: "Apr 2023 – Dec 2023",
    note: "Streamline a custom user flow to simplify the process of joining missions, improving user experience by 20%.",
    mark: "D",
  },
  {
    company: "Splyt",
    role: "UX UI designer",
    dates: "Apr 2022 – Apr 2023",
    note: "Co-lead simplifying the user payment splitting processes lead to 30% decrease in user support requests.",
    mark: "S",
  },
  {
    company: "Apple",
    role: "Technical specialist",
    dates: "Nov 2019 – Apr 2022",
    note: "Perform usability assessments identifying potential technical obstacles to an optimal user experience and recommending innovative solutions leading user satisfaction and usability.",
    mark: "A",
  },
];

function Mark({ children }: { children: string }) {
  return (
    <span
      className="flex size-9 shrink-0 items-center justify-center rounded-[10px] border border-cream/10 bg-cream/5 text-xs font-semibold text-cream"
      aria-hidden
    >
      {children}
    </span>
  );
}

export default function AboutPage() {
  return (
    <div className="mx-auto w-full max-w-[1440px] px-5 pb-16 md:px-10">
      <h1 className="pt-8 font-bold lowercase leading-[0.8] tracking-[-0.07em] text-cream text-[clamp(4.2rem,20vw,18.4rem)] md:pt-12">
        about me
      </h1>

      <div className="mt-12 grid items-start gap-12 md:mt-16 md:grid-cols-[minmax(280px,380px)_1fr] md:gap-x-16 lg:gap-x-24">
        <aside className="md:sticky md:top-24">
          <div className="overflow-hidden rounded-[24px]">
            <Image
              src="/images/home/portrait.jpg"
              alt="Burcu Payidarol, a young woman with dark hair in a black sweater, facing the camera on a white background"
              width={900}
              height={1200}
              className="aspect-[4/5] h-auto w-full object-cover object-top"
              priority
            />
          </div>

          <div className="mt-5">
            <p className="text-[1.35rem] font-semibold tracking-tight text-cream">
              {site.displayName}
            </p>
            <p className="mt-1 text-[13px] text-cream-soft">
              Product designer · New York
            </p>
            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[13px]">
              <a
                href={site.linkedin}
                className="text-cream-soft underline-offset-4 hover:text-cream hover:underline"
              >
                LinkedIn
              </a>
              <a
                href={site.mailto}
                className="text-cream-soft underline-offset-4 hover:text-cream hover:underline"
              >
                {site.email}
              </a>
            </div>
          </div>

          <div className="mt-8">
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-pink">
              Experience
            </p>
            <ul className="mt-4 space-y-5">
              {experience.map((job) => (
                <li key={job.company} className="flex items-start gap-3">
                  <Mark>{job.mark}</Mark>
                  <div className="min-w-0">
                    <div className="flex items-baseline justify-between gap-3">
                      <p className="text-[13px] font-semibold leading-snug text-cream">
                        {job.company}
                      </p>
                      <p className="shrink-0 text-[11px] text-cream-soft">
                        {job.dates}
                      </p>
                    </div>
                    <p className="mt-0.5 text-[12px] text-cream-soft">{job.role}</p>
                    <p className="mt-1 text-[12px] leading-snug text-cream-soft">
                      {job.note}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 border-t border-cream/10 pt-5">
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-pink">
              Education
            </p>
            <div className="mt-4 flex items-start gap-3">
              <Mark>R</Mark>
              <div className="min-w-0">
                <p className="text-[13px] font-semibold leading-snug text-cream">
                  Rutgers University
                </p>
                <p className="mt-0.5 text-[12px] text-cream-soft">
                  Bachelor&apos;s in ITI and Psychology
                </p>
              </div>
            </div>
          </div>
        </aside>

        <div className="max-w-xl md:pt-2">
          <div className="space-y-4 text-copy">
            <p>
              I&apos;m a product designer and user researcher leading product and
              visual design initiatives for startups and small businesses,
              combining strategy, storytelling, and user experience to drive
              growth.
            </p>
            <p>
              I founded Multiverse Design Studio, where I design and build live
              digital products for clients.
            </p>
            <p>
              I graduated from Rutgers University with a bachelors in ITI and
              Psychology have been designing digital products professionally for
              four years.
            </p>
          </div>
          <Button
            asChild
            className="mt-10 h-auto rounded-full bg-cream-pill px-5 py-2.5 text-sm font-medium text-ink hover:bg-cream"
          >
            <a href={site.resumeHref} download>
              Download resume
            </a>
          </Button>
        </div>
      </div>
    </div>
  );
}
