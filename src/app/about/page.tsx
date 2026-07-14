import type { Metadata } from "next";
import Image from "next/image";
import { Boxes, ShieldCheck, Store, MapPin } from "lucide-react";
import PageHero from "@/components/PageHero";
import CTA from "@/components/CTA";
import Reveal from "@/components/Reveal";
import { site, reasons } from "@/lib/site";

export const metadata: Metadata = {
  title: site.pageMeta.about.title,
  description: site.pageMeta.about.description,
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        kicker="About us"
        title="Roof repair, replacement & storm damage — one crew."
        desc="Rivas Roofing is where Big Spring homeowners call when they want it done right the first time — an honest quote, quality materials, and a clean job site."
      />

      <section className="container-x py-16 md:py-20">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <span className="kicker">Who we are</span>
            <h2 className="mt-3 text-3xl font-bold md:text-4xl">
              Christian Rivas and his crew.
            </h2>
            <p className="mt-5 leading-relaxed text-bark">
              Big companies will send someone you'll never see again. We do it differently.
              Christian walks every roof himself, gives you a free honest quote, and stands
              behind the work his crew does.
            </p>
            <p className="mt-4 leading-relaxed text-bark">
              Need a repair? We'll fix it right. Need a full reroof? We'll tear off, felt and
              shingle it to spec. Storm damage? We'll document it clearly so you know exactly
              what you're dealing with. Residential and commercial — one crew that stands behind
              what it does.
            </p>
            <ul className="mt-7 space-y-3.5">
              {[
                { icon: ShieldCheck, text: "Roof repair & replacement, done right" },
                { icon: Store, text: "Free, upfront quotes — no pressure" },
                { icon: Boxes, text: "Storm damage assessed & documented" },
                { icon: MapPin, text: site.address },
              ].map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-center gap-3 font-semibold text-char">
                  <span className="bg-grad grid h-9 w-9 shrink-0 place-items-center rounded-lg text-white">
                    <Icon size={16} />
                  </span>
                  {text}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={120}>
            <div className="grid gap-5">
              <div className="relative h-64 overflow-hidden rounded-lg">
                <Image
                  src="/images/roof-crew-aerial.jpg"
                  alt="Rivas Roofing crew re-roofing a home"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="grid grid-cols-2 gap-5">
                <div className="relative h-44 overflow-hidden rounded-lg">
                  <Image
                    src="/images/roof-detail.jpg"
                    alt="Clean shingle line on a finished roof"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="relative h-44 overflow-hidden rounded-lg">
                  <Image
                    src="/images/roof-framing-crew.jpg"
                    alt="Rivas Roofing crew at work"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-cream py-16 md:py-20">
        <div className="container-x">
          <Reveal>
            <span className="kicker">Our promise</span>
            <h2 className="mt-3 max-w-2xl text-3xl font-bold md:text-4xl">
              What every customer can count on.
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {reasons.map((r, i) => (
              <Reveal key={r.title} delay={i * 90}>
                <div className="h-full rounded-lg border border-sand bg-linen p-6">
                  <h3 className="text-lg font-bold">{r.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-bark">{r.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
