import { fetchBoostrStats } from '@/lib/boostr'
import Image from 'next/image'
import BoostBoard from '@/components/BoostBoard'
import type { BoostrStats } from '@/lib/types'

// ISR: the board is regenerated at most once a minute; the client also polls /api/boostr.
export const revalidate = 60

async function getStats(): Promise<BoostrStats | null> {
  try {
    return await fetchBoostrStats()
  } catch {
    return null
  }
}

export default async function Home() {
  const stats = await getStats()

  return (
    <main className="min-h-screen bg-zoostr-ink text-zoostr-bone">
      <div className="mx-auto w-full max-w-3xl px-5 pb-24 pt-6 sm:px-8">
        {/* Masthead */}
        <header className="flex items-center justify-between border-b border-zoostr-line pb-5">
          <span className="flex items-center gap-3 font-display text-xl font-extrabold tracking-tight">
            <Image
              src="/brand/zoostr-spark-disc-1024.png"
              alt="Zoostr Spark Disc logo"
              width={36}
              height={36}
              className="h-9 w-9 rounded-full"
              priority
            />
            <span>
              ZOOSTR<span className="text-zoostr-acid">.</span>
            </span>
          </span>
          <span className="shrink-0 pl-4 font-mono text-[0.625rem] uppercase tracking-[0.18em] text-zoostr-dim sm:tracking-[0.22em]">
            Sparkz 001
            <span className="hidden sm:inline"> · ZABAL x Boostr</span>
          </span>
        </header>

        {/* Hero */}
        <section className="pb-12 pt-14 sm:pt-20">
          <p className="font-mono text-[0.625rem] uppercase tracking-[0.24em] text-zoostr-acid">
            The first Creator Hearth on Sparkz
          </p>
          <h1 className="mt-5 font-display text-[2.5rem] font-extrabold leading-[0.92] tracking-tight sm:text-[5rem]">
            Turn on
            <br />
            <span className="text-zoostr-dim">ZAO auto-likes.</span>
          </h1>
          <p className="mt-7 max-w-xl font-mono text-sm leading-relaxed text-zoostr-dim">
            Zoostr is ZABAL x Boostr, the first Creator Hearth on Sparkz. Turn on ZAO auto-likes in
            Boostr and boost the people making things in The ZAO. Free to join, no token, nothing to
            buy. The numbers on this page come live from Boostr.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="https://boostr.sahban.dev"
              target="_blank"
              rel="noreferrer"
              className="inline-block border border-zoostr-acid px-5 py-3 font-mono text-xs uppercase tracking-[0.18em] text-zoostr-acid transition-colors hover:bg-zoostr-acid hover:text-zoostr-ink"
            >
              Turn on ZAO auto-likes
            </a>
            <a
              href="https://trysparkz.com/c/zoostr"
              className="font-mono text-xs text-zoostr-dim underline underline-offset-4 transition-colors hover:text-zoostr-bone"
            >
              The Zoostr Hearth on Sparkz
            </a>
          </div>
        </section>

        {/* Links: one click to everything Zoostr */}
        <nav aria-label="Zoostr links" className="pb-12">
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {[
              { label: 'Zoostr Hearth on Sparkz', href: 'https://trysparkz.com/c/zoostr' },
              { label: 'Zoostr bot', href: 'https://zoostr-bot.vercel.app' },
              { label: 'Sparkz', href: 'https://trysparkz.com' },
              { label: 'The ZAO', href: 'https://thezao.com' },
            ].map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-11 items-center justify-between border border-zoostr-line px-5 py-3 font-mono text-xs uppercase tracking-[0.18em] text-zoostr-bone transition-colors hover:border-zoostr-acid hover:text-zoostr-acid"
                >
                  {link.label}
                  <span aria-hidden="true">&rarr;</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <BoostBoard initial={stats} />
      </div>
    </main>
  )
}
