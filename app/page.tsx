import { BrainBadge } from "@/components/brain-badge";
import { ProjectCard } from "@/components/project-card";
import { ResumePanel } from "@/components/resume-panel";
import { Button } from "@/components/ui/button";
import { projects, site } from "@/lib/site";

export default function HomePage() {
  return (
    <div className="mx-auto w-full max-w-[1440px]">
      <section className="px-5 pb-10 pt-8 md:px-10 md:pb-16 md:pt-12">
        <h1 className="text-display relative mb-[0.16em] w-fit pr-[0.62em] font-bold lowercase leading-[0.86] tracking-[-0.06em] text-cream md:whitespace-nowrap">
          burcu{" "}
          <br className="md:hidden" />
          payidarol
          <BrainBadge className="absolute bottom-[0.02em] right-0 size-[0.55em]" />
        </h1>
        <p className="text-body max-w-[40rem] text-left font-normal tracking-[-0.01em] text-cream">
          {site.tagline}
        </p>
        <Button
          asChild
          className="text-ui mt-6 h-auto rounded-full bg-cream-pill px-5 py-2.5 font-medium text-ink hover:bg-cream"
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
        <h2 className="text-section max-w-5xl font-normal leading-[1.12] tracking-tight text-cream">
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
