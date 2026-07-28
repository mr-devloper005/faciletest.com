'use client'

import { Building2, FileText, Image as ImageIcon, Mail, MapPin, Phone, Sparkles, Bookmark } from 'lucide-react'
import { pagesContent } from '@/editable/content/pages.content'
import { getFactoryState } from '@/design/factory/get-factory-state'
import { getProductKind } from '@/design/factory/get-product-kind'
import { EditableContactLeadForm } from '@/editable/components/EditableContactLeadForm'
import { EditableSiteShell } from '@/editable/shell/EditableSiteShell'

function getLanes(kind: ReturnType<typeof getProductKind>) {
  if (kind === 'directory') {
    return [
      { icon: Building2, title: 'Business onboarding', body: 'Add listings, verify operational details, and bring your business surface live quickly.' },
      { icon: Phone, title: 'Partnership support', body: 'Talk through bulk publishing, local growth, and operational setup questions.' },
      { icon: MapPin, title: 'Coverage requests', body: 'Need a new geography or category lane? We can shape the directory around it.' },
    ]
  }
  if (kind === 'editorial') {
    return [
      { icon: FileText, title: 'Editorial submissions', body: 'Pitch essays, columns, and long-form ideas that fit the publication.' },
      { icon: Mail, title: 'Newsletter partnerships', body: 'Coordinate sponsorships, collaborations, and issue-level campaigns.' },
      { icon: Sparkles, title: 'Contributor support', body: 'Get help with voice, formatting, and publication workflow questions.' },
    ]
  }
  if (kind === 'visual') {
    return [
      { icon: ImageIcon, title: 'Creator collaborations', body: 'Discuss gallery launches, creator features, and visual campaigns.' },
      { icon: Sparkles, title: 'Licensing and use', body: 'Reach out about usage rights, commercial requests, and visual partnerships.' },
      { icon: Mail, title: 'Media kits', body: 'Request creator decks, editorial support, or visual feature placement.' },
    ]
  }
  return [
    { icon: Bookmark, title: 'Collection submissions', body: 'Suggest resources, boards, and links that deserve a place in the library.' },
    { icon: Mail, title: 'Resource partnerships', body: 'Coordinate curation projects, reference pages, and link programs.' },
    { icon: Sparkles, title: 'Curator support', body: 'Need help organizing shelves, collections, or curated boards?' },
  ]
}

export default function ContactPage() {
  const { recipe } = getFactoryState()
  const productKind = getProductKind(recipe)
  const lanes = getLanes(productKind)

  return (
    <EditableSiteShell>
      <main className="min-h-screen bg-[#080d0a] text-[#e2e8e4]">
        <section className="editable-grid-bg relative overflow-hidden border-b border-[rgba(45,212,191,0.08)]">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_-10%,rgba(45,212,191,0.08),transparent)]" />
          <div className="relative mx-auto max-w-[var(--editable-container)] px-6 py-16 sm:py-24 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-[rgba(45,212,191,0.2)] bg-[rgba(45,212,191,0.05)] px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#2dd4bf]">{pagesContent.contact.eyebrow}</span>
                <h1 className="editable-display mt-5 text-4xl font-bold tracking-[-0.03em] sm:text-5xl lg:text-6xl">{pagesContent.contact.title}</h1>
                <p className="mt-5 max-w-xl text-base leading-8 text-[#8a9b8e]">{pagesContent.contact.description}</p>
                <div className="mt-8 space-y-4">
                  {lanes.map((lane) => (
                    <div key={lane.title} className="rounded-2xl border border-[rgba(45,212,191,0.08)] bg-[#111a13] p-5 transition hover:border-[rgba(45,212,191,0.2)]">
                      <lane.icon className="h-5 w-5 text-[#2dd4bf]" />
                      <h2 className="editable-display mt-3 text-lg font-bold tracking-[-0.01em]">{lane.title}</h2>
                      <p className="mt-2 text-sm leading-7 text-[#8a9b8e]">{lane.body}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-[rgba(45,212,191,0.08)] bg-[#111a13] p-7 shadow-[0_16px_48px_rgba(0,0,0,0.2)]">
                <h2 className="editable-display text-2xl font-bold tracking-[-0.01em]">{pagesContent.contact.formTitle}</h2>
                <EditableContactLeadForm />
              </div>
            </div>
          </div>
        </section>
      </main>
    </EditableSiteShell>
  )
}
