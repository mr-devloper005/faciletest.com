import { Award, Globe2, Heart, Users } from 'lucide-react'
import { SITE_CONFIG } from '@/lib/site-config'
import { pagesContent } from '@/editable/content/pages.content'
import { EditableSiteShell } from '@/editable/shell/EditableSiteShell'

const stats = [
  { value: '10K+', label: 'Active members' },
  { value: '50K+', label: 'Listings posted' },
  { value: '120+', label: 'Categories' },
  { value: '99.9%', label: 'Uptime' },
]

const values = [
  { icon: Users, title: 'Community first', description: 'We build for the people who use us every day. Every feature starts with a real need.' },
  { icon: Globe2, title: 'Open marketplace', description: 'Free to browse, free to list. No hidden fees, no algorithms hiding your posts.' },
  { icon: Heart, title: 'Trust & safety', description: 'Verified listings and a clean platform so you can focus on connecting.' },
  { icon: Award, title: 'Quality content', description: 'Curated categories and smart search make sure the right people find the right listings.' },
]

export default function AboutPage() {
  const copy = pagesContent.about
  return (
    <EditableSiteShell>
      <main className="min-h-screen bg-[#080d0a] text-[#e2e8e4]">
        <section className="editable-grid-bg relative overflow-hidden border-b border-[rgba(45,212,191,0.08)]">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_-10%,rgba(45,212,191,0.08),transparent)]" />
          <div className="relative mx-auto max-w-3xl px-6 py-24 text-center sm:py-32">
            <span className="inline-flex items-center gap-2 rounded-full border border-[rgba(45,212,191,0.2)] bg-[rgba(45,212,191,0.05)] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.24em] text-[#2dd4bf]">{copy.badge}</span>
            <h1 className="editable-display mt-6 text-balance text-4xl font-bold leading-[1.06] tracking-[-0.03em] sm:text-5xl lg:text-6xl">About {SITE_CONFIG.name}</h1>
            <p className="mx-auto mt-5 max-w-xl text-lg leading-8 text-[#8a9b8e]">{copy.description}</p>
          </div>
        </section>

        <section className="border-b border-[rgba(45,212,191,0.08)]">
          <div className="mx-auto grid max-w-5xl grid-cols-2 gap-px sm:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="px-6 py-10 text-center">
                <p className="editable-display text-3xl font-bold tracking-[-0.02em] text-[#2dd4bf] sm:text-4xl">{stat.value}</p>
                <p className="mt-2 text-sm font-medium text-[#8a9b8e]">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-6 py-20 sm:py-28 lg:px-8">
          <div className="text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[rgba(45,212,191,0.2)] bg-[rgba(45,212,191,0.05)] px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#2dd4bf]">Our values</span>
            <h2 className="editable-display mt-5 text-3xl font-bold tracking-[-0.02em] sm:text-4xl">Built on principles that matter</h2>
          </div>
          <div className="mt-14 grid gap-6 sm:grid-cols-2">
            {values.map(({ icon: Icon, title, description }) => (
              <div key={title} className="rounded-2xl border border-[rgba(45,212,191,0.08)] bg-[#111a13] p-8 transition hover:border-[rgba(45,212,191,0.2)]">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[rgba(45,212,191,0.08)] text-[#2dd4bf]"><Icon className="h-6 w-6" /></div>
                <h3 className="editable-display mt-5 text-lg font-bold tracking-[-0.01em]">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-[#8a9b8e]">{description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="border-t border-[rgba(45,212,191,0.08)] bg-[#111a13]">
          <div className="mx-auto max-w-3xl px-6 py-20 text-center sm:py-28">
            <h2 className="editable-display text-3xl font-bold tracking-[-0.02em] sm:text-4xl">Our story</h2>
            <div className="mt-8 space-y-6 text-base leading-8 text-[#8a9b8e]">
              {copy.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
          </div>
        </section>
      </main>
    </EditableSiteShell>
  )
}
