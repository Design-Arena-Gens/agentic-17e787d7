'use client';

import { useMemo, useState } from "react";

type GeneratorMode = "swells" | "stutters" | "bassline";

const MODE_PATTERNS: Record<GeneratorMode, string[]> = {
  swells: ["ssss", "sssd", "sssss", "dsss", "ssds", "sssssd"],
  stutters: ["sd", "ds", "ssd", "sds", "dss", "sdsd"],
  bassline: ["d", "dd", "ds", "dds", "dddss"],
};

export function StringGenerator() {
  const [mode, setMode] = useState<GeneratorMode>("swells");
  const [length, setLength] = useState<number>(24);
  const [seed, setSeed] = useState<number>(() => Date.now());

  const output = useMemo(() => {
    const patterns = MODE_PATTERNS[mode];
    const str: string[] = [];
    const random = mulberry32(seed);
    while (str.join("").length < length) {
      const next = patterns[Math.floor(random() * patterns.length)];
      str.push(next);
    }
    return str.join("").slice(0, length);
  }, [length, mode, seed]);

  return (
    <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-pink-950 via-slate-900 to-cyan-900 p-8 shadow-2xl sm:p-10">
      <div className="absolute -left-32 top-1/2 h-64 w-64 -translate-y-1/2 rounded-full bg-cyan-400/10 blur-3xl" />
      <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-pink-400/30 blur-3xl" />
      <div className="relative space-y-6 text-white">
        <header className="space-y-2">
          <span className="text-sm uppercase tracking-[0.4em] text-cyan-200/80">
            Patch Sequencer
          </span>
          <h2 className="text-3xl font-semibold sm:text-4xl">
            Sculpt the sdsdsd motif
          </h2>
          <p className="max-w-xl text-sm sm:text-base text-white/70">
            Tweak the length and movement mode to shape a glitch phrase that
            syncs with your project. Each reroll introduces micro-variations so
            no loop ever feels the same twice.
          </p>
        </header>

        <div className="grid gap-6 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <div className="space-y-4 rounded-2xl border border-white/10 bg-white/5 p-6">
            <label className="flex items-center justify-between text-sm font-medium uppercase tracking-widest text-white/80">
              Phrase length
              <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-white">
                {length}
              </span>
            </label>
            <input
              type="range"
              min={8}
              max={120}
              value={length}
              onChange={(event) => setLength(Number(event.target.value))}
              className="w-full accent-cyan-400"
            />

            <fieldset className="space-y-2">
              <legend className="text-xs font-semibold uppercase tracking-[0.3em] text-white/50">
                Movement
              </legend>
              <div className="grid grid-cols-3 gap-2">
                {Object.keys(MODE_PATTERNS).map((key) => {
                  const value = key as GeneratorMode;
                  const isActive = value === mode;
                  return (
                    <button
                      key={value}
                      type="button"
                      onClick={() => setMode(value)}
                      className={`rounded-full border px-3 py-2 text-xs font-semibold uppercase tracking-[0.2em] transition ${
                        isActive
                          ? "border-cyan-300 bg-cyan-300/20 text-white"
                          : "border-white/10 bg-white/5 text-white/60 hover:border-white/20 hover:text-white"
                      }`}
                    >
                      {value}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <button
              type="button"
              onClick={() => setSeed(Date.now())}
              className="w-full rounded-full bg-cyan-300/90 px-4 py-2 text-sm font-semibold uppercase tracking-[0.3em] text-slate-900 transition hover:bg-cyan-300"
            >
              Reroll pattern
            </button>
          </div>

          <div className="flex flex-col justify-between gap-6 rounded-2xl border border-white/10 bg-black/40 p-6">
            <div>
              <span className="text-xs uppercase tracking-[0.4em] text-cyan-200/60">
                Signal output
              </span>
              <div className="mt-3 rounded-2xl border border-white/10 bg-gradient-to-br from-slate-950 via-slate-900 to-black p-6 font-mono text-lg leading-relaxed text-cyan-100 shadow-inner sm:text-xl">
                <code className="break-words">{chunkString(output, 4)}</code>
              </div>
            </div>
            <div className="space-y-3 text-sm text-white/60">
              <p>
                <span className="font-semibold uppercase tracking-[0.3em] text-cyan-200/80">
                  Tip
                </span>{" "}
                Export as MIDI through the Sdsdsd Sound Studio desktop bridge to
                sync with Ableton or Logic.
              </p>
              <p>
                Feeling brave? Stack multiple modes, bounce to stems, then feed
                them into your granular sampler.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function chunkString(input: string, size: number) {
  const regex = new RegExp(`.{1,${size}}`, "g");
  return input.match(regex)?.join(" ") ?? input;
}

function mulberry32(seed: number) {
  let t = seed + 0x6d2b79f5;
  return function () {
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
