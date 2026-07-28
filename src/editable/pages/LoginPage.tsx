import type { Metadata } from 'next'
import Link from 'next/link'
import { buildPageMetadata } from '@/lib/seo'
import { EditableSiteShell } from '@/editable/shell/EditableSiteShell'
import { EditableLocalLoginForm } from '@/editable/components/EditableLocalAuthForms'
import { pagesContent } from '@/editable/content/pages.content'

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({ path: '/login', title: 'Login', description: pagesContent.auth.login.metadataDescription })
}

export default function LoginPage() {
  return (
    <EditableSiteShell>
      <main className="min-h-screen bg-[#080d0a] text-[#e2e8e4]">
        <section className="editable-grid-bg relative overflow-hidden">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_-10%,rgba(45,212,191,0.08),transparent)]" />
          <div className="relative mx-auto grid min-h-[calc(100vh-12rem)] max-w-[var(--editable-container)] items-center gap-12 px-6 py-16 lg:grid-cols-[1fr_0.9fr] lg:px-8">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-[rgba(45,212,191,0.2)] bg-[rgba(45,212,191,0.05)] px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#2dd4bf]">{pagesContent.auth.login.badge}</span>
              <h1 className="editable-display mt-5 max-w-xl text-4xl font-bold leading-[1.06] tracking-[-0.03em] sm:text-5xl">{pagesContent.auth.login.title}</h1>
              <p className="mt-5 max-w-lg text-base leading-8 text-[#8a9b8e]">{pagesContent.auth.login.description}</p>
            </div>
            <div className="rounded-2xl border border-[rgba(45,212,191,0.08)] bg-[#111a13] p-7 shadow-[0_16px_48px_rgba(0,0,0,0.2)] sm:p-9">
              <h2 className="editable-display text-2xl font-bold tracking-[-0.01em]">{pagesContent.auth.login.formTitle}</h2>
              <EditableLocalLoginForm />
              <p className="mt-6 text-sm text-[#8a9b8e]">New here? <Link href="/signup" className="font-semibold text-[#2dd4bf] underline-offset-4 hover:underline">{pagesContent.auth.login.createCta}</Link></p>
            </div>
          </div>
        </section>
      </main>
    </EditableSiteShell>
  )
}
