import type { Metadata } from "next";
import Image from "next/image";
import {
  CaseCopy,
  CaseFigure,
  CaseHero,
  CaseList,
  CaseMeta,
  CasePage,
  CaseSection,
  OtherProjects,
  PhoneStrip,
} from "@/components/case-study";

export const metadata: Metadata = {
  title: "Neurocycle — onboarding redesign",
  description:
    "Newer end-to-end redesign of Dr. Leaf’s Neurocycle program: clearer onboarding and a modernized Brain-Ee character. Separate from the earlier shipped version, which reduced user errors by 40%.",
};

const shippedResults = [
  { value: "40%", label: "fewer user errors" },
  { value: "22%", label: "higher retention" },
  { value: "3.2 to 4.0", label: "App Store rating" },
  { value: "3.0 to 3.8", label: "Google Play rating" },
];

const finalPhones = [
  { src: "/images/neurocycle/sokjhWduoul6dkvsqhxk3KJNJe0.png", alt: "Neurocycle splash screen with Brain-Ee" },
  { src: "/images/neurocycle/GQiXCrvCKyCr7GV32Sodu8TbM.png", alt: "Neurocycle create account form" },
  { src: "/images/neurocycle/KQYoxEjsb8JfzZgREHZqs0XuW8.png", alt: "Birthday question in Neurocycle onboarding" },
  { src: "/images/neurocycle/9UXMfVPROK2dOhUgAyYh7s4pWQk.png", alt: "Country selection in Neurocycle onboarding" },
  { src: "/images/neurocycle/dNgq1TDie5JoHpujvTYw10hamyQ.png", alt: "How did you find us question in Neurocycle onboarding" },
  { src: "/images/neurocycle/h4QYbX0SbxOTBBkR8S3ZnTEmcg.png", alt: "What do you hope to improve question" },
  { src: "/images/neurocycle/PX8ofWR06eyBadRAHLXtk10UaAo.png", alt: "How the 7 day Neurocycle trial works" },
  { src: "/images/neurocycle/t7g5IboBQemkqU2v2r2eSdujGk.png", alt: "Trial reminder calendar in Neurocycle" },
  { src: "/images/neurocycle/8QCM5IpVXE43p280xx8BzP59ck.png", alt: "Brain Prep visualization exercise start" },
  { src: "/images/neurocycle/sLs7fr9MJsz3yeEp4oJcezzBF0.png", alt: "Protective shield visualization step" },
  { src: "/images/neurocycle/zkRaLZ8y2S6V3Vx39pEsZBVEU8.png", alt: "See this in your mind's eye shield step" },
  { src: "/images/neurocycle/HIZ5vcdmDZt7x8ZK17b2jAdjwlA.png", alt: "Shield protecting from arrows visualization" },
  { src: "/images/neurocycle/c6caR6sqgToAbbjMH2Cn77WZd6k.png", alt: "Positive energy in the mind and brain step" },
  { src: "/images/neurocycle/RrsiecW1xQtA8zvxPFwUqJ3rws.png", alt: "You just built mental resilience" },
  { src: "/images/neurocycle/z7Ynr5iDsFlHsA6Y4DwMYbzkGg.png", alt: "Optional mental health research consent" },
];

export default function NeurocyclePage() {
  return (
    <CasePage>
      <CaseHero
        title="neurocycle"
        image="/images/neurocycle/hero.png"
        alt="Neurocycle Day 1 home on a MacBook and iPhone, with the pink Brain-Ee character"
      />

      <div className="px-5 md:px-10">
        <section className="mt-16">
          <p className="text-meta text-cream-soft">Project Overview</p>
          <h2 className="case-type mt-4 text-cream">
            Led the end-to-end redesign of Dr. Leaf’s 5-step program into a
            structured, gamified experience designed to support lasting behavior
            change and reinforce positive daily habits.
          </h2>
          <CaseCopy>
            <p>
              This case study shows the newer redesign. Brain Prep exercises
              are live in the app, and the rest of the redesign is still
              rolling out. It is separate from the version of the app I shipped
              before it, and that earlier version&apos;s results are in the
              next section.
            </p>
          </CaseCopy>
          <CaseMeta
            items={[
              { label: "Project Type", value: "b2b, b2c" },
              { label: "My Role", value: "head of product design" },
              { label: "Year", value: "2024" },
              {
                label: "Status",
                value: "brain prep exercises live, rest rolling out",
              },
            ]}
          />
        </section>

        <CaseSection
          label="Earlier Shipped Version"
          heading="The version I shipped before this redesign delivered measurable product improvements"
        >
          <CaseCopy>
            <p>
              As Head of Product Design, I shipped a version of the Neurocycle
              app before this redesign. The results below are from that earlier
              version, not from the redesign in this case study. They were
              measured around June 2024.
            </p>
          </CaseCopy>
          <dl className="mx-auto mt-8 grid max-w-xl grid-cols-2 gap-6 text-center text-cream">
            {shippedResults.map((result) => (
              <div key={result.label}>
                <dt className="text-section font-bold tracking-tight">
                  {result.value}
                </dt>
                <dd className="mt-1 text-meta text-cream-soft">
                  {result.label}
                </dd>
              </div>
            ))}
          </dl>
          <CaseCopy>
            <p>
              The screens marked BEFORE in this case study show the app before
              this redesign.
            </p>
          </CaseCopy>
          <figure className="mt-10">
            {/* Shows only the BEFORE half of the account-creation comparison used under Solutions. */}
            <div className="relative mx-auto aspect-[2048/800] w-full overflow-hidden rounded-[28px] md:max-w-[664px]">
              <Image
                src="/images/neurocycle/7aIw9mUZIU5YX51q6w8iNoKysY.png"
                alt="BEFORE: Neurocycle splash screen and account form as they were before the redesign"
                width={2048}
                height={1603}
                className="absolute left-0 top-0 h-auto w-full max-w-none"
                sizes="(min-width: 768px) 664px, 100vw"
              />
            </div>
          </figure>
        </CaseSection>

        <CaseSection
          label="Problem"
          heading="Lack of transparency during onboarding created early user abandonment"
        >
          <CaseCopy>
            <p>
              User research surveying 1000+ users revealed that many users felt
              uncertain about subscription expectations and onboarding
              requirements before experiencing the product&apos;s value.
              Confusing free trial language, lengthy account creation, and a 20+
              minute introductory video created friction that contributed to
              early abandonment.
            </p>
          </CaseCopy>
        </CaseSection>

        <CaseSection
          label="High-Level Solution"
          heading="Redesigned the onboarding experience to reduce friction, increase trust, and improve early user engagement."
        />

        <div className="mt-16">
          <p className="text-meta text-cream-soft">Solutions</p>
          <h3 className="case-type mt-3 text-pink">
            1. Optimized account creation to increase onboarding conversion
          </h3>
          <CaseList
            items={[
              "Implemented quick sign-up options that allowed users to bypass repetitive email and password entry.",
              "Expected to increase onboarding completion and account creation rates by reducing unnecessary friction.",
            ]}
          />
          <CaseFigure
            src="/images/neurocycle/7aIw9mUZIU5YX51q6w8iNoKysY.png"
            alt="BEFORE and AFTER Neurocycle account creation: long email form versus Apple, Google, and Facebook sign-in"
          />
        </div>

        <div className="mt-16">
          <h3 className="case-type text-pink">
            2. Improved free trial transparency to build user trust
          </h3>
          <CaseList
            items={[
              "Redesigned the free trial experience with clearer UX copy, transparent expectations, and more intuitive guidance.",
              "Added a reminder option to give users greater control and confidence before committing.",
              "Expected to reduce onboarding drop-off, increase trial sign-ups, and address confusion identified in user survey responses.",
            ]}
          />
          <CaseFigure
            src="/images/neurocycle/VtyqfEj7KG9DoHAudExntda4G0.png"
            alt="BEFORE and AFTER Neurocycle subscription screens, replacing a dense paywall with a reminder and calendar start"
          />
        </div>

        <div className="mt-16">
          <p className="text-meta text-cream-soft">
            Live in the app: Brain Prep exercises. The one shown here is a
            visualization exercise.
          </p>
          <h3 className="case-type mt-3 text-pink">
            3. Replaced lengthy introductions with an optional engaging exercise
          </h3>
          <CaseList
            items={[
              "Reimagined the legacy 20+ minute introduction video as a guided Brain Prep exercise based on Dr. Leaf's methodology.",
              "Allowed users to actively engage with the product from the start rather than passively consuming content.",
              "Expected to improve onboarding completion, increase early engagement, and help users better understand the program's value.",
            ]}
          />
          <CaseFigure
            src="/images/neurocycle/Mvx10k6KPDL1XrYucQs6PU39C4.png"
            alt="BEFORE video intro screens versus AFTER Brain Prep exercise screens with Brain-Ee"
          />
        </div>

        <CaseSection
          label="User Research"
          heading="User research: Overview"
        >
          <CaseCopy>
            <p>
              To better understand friction points in the legacy experience, the
              team analyzed 1,000+ user survey responses, usability findings,
              and behavioral patterns across the 63-day program. Survey data was
              first organized and categorized in Excel, then further analyzed in
              R Studio.
            </p>
            <p>Key demographic findings included:</p>
          </CaseCopy>
          <dl className="mx-auto mt-8 grid max-w-xl grid-cols-3 gap-6 text-center text-cream">
            <div>
              <dt className="text-section font-bold tracking-tight">86%</dt>
              <dd className="mt-1 text-meta text-cream-soft">female</dd>
            </div>
            <div>
              <dt className="text-section font-bold tracking-tight">12%</dt>
              <dd className="mt-1 text-meta text-cream-soft">male</dd>
            </div>
            <div>
              <dt className="text-section font-bold tracking-tight">2%</dt>
              <dd className="mt-1 text-meta text-cream-soft">nonbinary</dd>
            </div>
          </dl>
        </CaseSection>

        <CaseSection
          label="User Survey Key Finding"
          heading="Onboarding confusion and unclear expectations"
        >
          <CaseCopy>
            <p>
              Approximately 58% of users reported confusion around onboarding
              expectations, free trial messaging, and overall program structure.
            </p>
          </CaseCopy>
        </CaseSection>

        <CaseSection
          label="Competitive Analysis"
          heading="Band-aid solution"
        >
          <CaseCopy>
            <p>
              Although Dr. Leaf’s research-based methodology is differentiated
              from other mental wellness products, platforms like Headspace
              established a strong benchmark for emotionally supportive design,
              simplicity, and user retention—while primarily focusing on
              short-term symptom relief rather than long-term behavioral
              transformation.
            </p>
          </CaseCopy>
          <CaseFigure
            src="/images/neurocycle/6XqKjh7r7tonFXUL7hbH1HVk8I.jpg"
            alt="Headspace brand lockup used as a competitive reference"
          />
        </CaseSection>

        <CaseSection label="Branding" heading="Character Modernization">
          <CaseCopy>
            <p>
              Dr. Leaf previously introduced a character named Brain-Ee in her
              children’s book, Coloring with Brain-Ee and Friends. As part of
              the app redesign, I identified an opportunity to modernize the
              character to better align with the updated product experience,
              visual direction, and emotional tone of the new app.
            </p>
            <p>
              The redesign reinforced the connection between mind field
              (represented by the circle), thoughts (the clouds), and the body
              (the brain with a body), visually communicating how each element
              works together.
            </p>
          </CaseCopy>
          <CaseFigure
            src="/images/neurocycle/OVNEroy8bqoBS33bmqOwEPC5N0.png"
            alt="BEFORE Brain-Ee plush character and AFTER Neuro brain character labeled mind field, thoughts, and body"
          />
        </CaseSection>

        <section className="mt-16 md:mt-24">
          <p className="text-meta text-cream-soft">Color</p>
          <h2 className="case-type mt-3 text-pink">
            Primary Colors
          </h2>
          <CaseCopy>
            <p>
              The primary colors were taken using the character’s colors as well
              as the stakeholder’s request of lime green aligning with her
              existing brands.
            </p>
          </CaseCopy>
          <CaseFigure
            src="/images/neurocycle/wTLXfu6ldP4ZfsvO1DWWbOgNG7U.png"
            alt="Neurocycle color system: pinks, lime greens, black, and white with RGB values"
          />
        </section>

        <section className="mt-16 md:mt-24">
          <h2 className="text-section font-medium tracking-tight text-cream">
            Final Design
          </h2>
          <PhoneStrip images={finalPhones} />
        </section>

        <section className="mt-16 md:mt-24">
          <h2 className="text-section font-medium tracking-tight text-cream">
            Reflection
          </h2>
          <CaseCopy>
            <p>
              Redesigning the onboarding and testing it with our real users was
              an advantage I did not have on other projects. People already in
              the 63-day program, and the 1,000+ survey responses, showed me
              where trust broke before anyone reached the method. I could
              change the account form, the free trial, and the long intro from
              what they actually said.
            </p>
            <p>
              What I would change is how early I tested the new exercise. The
              survey told us the 20-minute video was too long. It could not
              tell us whether Brain Prep felt like a fair replacement until
              someone tried it. I would run that test with the same users
              before locking the rest of the flow.
            </p>
          </CaseCopy>
        </section>
      </div>

      <OtherProjects current="neurocycle" />
    </CasePage>
  );
}
