import { BrainBadge } from "@/components/brain-badge";
import { ProjectCard } from "@/components/project-card";
import { ResumePanel } from "@/components/resume-panel";
import { Button } from "@/components/ui/button";
import { projects, site } from "@/lib/site";

export default function HomePage() {
  return (
    <div className="mx-auto w-full max-w-[1440px]">
      <section className="px-5 pb-10 pt-8 md:px-10 md:pb-16 md:pt-12">
        <h1 className="relative mb-[0.16em] w-fit pr-[0.62em] font-bold lowercase leading-[0.86] tracking-[-0.06em] text-cream text-[clamp(3.8rem,18vw,14.125rem)] md:whitespace-nowrap md:text-[12.6vw]">
          burcu{" "}
          <br className="md:hidden" />
          payidarol
          <BrainBadge className="absolute bottom-[0.02em] right-0 size-[0.55em]" />
        </h1>
        <p className="max-w-[40rem] text-left text-[1.25rem] font-normal leading-snug tracking-[-0.01em] text-cream md:text-[1.375rem]">
          {site.tagline}
        </p>
        <Button
          asChild
          className="mt-6 h-auto rounded-full bg-cream-pill px-5 py-2.5 text-sm font-medium text-ink hover:bg-cream"
        >
          <a href={site.resumeHref} download>
            Download resume
          </a>
        </Button>
      </section>

      <section id="work" className="space-y-16 pt-4 md:space-y-24">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} bleed />
        ))}
      </section>

      <section className="px-5 pt-24 md:px-10 md:pt-36">
        <h2 className="max-w-5xl text-[clamp(1.8rem,4.4vw,3.4rem)] font-normal leading-[1.12] tracking-tight text-cream">
          I&apos;m Burcu, a NYC-based Product Designer specializing in end-to-end
          product design, from user research and strategy to execution and
          delivery.
        </h2>

        <div className="mt-16">
          <ResumePanel />
        </div>
      </section>
    </div>
  );
}
