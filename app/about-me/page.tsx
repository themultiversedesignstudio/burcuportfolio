import type { Metadata } from "next";
import { ResumePanel } from "@/components/resume-panel";

export const metadata: Metadata = {
  title: "About me",
  description:
    "NYC-based product designer and founder of Multiverse Design Studio. Experience includes Neurocycle, Despark, and Splyt.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto w-full max-w-[1440px] px-5 pb-16 md:px-10">
      <h1 className="pt-8 font-bold lowercase leading-[0.8] tracking-[-0.07em] text-cream text-[clamp(4.2rem,20vw,18.4rem)] md:pt-12">
        about me
      </h1>
      <div className="mt-14 md:mt-20">
        <ResumePanel />
      </div>
    </div>
  );
}
