import type { Metadata } from "next";
import { SectionLabel } from "@/components/site-chrome";
import { StreamVideo } from "@/components/stream-video";
import { CRITICAL_LINE, CRITICAL_LINE_VIDEOS } from "@/content/critical-line";

export const metadata: Metadata = {
  title: CRITICAL_LINE.title,
  description: CRITICAL_LINE.hook,
};

export default function CriticalLinePage() {
  const song = CRITICAL_LINE;

  return (
    <article>
      <header className="mx-auto max-w-6xl px-4 pt-8 sm:px-8">
        <SectionLabel>Music · math you can hear</SectionLabel>
        <h1 className="font-display text-7xl leading-none tracking-tight sm:text-9xl">
          {song.title}
        </h1>
        <p className="mt-8 max-w-2xl text-xl leading-relaxed">{song.hook}</p>
      </header>

      <section className="mx-auto max-w-6xl px-4 pt-16 sm:px-8">
        <SectionLabel>Listen</SectionLabel>
        <h2 className="mb-3 max-w-3xl font-display text-4xl leading-tight sm:text-5xl">
          Press play like it&apos;s 2001.
        </h2>
        <p className="mb-10 max-w-2xl text-lg text-ink-soft">
          The whole track, two minutes and forty-eight seconds, in a
          Winamp-style player with a MilkDrop visualiser feeding back on the
          music. Headphones help: the Mirror section swaps left and right.
        </p>
        <figure className="overflow-hidden rounded-3xl border-2 border-ink bg-night shadow-[10px_10px_0_var(--plum)]">
          <StreamVideo
            id={CRITICAL_LINE_VIDEOS.winamp}
            title="Critical Line, playing in a Winamp-style player with a MilkDrop visualiser"
            posterAt={78}
          />
        </figure>
      </section>

      <section className="mt-24 bg-night text-paper">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-8">
          <SectionLabel className="text-phosphor">
            Behind the music
          </SectionLabel>
          <h2 className="mb-3 max-w-3xl font-display text-4xl leading-tight sm:text-5xl">
            Every note is tagged with the zero it came from.
          </h2>
          <p className="mb-10 max-w-2xl text-lg text-paper/70">
            The same song with its workings shown: the zeros climbing the
            critical line, the star they play on, the chord walk, and the prime
            staircase the ticks are counting, all moving in time with the score.
          </p>
          <figure className="overflow-hidden rounded-3xl border-2 border-phosphor/60 shadow-[10px_10px_0_var(--sun)]">
            <StreamVideo
              id={CRITICAL_LINE_VIDEOS.explainer}
              title="Critical Line, behind the music: an annotated walkthrough of how the zeros become notes, chords and ticks"
              posterAt={54}
            />
          </figure>

          <ol className="mt-14 grid gap-px overflow-hidden rounded-2xl bg-paper/15 sm:grid-cols-2 lg:grid-cols-7">
            {song.form.map((part) => (
              <li key={part.name} className="bg-night p-4">
                <span className="block font-display text-xl text-phosphor">
                  {part.name}
                </span>
                <span className="mt-1 block text-sm text-paper/70">
                  {part.what}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pt-24 sm:px-8">
        <SectionLabel>How it works</SectionLabel>
        <ul className="max-w-3xl space-y-6 text-lg leading-relaxed">
          {song.how.map((line, i) => (
            <li key={line} className="flex gap-4">
              <span
                className={`grid size-9 shrink-0 place-items-center rounded-full font-display text-lg ${["bg-tomato text-paper", "bg-sun", "bg-teal text-paper", "bg-pink"][i % 4]}`}
              >
                {i + 1}
              </span>
              <span>{line}</span>
            </li>
          ))}
        </ul>
        <p className="mt-10 max-w-3xl text-ink-soft">
          Composed, synthesised and animated procedurally in Python. The star
          geometry comes from{" "}
          <a
            href="https://thesecretpatternofmusic.com"
            target="_blank"
            rel="noopener noreferrer"
            className="ink-link"
          >
            The Secret Pattern of Music
          </a>{" "}
          by Áureo Puerta Carreño.
        </p>
        <p className="mt-6 font-mono text-xs tracking-[0.15em] text-ink-soft uppercase">
          Made with {song.tools.join(" · ")}
        </p>
      </section>
    </article>
  );
}
