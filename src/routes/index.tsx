import { createFileRoute } from "@tanstack/react-router";
import heroSpace from "@/assets/hero-space.jpg";

export const Route = createFileRoute("/")({
  component: Index,
});

const navItems = ["Spaces", "Ambient Tech", "Invisible UI", "Studio", "Journal"];

const partners = ["MODERNA", "ARCH—STUDIO", "LUMINA", "NORDEN", "KAIROS", "OBRA"];

const services = [
  {
    n: "01",
    title: "Kinetic Surfaces",
    body: "Hidden touch-capacitive and gesture controls built entirely into marble, raw wood, and concrete walls.",
  },
  {
    n: "02",
    title: "Circadian Influx",
    body: "Bio-adaptive lighting systems that sync beautifully with natural sunlight angles throughout the day.",
  },
  {
    n: "03",
    title: "Acoustic Insulation",
    body: "Micro-perforated architectural materials that route audio invisibly through structural walls without speakers.",
  },
];

function Index() {
  return (
    <div className="min-h-screen bg-stone text-moss">
      {/* HEADER */}
      <header className="relative">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-stretch">
          {/* Left + center on stone */}
          <div className="flex items-center justify-between gap-8 px-6 py-5 sm:px-10 lg:px-14">
            <a href="/" className="font-display text-2xl tracking-tight text-moss">
              Aethera<span className="text-copper">.</span>
            </a>
            <nav className="hidden items-center gap-8 text-sm text-moss/70 lg:flex">
              {navItems.map((item) => (
                <a
                  key={item}
                  href="#"
                  className="transition-colors hover:text-moss"
                >
                  {item}
                </a>
              ))}
            </nav>
          </div>
          {/* Right: moss column */}
          <div className="flex items-center gap-4 bg-moss px-6 py-5 text-stone sm:gap-6 sm:px-8 lg:px-10">
            <a
              href="#"
              className="hidden text-sm text-stone/70 transition-colors hover:text-stone sm:inline"
            >
              Client Portal
            </a>
            <a
              href="#"
              className="rounded-full bg-stone px-4 py-2 text-xs font-medium tracking-wide text-moss transition-transform hover:-translate-y-0.5 sm:px-5 sm:text-sm"
            >
              Reserve Consultation
            </a>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="relative">
        <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_1fr]">
          {/* Left column */}
          <div className="flex flex-col justify-between gap-16 px-6 py-14 sm:px-10 lg:px-14 lg:py-24">
            <div className="max-w-2xl">
              <div className="mb-8 flex items-center gap-3 text-xs uppercase tracking-[0.28em] text-moss/60">
                <span className="h-px w-8 bg-copper" />
                Aethera Studio — Est. 2019
              </div>
              <h1 className="font-display text-5xl leading-[0.98] text-moss sm:text-6xl lg:text-7xl xl:text-[5.25rem]">
                Immersive Spaces.
                <br />
                <span className="italic text-copper">Invisible</span> Technology.
              </h1>
              <p className="mt-8 max-w-xl text-base leading-relaxed text-moss/70 sm:text-lg">
                We design high-end architectural environments where technology blends
                entirely into the surfaces. No visible screens, no cluttered switches—just
                responsive, ambient living.
              </p>

              <div className="mt-10 flex flex-wrap items-center gap-5">
                <a
                  href="#services"
                  className="group inline-flex items-center gap-3 rounded-full bg-copper px-7 py-4 text-sm font-medium text-stone shadow-[0_20px_40px_-20px_var(--copper)] transition-transform hover:-translate-y-0.5"
                >
                  Explore Studios
                  <span className="transition-transform group-hover:translate-x-1">→</span>
                </a>
                <a
                  href="#"
                  className="inline-flex items-center gap-2 text-sm font-medium text-moss underline-offset-8 hover:underline"
                >
                  View Living Concepts
                </a>
              </div>
            </div>

            {/* Partner row */}
            <div>
              <p className="mb-6 text-[11px] uppercase tracking-[0.3em] text-moss/50">
                In residency with
              </p>
              <div className="flex flex-wrap items-center gap-x-10 gap-y-4">
                {partners.map((p) => (
                  <span
                    key={p}
                    className="font-display text-sm tracking-[0.2em] text-moss/60"
                  >
                    {p}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right column — image with moss flank */}
          <div className="relative">
            {/* Vertical moss panel */}
            <div className="absolute inset-y-0 right-0 hidden w-1/2 bg-moss lg:block" />
            <div className="relative px-6 pb-14 sm:px-10 lg:px-10 lg:py-14">
              <div
                className="relative overflow-hidden rounded-[2rem] bg-moss"
                style={{ boxShadow: "var(--shadow-frame)" }}
              >
                <img
                  src={heroSpace}
                  alt="Minimalist luxury living space with hidden ambient lighting"
                  width={1280}
                  height={1600}
                  className="h-[520px] w-full object-cover sm:h-[640px] lg:h-[720px]"
                />

                {/* Glass badge */}
                <div className="absolute left-6 top-6 flex items-center gap-3 rounded-full border border-white/15 bg-black/35 px-3 py-2 text-xs text-white backdrop-blur-md sm:left-8 sm:top-8">
                  <div className="flex -space-x-2">
                    {["#D46A43", "#EBD7C4", "#0B3C35", "#8FA894"].map((c, i) => (
                      <span
                        key={i}
                        className="h-6 w-6 rounded-full border border-white/40"
                        style={{ backgroundColor: c }}
                      />
                    ))}
                  </div>
                  <span className="pr-2 font-medium tracking-wide">
                    Active in 450+ Luxury Homes
                  </span>
                </div>

                {/* Bottom caption card */}
                <div className="absolute bottom-6 right-6 max-w-[16rem] rounded-2xl bg-stone/95 p-5 backdrop-blur-sm sm:bottom-8 sm:right-8">
                  <div className="mb-2 text-[10px] uppercase tracking-[0.3em] text-copper">
                    Project N°047
                  </div>
                  <div className="font-display text-lg leading-tight text-moss">
                    Residenza Colle, Umbria
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="px-6 py-24 sm:px-10 lg:px-14 lg:py-32">
        <div className="mb-16 grid gap-8 lg:grid-cols-[auto_1fr] lg:items-end lg:gap-24">
          <div>
            <div className="mb-5 flex items-center gap-3 text-xs uppercase tracking-[0.28em] text-moss/60">
              <span className="h-px w-8 bg-copper" />
              The Sixth Sense
            </div>
            <h2 className="font-display text-4xl leading-[1.02] text-moss sm:text-5xl lg:text-6xl">
              Ambient services,
              <br />
              woven into <span className="italic text-copper">architecture</span>.
            </h2>
          </div>
          <p className="max-w-md text-base leading-relaxed text-moss/70 lg:justify-self-end lg:text-right">
            Every system we install is engineered to disappear — leaving only the
            atmosphere it produces. This is technology as material, not object.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {services.map((s, i) => (
            <article
              key={s.n}
              className={`group flex flex-col justify-between rounded-3xl p-8 transition-transform hover:-translate-y-1 sm:p-10 ${
                i === 1
                  ? "bg-moss text-stone"
                  : "bg-white/60 text-moss ring-1 ring-moss/10"
              }`}
            >
              <div className="flex items-start justify-between">
                <span
                  className={`text-xs tracking-[0.3em] ${
                    i === 1 ? "text-copper" : "text-copper"
                  }`}
                >
                  {s.n}
                </span>
                <span
                  className={`h-10 w-10 rounded-full ${
                    i === 1
                      ? "bg-stone/10 ring-1 ring-stone/30"
                      : "bg-moss/5 ring-1 ring-moss/15"
                  }`}
                />
              </div>
              <div className="mt-24">
                <h3
                  className={`font-display text-2xl leading-tight sm:text-3xl ${
                    i === 1 ? "text-stone" : "text-moss"
                  }`}
                >
                  {s.title}
                </h3>
                <p
                  className={`mt-4 text-sm leading-relaxed ${
                    i === 1 ? "text-stone/75" : "text-moss/70"
                  }`}
                >
                  {s.body}
                </p>
                <a
                  href="#"
                  className={`mt-8 inline-flex items-center gap-2 text-xs uppercase tracking-[0.28em] ${
                    i === 1 ? "text-stone" : "text-moss"
                  }`}
                >
                  Study specification
                  <span className="transition-transform group-hover:translate-x-1">→</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="mx-6 mb-6 rounded-[2rem] bg-moss px-8 py-14 text-stone sm:mx-10 sm:px-12 lg:mx-14 lg:px-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <div className="font-display text-3xl tracking-tight">
              Aethera<span className="text-copper">.</span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-stone/65">
              A studio dedicated to invisible systems and considered atmospheres.
              Milan · Los Angeles · Kyoto.
            </p>

            <form
              onSubmit={(e) => e.preventDefault()}
              className="mt-8 flex items-center gap-2 rounded-full border border-stone/20 bg-stone/5 p-1.5 pl-5"
            >
              <input
                type="email"
                placeholder="Studio newsletter"
                className="w-full bg-transparent text-sm text-stone placeholder:text-stone/50 focus:outline-none"
              />
              <button
                type="submit"
                className="shrink-0 rounded-full bg-copper px-4 py-2 text-xs font-medium tracking-wide text-stone transition-transform hover:-translate-y-0.5"
              >
                Subscribe
              </button>
            </form>
          </div>

          <FooterCol
            title="Studio"
            items={["About", "Journal", "Press", "Careers"]}
          />
          <FooterCol
            title="Practice"
            items={["Spaces", "Ambient Tech", "Invisible UI", "Acoustics"]}
          />
          <FooterCol
            title="Contact"
            items={["hello@aethera.co", "Instagram", "Are.na", "LinkedIn"]}
          />
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-stone/15 pt-8 text-xs text-stone/55 sm:flex-row sm:items-center">
          <p>© 2026 Aethera Studio. Systems Crafted Invisibly.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-stone">Privacy</a>
            <a href="#" className="hover:text-stone">Terms</a>
            <a href="#" className="hover:text-stone">Colophon</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FooterCol({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <div className="mb-5 text-[11px] uppercase tracking-[0.3em] text-stone/50">
        {title}
      </div>
      <ul className="space-y-3 text-sm text-stone/85">
        {items.map((i) => (
          <li key={i}>
            <a href="#" className="transition-colors hover:text-copper">
              {i}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
