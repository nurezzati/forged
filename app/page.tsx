import Image from "next/image";

const programs = [
  {
    title: "STRENGTH & POWER",
    description:
      "Deadlifts. Squats. Presses. Build a foundation that doesn't crack under pressure.",
    image: "1581009146145-b5ef050c2e1e",
    tag: "FOUNDATION",
    number: "01",
  },
  {
    title: "METCON FURY",
    description:
      "High-intensity metabolic conditioning. Where comfort goes to die and legends are made.",
    image: "1549476464-37392f717541",
    tag: "CONDITIONING",
    number: "02",
  },
  {
    title: "OLYMPIC LIFTING",
    description:
      "Snatch. Clean & Jerk. Precision forged from relentless repetition and iron will.",
    image: "1583454110551-21f2fa2afe61",
    tag: "TECHNIQUE",
    number: "03",
  },
];

const stats = [
  { number: "500+", label: "ATHLETES FORGED" },
  { number: "12", label: "YEARS IN IRON" },
  { number: "24/7", label: "COMMITMENT" },
  { number: "0", label: "EXCUSES ALLOWED" },
];

const tickerWords = [
  "STRENGTH", "·", "POWER", "·", "ENDURANCE", "·",
  "DISCIPLINE", "·", "GRIT", "·", "RELENTLESS", "·",
  "SWEAT", "·", "IRON", "·", "FORGE", "·",
];

const ticker = [...tickerWords, ...tickerWords];

const testimonials = [
  {
    quote:
      "I lost 30lbs in 6 months. More importantly, I found a community that pushed me every time I wanted to quit.",
    name: "SARAH K.",
    detail: "2-YEAR MEMBER",
    avatar: "1534528741775-53994a69daeb",
    featured: true,
  },
  {
    quote:
      "Walked in barely able to do 5 pull-ups. Now I'm competing at regional events. These coaches don't let you settle.",
    name: "MARCUS T.",
    detail: "18-MONTH MEMBER",
    avatar: "1507003211169-0a1dd7228f2d",
    featured: false,
  },
  {
    quote:
      "Brutal in the best way. Every class breaks you down and builds you back stronger. This gym changes you.",
    name: "JEN L.",
    detail: "3-YEAR MEMBER",
    avatar: "1438761681033-6461ffad8d80",
    featured: false,
  },
  {
    quote:
      "I was 48 and thought my best years were behind me. Forged proved me dead wrong. Best shape of my life.",
    name: "DAVID R.",
    detail: "1-YEAR MEMBER",
    avatar: "1500648767791-00dcc994a43e",
    featured: false,
  },
];

const statBorderClass = (i: number) => {
  const classes: string[] = [];
  // Right border: all but last
  if (i < 3) classes.push("border-r-4 border-r-white");
  // Bottom border on mobile (2-col grid): first row (0,1)
  if (i < 2) classes.push("border-b-4 border-b-white md:border-b-0");
  return classes.join(" ");
};

export default function Home() {
  return (
    <main className="bg-black text-white min-h-screen overflow-x-hidden">
      {/* ── NAVBAR ── */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b-4 border-white bg-black">
        <div className="flex items-center justify-between px-6 md:px-12 py-4">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <span className="font-anton text-2xl tracking-[0.25em]">
              FORGED
            </span>
            <div className="w-2 h-2 bg-red-600 flex-shrink-0" />
          </div>

          {/* Nav links */}
          <div className="hidden md:flex items-center gap-10 text-[11px] tracking-[0.25em] font-bold">
            <a
              href="#programs"
              className="hover:text-red-500 transition-colors"
            >
              PROGRAMS
            </a>
            <a href="#about" className="hover:text-red-500 transition-colors">
              ABOUT
            </a>
            <a
              href="#schedule"
              className="hover:text-red-500 transition-colors"
            >
              SCHEDULE
            </a>
            <a
              href="#join"
              className="bg-white text-black px-7 py-2.5 text-[11px] tracking-[0.2em] font-bold hover:bg-red-600 hover:text-white transition-colors"
            >
              JOIN NOW
            </a>
          </div>

          {/* Mobile CTA */}
          <a
            href="#join"
            className="md:hidden border-2 border-white text-white px-4 py-2 text-[10px] tracking-[0.2em] font-bold"
          >
            JOIN
          </a>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section className="relative h-screen flex items-end pt-[72px]">
        {/* Background image */}
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1920&q=80"
            alt="Forged CrossFit gym"
            fill
            className="object-cover"
            priority
          />
          {/* Heavy dark overlay — bottom-heavy for text legibility */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-black/30" />
          {/* Side vignette */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-transparent" />
        </div>

        {/* Main content */}
        <div className="relative z-10 px-8 md:px-16 pb-14 w-full text-center">
          {/* Eyebrow label */}
          <div className="mb-6">
            <span className="text-[10px] tracking-[0.5em] text-black-500 font-bold border border-white-600 px-3 py-1.5">
              FORGED // EST. 2012
            </span>
          </div>

          {/* Giant headline */}
          <h1 className="font-anton leading-[1.2] uppercase">
            <span className="font-anton text-[clamp(3.5rem,8vw,10rem)] leading-none mb-6">
              FORGE YOUR
            </span>
            <span className="block text-[clamp(3.5rem,8vw,9.5rem)] text-red-600">
              LIMITS.
            </span>
          </h1>

          {/* Description */}
          <p className="mt-8 text-[12px] md:text-[13px] leading-7 text-white/50 max-w-md mx-auto">
            CrossFit coaching for all levels covering
            strength, conditioning &amp; Olympic lifting.
            Build body and mindset that refuse to break.
          </p>

          {/* Sub-text + CTAs */}
          <div className="mt-8 flex flex-col sm:flex-row justify-center items-center gap-6 text-center">
            <a
              href="#join"
              className="bg-white text-black text-[11px] font-bold tracking-[0.35em] px-12 py-4 hover:bg-red-600 hover:text-white transition-colors"
            >
              START NOW
            </a>
            <a
              href="#programs"
              className="text-[11px] font-bold tracking-[0.25em] border-b-2 border-white hover:border-red-500 hover:text-red-500 transition-colors pb-1"
            >
              VIEW PROGRAMS →
            </a>
          </div>
        </div>

        {/* Vertical rotated label */}
        <div className="absolute right-1 bottom-1/3 -rotate-90 origin-right text-[10px] tracking-[0.5em] text-white/25 font-bold whitespace-nowrap">
          SCROLL TO DISCOVER
        </div>

        {/* Bottom diagonal cut */}
        <div
          className="absolute bottom-0 left-0 right-0 h-24 bg-black"
          style={{ clipPath: "polygon(0 100%, 100% 40%, 100% 100%)" }}
        />
      </section>

      {/* ── TICKER MARQUEE ── */}
      <div className="border-y-4 border-white bg-red-600 py-2 overflow-hidden">
        <div className="marquee-track flex gap-10 whitespace-nowrap">
          {ticker.map((word, i) => (
            <span
              key={i}
              className="text-black text-sm font-bold tracking-[0.3em] flex-shrink-0"
            >
              {word}
            </span>
          ))}
        </div>
      </div>

      {/* ── STATS ── */}
      <section className="border-b-4 border-white">
        <div className="grid grid-cols-2 md:grid-cols-4">
          {stats.map((stat, i) => (
            <div
              key={i}
              className={`p-10 md:p-14 ${statBorderClass(i)}`}
            >
              <div className="font-anton text-[clamp(3rem,7vw,5.5rem)] leading-none text-white">
                {stat.number}
              </div>
              <div className="mt-3 text-[10px] tracking-[0.35em] text-white/40 font-bold">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── PROGRAMS ── */}
      <section id="programs" className="border-b-4 border-white">
        {/* Section header */}
        <div className="px-8 md:px-16 py-14 border-b-4 border-white flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <div className="text-[10px] tracking-[0.5em] text-red-500 font-bold mb-3">
              // PROGRAMS
            </div>
            <h2 className="font-anton text-[clamp(2.5rem,6vw,5rem)] leading-none">
              CHOOSE YOUR
              <br />
              WEAPON.
            </h2>
          </div>
          <p className="hidden md:block text-[11px] tracking-[0.15em] text-white/40 max-w-xs leading-relaxed md:text-right">
            Three disciplines. One goal.
            <br />
            Total domination of your limits.
          </p>
        </div>

        {/* Program cards */}
        <div className="grid md:grid-cols-3">
          {programs.map((prog, i) => (
            <div
              key={i}
              className={`group relative overflow-hidden ${i < programs.length - 1 ? "border-b-4 md:border-b-0 md:border-r-4 border-white" : ""}`}
            >
              <div className="relative h-[520px]">
                <Image
                  src={`https://images.unsplash.com/photo-${prog.image}?auto=format&fit=crop&w=800&q=80`}
                  alt={prog.title}
                  fill
                  className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-black/65 group-hover:bg-black/45 transition-all duration-700" />

                {/* Card content */}
                <div className="absolute inset-0 p-8 flex flex-col justify-between">
                  <div className="flex items-start justify-between">
                    <span className="text-[9px] tracking-[0.35em] border border-white/40 px-2 py-1 text-white/60">
                      {prog.tag}
                    </span>
                    <span className="font-anton text-7xl text-white/8 leading-none">
                      {prog.number}
                    </span>
                  </div>

                  <div>
                    {/* Animated red line */}
                    <div className="w-0 group-hover:w-12 h-[3px] bg-red-600 mb-5 transition-all duration-500" />
                    <h3 className="font-anton text-2xl leading-tight mb-3">
                      {prog.title}
                    </h3>
                    <p className="text-[12px] text-white/55 leading-relaxed">
                      {prog.description}
                    </p>
                    <div className="mt-6 text-[10px] tracking-[0.35em] text-red-500 font-bold group-hover:tracking-[0.5em] transition-all duration-300">
                      LEARN MORE →
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── MANIFESTO ── */}
      <section id="about" className="relative py-28 md:py-40 px-8 md:px-16 border-b-4 border-white overflow-hidden">
        {/* Faint background image */}
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?auto=format&fit=crop&w=1920&q=80"
            alt="Athlete in training"
            fill
            className="object-cover grayscale opacity-[0.07]"
          />
        </div>

        {/* Oversized ghost text */}
        <div
          className="absolute right-[-2vw] top-1/2 -translate-y-1/2 font-anton text-[18vw] text-white/[0.025] pointer-events-none select-none leading-none"
          aria-hidden
        >
          RAW
        </div>

        {/* Left red border accent */}
        <div className="absolute left-0 top-0 bottom-0 w-1 bg-red-600" />

        <div className="relative z-10 max-w-4xl">
          <div className="text-[10px] tracking-[0.5em] text-red-500 font-bold mb-8">
            // THE FORGED WAY
          </div>

          <blockquote className="font-anton text-[clamp(2rem,5vw,4rem)] leading-[1.05]">
            &ldquo;WE DON&rsquo;T TRAIN
            <br />
            TO LOOK GOOD.
            <br />
            WE TRAIN TO BE{" "}
            <span className="text-red-600">UNBREAKABLE.&rdquo;</span>
          </blockquote>

          <div className="mt-14 grid md:grid-cols-2 gap-8 text-[12px] text-white/50 leading-7 tracking-wide">
            <p>
              CrossFit isn&rsquo;t a workout. It&rsquo;s a declaration of war
              against mediocrity. Every rep, every breath, every drop of sweat
              is proof that you refuse to be average.
            </p>
            <p>
              At Forged, we don&rsquo;t sell memberships — we offer
              transformation. Join a community of athletes who show up every
              single day and do the work. No excuses. No shortcuts. Just iron.
            </p>
          </div>

          {/* Values row */}
          <div className="mt-14 flex flex-wrap gap-0 border-t-4 border-white pt-10">
            {["COMMUNITY", "INTENSITY", "ACCOUNTABILITY", "RESULTS"].map(
              (val, i) => (
                <div
                  key={i}
                  className="pr-10 mr-10 border-r border-white/20 last:border-0 last:mr-0"
                >
                  <div className="text-[9px] tracking-[0.4em] text-white/30 mb-1">
                    0{i + 1}
                  </div>
                  <div className="text-[11px] tracking-[0.25em] font-bold">
                    {val}
                  </div>
                </div>
              )
            )}
          </div>
        </div>
      </section>

      {/* ── SCHEDULE STRIP ── */}
      <section id="schedule" className="border-b-4 border-white">
        <div className="grid grid-cols-1 md:grid-cols-5">
          <div className="md:col-span-1 border-b-4 md:border-b-0 md:border-r-4 border-white p-10 flex flex-col justify-between">
            <div className="text-[10px] tracking-[0.4em] text-red-500 font-bold mb-4">
              // DAILY WOD
            </div>
            <div>
              <div className="font-anton text-4xl leading-none mb-2">
                TODAY&rsquo;S
                <br />
                WORKOUT
              </div>
              <div className="text-[10px] tracking-[0.3em] text-white/40 mt-4">
                MARCH 12, 2026
              </div>
            </div>
          </div>

          <div className="md:col-span-4 p-10">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-0 border border-white/10">
              {[
                {
                  label: "STRENGTH",
                  exercise: "5x5 Back Squat",
                  detail: "@ 80% 1RM",
                },
                {
                  label: "WOD",
                  exercise: "21-15-9",
                  detail: "Thrusters · Pull-ups",
                },
                {
                  label: "SCALE",
                  exercise: "Rx / Scaled / Beginner",
                  detail: "Coach modified",
                },
              ].map((block, i) => (
                <div
                  key={i}
                  className={`p-8 ${i < 2 ? "border-b sm:border-b-0 sm:border-r border-white/10" : ""}`}
                >
                  <div className="text-[9px] tracking-[0.4em] text-red-500 font-bold mb-4">
                    {block.label}
                  </div>
                  <div className="font-bold text-lg leading-snug mb-2">
                    {block.exercise}
                  </div>
                  <div className="text-[11px] text-white/40 tracking-wide">
                    {block.detail}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 text-[10px] tracking-[0.35em] text-white/30 font-bold">
              CLASSES: 5:30AM · 7AM · 9AM · 12PM · 5PM · 6:30PM · 8PM
            </div>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section id="community" className="border-b-4 border-white">
        {/* Section header */}
        <div className="px-8 md:px-16 py-14 border-b-4 border-white flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <div className="text-[10px] tracking-[0.5em] text-red-500 font-bold mb-3">
              // COMMUNITY SPEAKS
            </div>
            <h2 className="font-anton text-[clamp(2.5rem,6vw,5rem)] leading-none">
              REAL PEOPLE.
              <br />
              REAL RESULTS.
            </h2>
          </div>
          <div className="hidden md:flex items-center gap-3 text-[11px] tracking-[0.2em] text-white/30 font-bold">
            <span className="text-4xl font-black text-white">4.9</span>
            <div>
              <div className="text-red-500 tracking-widest text-base">★★★★★</div>
              <div className="text-[10px] mt-1">500+ REVIEWS</div>
            </div>
          </div>
        </div>

        {/* Featured testimonial */}
        {testimonials.filter((t) => t.featured).map((t) => (
          <div
            key={t.name}
            className="border-b-4 border-white grid md:grid-cols-[auto_1fr] gap-0"
          >
            {/* Big quote mark */}
            <div className="hidden md:flex items-start justify-center px-12 pt-14 border-r-4 border-white">
              <span className="font-anton text-[8rem] leading-none text-red-600 select-none">
                &ldquo;
              </span>
            </div>

            <div className="p-10 md:p-16">
              <p className="font-anton text-[clamp(1.5rem,3.5vw,2.8rem)] leading-[1.15] text-white">
                {t.quote}
              </p>

              <div className="mt-10 flex items-center gap-5 border-t-4 border-white pt-8">
                <div className="relative w-14 h-14 flex-shrink-0 overflow-hidden border-2 border-white">
                  <Image
                    src={`https://images.unsplash.com/photo-${t.avatar}?auto=format&fit=crop&w=120&q=80`}
                    alt={t.name}
                    fill
                    className="object-cover grayscale"
                  />
                </div>
                <div>
                  <div className="font-bold text-[12px] tracking-[0.35em]">
                    {t.name}
                  </div>
                  <div className="text-[10px] tracking-[0.25em] text-red-500 mt-1">
                    {t.detail}
                  </div>
                </div>
                <div className="ml-auto text-red-500 tracking-widest text-lg hidden sm:block">
                  ★★★★★
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Testimonial grid */}
        <div className="grid md:grid-cols-3">
          {testimonials.filter((t) => !t.featured).map((t, i) => (
            <div
              key={t.name}
              className={`group p-10 md:p-12 flex flex-col justify-between border-b-4 md:border-b-0 border-white hover:bg-white/[0.03] transition-colors duration-300 ${
                i < 2 ? "md:border-r-4 md:border-white" : ""
              }`}
            >
              {/* Number tag */}
              <div className="flex items-start justify-between mb-8">
                <span className="text-[9px] tracking-[0.4em] border border-white/20 px-2 py-1 text-white/30">
                  0{i + 1}
                </span>
                <span className="text-red-600 text-sm tracking-widest opacity-60 group-hover:opacity-100 transition-opacity">
                  ★★★★★
                </span>
              </div>

              {/* Quote */}
              <p className="text-[13px] leading-7 text-white/70 tracking-wide flex-1 mb-8">
                &ldquo;{t.quote}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-4 pt-6 border-t border-white/10">
                <div className="relative w-10 h-10 flex-shrink-0 overflow-hidden border border-white/30">
                  <Image
                    src={`https://images.unsplash.com/photo-${t.avatar}?auto=format&fit=crop&w=80&q=80`}
                    alt={t.name}
                    fill
                    className="object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                  />
                </div>
                <div>
                  <div className="text-[11px] tracking-[0.3em] font-bold">
                    {t.name}
                  </div>
                  <div className="text-[9px] tracking-[0.25em] text-red-500 mt-0.5">
                    {t.detail}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── JOIN CTA ── */}
      <section id="join" className="relative overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1920&q=80"
            alt="CrossFit athlete pushing limits"
            fill
            className="object-cover grayscale"
          />
          <div className="absolute inset-0 bg-black/85" />
          {/* Diagonal accent */}
          <div
            className="absolute inset-0 bg-red-600/10"
            style={{
              clipPath: "polygon(0 60%, 100% 30%, 100% 40%, 0 70%)",
            }}
          />
        </div>

        <div className="relative z-10 px-8 md:px-16 py-36 text-center">
          <div className="text-[10px] tracking-[0.5em] text-red-500 font-bold mb-6">
            // JOIN THE BOX
          </div>

          <h2 className="font-anton text-[clamp(3.5rem,12vw,10rem)] leading-none mb-6">
            ARE YOU
            <br />
            <span className="text-red-600">READY?</span>
          </h2>

          <p className="text-white/40 text-[11px] tracking-[0.25em] mb-14 max-w-sm mx-auto leading-relaxed">
            First class is free.
            <br />
            Excuses are not accepted here.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#"
              className="border-4 border-white text-white text-[11px] font-bold tracking-[0.35em] px-12 py-5 hover:bg-white hover:text-black transition-colors"
            >
              CLAIM FREE CLASS
            </a>
            <a
              href="#"
              className="border-4 border-white text-white text-[11px] font-bold tracking-[0.35em] px-12 py-5 hover:bg-white hover:text-black transition-colors"
            >
              VIEW SCHEDULE
            </a>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="border-t-4 border-white bg-black">
        <div className="px-8 md:px-16 py-14 grid md:grid-cols-4 gap-12 border-b-4 border-white">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-5">
              <span className="font-anton text-xl tracking-[0.3em]">
                FORGED
              </span>
              <div className="w-2 h-2 bg-red-600 flex-shrink-0" />

            </div>
            <p className="text-white/30 text-[11px] leading-relaxed max-w-xs tracking-wide">
              Raw brutalism. Pure strength. No compromises.
              <br />
              This is where iron meets will.
            </p>
            <div className="mt-8 text-[10px] tracking-[0.3em] text-white/20">
              123 Industrial Ave, The Box, NY 10001
            </div>
          </div>

          {/* Navigate */}
          <div>
            <h4 className="text-[9px] tracking-[0.4em] font-bold mb-5 text-white/30">
              NAVIGATE
            </h4>
            <div className="flex flex-col gap-3 text-[11px] tracking-[0.2em]">
              {["Programs", "Schedule", "Coaches", "About", "Blog"].map(
                (item) => (
                  <a
                    key={item}
                    href="#"
                    className="text-white/50 hover:text-red-500 transition-colors"
                  >
                    {item.toUpperCase()}
                  </a>
                )
              )}
            </div>
          </div>

          {/* Connect */}
          <div>
            <h4 className="text-[9px] tracking-[0.4em] font-bold mb-5 text-white/30">
              CONNECT
            </h4>
            <div className="flex flex-col gap-3 text-[11px] tracking-[0.2em]">
              {["Instagram", "Facebook", "YouTube", "TikTok"].map((item) => (
                <a
                  key={item}
                  href="#"
                  className="text-white/50 hover:text-red-500 transition-colors"
                >
                  {item.toUpperCase()}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="px-8 md:px-16 py-5 flex flex-col md:flex-row items-center justify-between gap-3">
          <div className="text-white/15 text-[10px] tracking-[0.2em]">
            © 2026 FORGED CROSSFIT. ALL RIGHTS RESERVED.
          </div>
          <div className="text-white/15 text-[10px] tracking-[0.2em]">
            NO PAIN · NO GAIN · NO EXCUSES
          </div>
        </div>
      </footer>
    </main>
  );
}
