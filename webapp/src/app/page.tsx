import Link from "next/link";
import { StringGenerator } from "@/components/string-generator";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-slate-950 text-white">
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(12,163,232,0.25),_transparent_55%),radial-gradient(circle_at_bottom,_rgba(180,16,240,0.2),_transparent_60%)]" />
        <div className="pointer-events-none absolute inset-0 opacity-20 [mask-image:radial-gradient(circle_at_center,_black,_transparent_70%)]">
          <BackgroundTexture />
        </div>
      </div>

      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-10 sm:px-10">
        <Link
          href="#hero"
          className="flex items-center gap-3 text-lg font-semibold uppercase tracking-[0.35em]"
        >
          <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-cyan-300 via-slate-900 to-fuchsia-500 font-mono text-base text-slate-950 shadow-lg">
            sd
          </span>
          sdsdsd studio
        </Link>
        <nav className="hidden items-center gap-8 text-sm font-medium uppercase tracking-[0.28em] text-white/70 md:flex">
          <a className="transition hover:text-white" href="#features">
            Features
          </a>
          <a className="transition hover:text-white" href="#generator">
            Generator
          </a>
          <a className="transition hover:text-white" href="#sessions">
            Live Sessions
          </a>
        </nav>
        <Link
          href="#cta"
          className="rounded-full bg-white/10 px-5 py-2 text-xs font-semibold uppercase tracking-[0.4em] backdrop-blur transition hover:bg-white/20"
        >
          Join beta
        </Link>
      </header>

      <main className="mx-auto flex w-full max-w-6xl flex-col gap-24 px-6 pb-20 sm:px-10 md:gap-28 md:pb-32">
        <section
          id="hero"
          className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-8 shadow-2xl md:p-12"
        >
          <div className="absolute -top-24 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-gradient-to-br from-cyan-400/40 via-rose-500/40 to-blue-500/40 blur-3xl" />
          <div className="flex flex-col gap-10 lg:flex-row lg:items-center">
            <div className="relative z-10 max-w-xl space-y-6">
              <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.4em] text-white/80">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-300" />
                Glitch-friendly sound design suite
              </p>
              <h1 className="text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
                Bend the{" "}
                <span className="bg-gradient-to-r from-cyan-300 via-fuchsia-400 to-rose-300 bg-clip-text text-transparent">
                  sdsdsdsssssd
                </span>{" "}
                motif into any groove.
              </h1>
              <p className="text-lg text-white/70">
                Sculpt hypnotic noise phrases, share patches with your crew, and
                export stems primed for DAWs. Sdsdsd Sound Studio keeps your
                glitch beats playful, punchy, and endlessly remixable.
              </p>
              <div className="flex flex-col gap-4 sm:flex-row">
                <Link
                  href="#generator"
                  className="flex items-center justify-center rounded-full bg-cyan-300 px-6 py-3 text-sm font-semibold uppercase tracking-[0.4em] text-slate-900 transition hover:bg-cyan-200"
                >
                  Launch sequencer
                </Link>
                <Link
                  href="#sessions"
                  className="flex items-center justify-center rounded-full border border-white/20 px-6 py-3 text-sm font-semibold uppercase tracking-[0.4em] text-white transition hover:bg-white/10"
                >
                  Watch a live set
                </Link>
              </div>
            </div>
            <div className="relative z-10 flex flex-1 justify-end">
              <div className="w-full max-w-sm overflow-hidden rounded-3xl border border-white/10 bg-black/60 p-6 shadow-xl backdrop-blur">
                <div className="flex items-center justify-between text-xs uppercase tracking-[0.5em] text-white/40">
                  <span>Live waveform</span>
                  <span>01:26</span>
                </div>
                <Waveform />
                <div className="mt-6 grid grid-cols-2 gap-3 text-xs font-semibold uppercase tracking-[0.4em] text-white/60">
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <p className="text-[0.65rem] text-white/40">Patch</p>
                    <p className="mt-1 text-base text-white">sds-phase-11</p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <p className="text-[0.65rem] text-white/40">BPM</p>
                    <p className="mt-1 text-base text-white">134</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="relative z-10 mt-12 grid gap-6 rounded-3xl border border-white/10 bg-black/40 p-6 sm:grid-cols-3 sm:p-8">
            {[
              {
                title: "Patch-to-stem",
                description:
                  "Bounce multi-track stems directly from the browser-based sequencer.",
              },
              {
                title: "Collab rooms",
                description:
                  "Jam in sync with your crew and leave timestamped feedback trails.",
              },
              {
                title: "AI ghost takes",
                description:
                  "Let the ghost performer fill transitions with generative variations.",
              },
            ].map((item) => (
              <div key={item.title} className="space-y-2">
                <p className="text-sm uppercase tracking-[0.4em] text-white/50">
                  {item.title}
                </p>
                <p className="text-sm text-white/70">{item.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="features" className="grid gap-10 md:grid-cols-3">
          {[
            {
              title: "Reactive macros",
              body: "Automate glitch macros that respond to sidechain signals. Route them from your DAW or pump them with the built-in LFOs.",
            },
            {
              title: "Sample graffiti",
              body: "Spray your own sdsdsd texture on any waveform with our degraders, bit-mashers, and rhythmic comb filters.",
            },
            {
              title: "Session capture",
              body: "Record every jam into session reels, then chop, loop, or export to playback packs for the community.",
            },
          ].map((feature) => (
            <article
              key={feature.title}
              className="space-y-4 rounded-3xl border border-white/10 bg-white/[0.02] p-6 backdrop-blur"
            >
              <h3 className="text-2xl font-semibold text-white">
                {feature.title}
              </h3>
              <p className="text-sm text-white/70">{feature.body}</p>
            </article>
          ))}
        </section>

        <section id="generator">
          <StringGenerator />
        </section>

        <section
          id="sessions"
          className="grid gap-8 rounded-3xl border border-white/10 bg-white/[0.02] p-8 shadow-2xl sm:grid-cols-[1.2fr_1fr] sm:p-12"
        >
          <div className="space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.4em] text-white/50">
              Weekly livestream
            </p>
            <h2 className="text-3xl font-semibold text-white sm:text-4xl">
              Tune into the <span className="text-cyan-300">S Drift</span>{" "}
              broadcast.
            </h2>
            <p className="text-sm text-white/70">
              Thursdays at 20:00 UTC, our resident glitch artists take Sdsdsd
              Sound Studio into uncharted territory. Expect granular vocal
              chops, hyper-stretched snares, and the occasional overcooked kick.
            </p>
            <ul className="space-y-4 text-sm text-white/70">
              <li className="flex items-start gap-3">
                <span className="mt-1 h-2 w-2 rounded-full bg-cyan-300" />
                Live patch walkthroughs and remix breakdowns in real time.
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 h-2 w-2 rounded-full bg-cyan-300" />
                Audience-triggered effects with MIDI-over-web for the chaos
                heads.
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 h-2 w-2 rounded-full bg-cyan-300" />
                Download the session pack right after the show wraps.
              </li>
            </ul>
            <Link
              href="#cta"
              className="inline-flex items-center gap-2 rounded-full border border-cyan-300/40 px-5 py-2 text-xs font-semibold uppercase tracking-[0.4em] text-cyan-200 transition hover:bg-cyan-300/20"
            >
              Reserve a front-row token
            </Link>
          </div>
          <div className="space-y-4 rounded-3xl border border-white/10 bg-black/60 p-6 backdrop-blur">
            <p className="text-sm font-semibold uppercase tracking-[0.4em] text-white/40">
              Upcoming guests
            </p>
            <div className="space-y-4 text-sm text-white/70">
              {[
                {
                  name: "BL!NK ARRAY",
                  date: "Apr 18",
                  vibe: "Glitch hop, micro-voxel vox",
                },
                {
                  name: "CIRCUIT_LULL",
                  date: "Apr 25",
                  vibe: "Ambient breaks with tape haze",
                },
                {
                  name: "S-S-DRIP",
                  date: "May 2",
                  vibe: "Hyperpop stutters & bass melts",
                },
              ].map((guest) => (
                <div
                  key={guest.name}
                  className="rounded-2xl border border-white/10 bg-white/5 p-4"
                >
                  <p className="text-white">{guest.name}</p>
                  <p className="text-xs uppercase tracking-[0.3em] text-white/50">
                    {guest.date}
                  </p>
                  <p className="mt-2 text-xs text-white/60">{guest.vibe}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          id="cta"
          className="overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-cyan-500/20 via-slate-950/90 to-fuchsia-500/20 p-8 sm:p-12"
        >
          <div className="flex flex-col gap-10 lg:flex-row lg:items-center">
            <div className="max-w-2xl space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.4em] text-white/50">
                Early access beta
              </p>
              <h2 className="text-3xl font-semibold text-white sm:text-4xl">
                Be one of the first to crossfade the sdsdsdsssssd continuum.
              </h2>
              <p className="text-sm text-white/70">
                We&apos;re launching access in small cohorts. Drop your email and
                we&apos;ll loop you in with the next wave of producers, sound
                artists, and noise poets.
              </p>
            </div>
            <form className="flex w-full max-w-lg flex-col gap-4 rounded-3xl border border-white/20 bg-black/40 p-6 backdrop-blur">
              <label className="text-xs font-semibold uppercase tracking-[0.3em] text-white/60">
                Email
              </label>
              <input
                type="email"
                required
                placeholder="you@sdrift.club"
                className="rounded-full border border-white/20 bg-white/10 px-6 py-3 text-sm text-white placeholder:text-white/40 focus:border-cyan-300 focus:outline-none"
              />
              <label className="text-xs font-semibold uppercase tracking-[0.3em] text-white/60">
                What pulls you toward the sdsdsdsssssd signal?
              </label>
              <textarea
                rows={3}
                className="rounded-3xl border border-white/20 bg-white/10 px-6 py-4 text-sm text-white placeholder:text-white/40 focus:border-cyan-300 focus:outline-none"
                placeholder="Tell us about your sound experiments…"
              />
              <button
                type="submit"
                className="rounded-full bg-white px-6 py-3 text-sm font-semibold uppercase tracking-[0.4em] text-slate-900 transition hover:bg-cyan-100"
              >
                Request beta invite
              </button>
              <p className="text-xs text-white/40">
                We send one digest per month. No spam, only glitch lore.
              </p>
            </form>
          </div>
        </section>
      </main>

      <footer className="mx-auto w-full max-w-6xl px-6 py-12 text-xs uppercase tracking-[0.35em] text-white/40 sm:px-10">
        © {new Date().getFullYear()} Sdsdsd Sound Studio. Crafted in the hyper
        noise nebula.
      </footer>
    </div>
  );
}

function BackgroundTexture() {
  const rows = 16;
  const cols = 28;
  const cells = Array.from({ length: rows * cols }, (_, index) => {
    const row = Math.floor(index / cols);
    const col = index % cols;
    const intensity = Math.abs(Math.sin(row * 0.6 + col * 0.5));
    return intensity;
  });

  return (
    <div className="grid h-full w-full [grid-template-columns:repeat(28,minmax(0,1fr))]">
      {cells.map((intensity, index) => (
        <span
          key={index}
          className="flex items-center justify-center text-[10px] font-semibold uppercase tracking-[0.3em]"
          style={{
            color: `rgba(255,255,255,${0.05 + intensity * 0.07})`,
          }}
        >
          sd
        </span>
      ))}
    </div>
  );
}

function Waveform() {
  const segments = 28;
  const heights = Array.from({ length: segments }, (_, idx) => {
    const wave =
      Math.sin(idx * 0.45) +
      Math.sin(idx * 0.13 + 1.8) * 0.6 +
      Math.sin(idx * 0.83 + 0.6) * 0.4;
    return Math.abs(wave);
  });

  return (
    <div className="mt-6 flex h-36 w-full items-center gap-1 rounded-2xl border border-white/10 bg-white/5 px-4">
      {heights.map((value, index) => (
        <span
          key={index}
          className="w-full rounded-full bg-gradient-to-t from-cyan-400 via-fuchsia-400 to-rose-400"
          style={{ height: `${20 + value * 80}px` }}
        />
      ))}
    </div>
  );
}
