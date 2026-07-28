'use client'

import { FormEvent, useMemo, useState } from 'react'
import Link from 'next/link'
import { ArrowRight, CheckCircle2, Lock, Send } from 'lucide-react'
import { SITE_CONFIG, type TaskKey } from '@/lib/site-config'
import { EditableSiteShell } from '@/editable/shell/EditableSiteShell'
import { useEditableLocalAuthSession } from '@/editable/components/EditableLocalAuthForms'
import { pagesContent } from '@/editable/content/pages.content'

type DraftPost = {
  id: string
  task: TaskKey
  title: string
  category: string
  summary: string
  url: string
  image: string
  body: string
  createdAt: string
}

const STORE_KEY = 'slot4:created-posts'

const fieldClass = 'rounded-xl border border-[rgba(45,212,191,0.12)] bg-[#080d0a] px-4 py-3 text-sm font-medium text-[#e2e8e4] outline-none transition placeholder:text-[#8a9b8e] focus:border-[#2dd4bf]'

const saveDraft = (draft: DraftPost) => {
  try {
    const existing = JSON.parse(window.localStorage.getItem(STORE_KEY) || '[]')
    const list = Array.isArray(existing) ? existing : []
    window.localStorage.setItem(STORE_KEY, JSON.stringify([draft, ...list].slice(0, 50)))
  } catch {
    window.localStorage.setItem(STORE_KEY, JSON.stringify([draft]))
  }
}

export default function CreatePage() {
  const { session } = useEditableLocalAuthSession()
  const enabledTasks = useMemo(() => SITE_CONFIG.tasks.filter((task) => task.enabled), [])
  const [task] = useState<TaskKey>((enabledTasks[0]?.key || 'article') as TaskKey)
  const [title, setTitle] = useState('')
  const [category, setCategory] = useState('')
  const [summary, setSummary] = useState('')
  const [url, setUrl] = useState('')
  const [image, setImage] = useState('')
  const [body, setBody] = useState('')
  const [created, setCreated] = useState<DraftPost | null>(null)

  const activeTask = enabledTasks.find((item) => item.key === task) || enabledTasks[0]

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const draft: DraftPost = {
      id: `draft-${Date.now()}`,
      task,
      title: title.trim(),
      category: category.trim() || 'uncategorized',
      summary: summary.trim(),
      url: url.trim(),
      image: image.trim(),
      body: body.trim(),
      createdAt: new Date().toISOString(),
    }
    saveDraft(draft)
    setCreated(draft)
    setTitle('')
    setCategory('')
    setSummary('')
    setUrl('')
    setImage('')
    setBody('')
  }

  if (!session) {
    return (
      <EditableSiteShell>
        <main className="min-h-screen bg-[#080d0a] text-[#e2e8e4]">
          <section className="editable-grid-bg relative overflow-hidden">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_-10%,rgba(45,212,191,0.08),transparent)]" />
            <div className="relative mx-auto grid max-w-5xl items-center gap-10 px-6 py-20 sm:py-28 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
              <div className="flex h-full min-h-72 items-center justify-center rounded-2xl border border-[rgba(45,212,191,0.08)] bg-[#111a13]">
                <Lock className="h-20 w-20 text-[#2dd4bf] opacity-60" />
              </div>
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-[rgba(45,212,191,0.2)] bg-[rgba(45,212,191,0.05)] px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#2dd4bf]">{pagesContent.create.locked.badge}</span>
                <h1 className="editable-display mt-5 text-4xl font-bold tracking-[-0.03em] sm:text-5xl lg:text-6xl">{pagesContent.create.locked.title}</h1>
                <p className="mt-5 max-w-xl text-base leading-8 text-[#8a9b8e]">{pagesContent.create.locked.description}</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link href="/login" className="inline-flex items-center gap-2 rounded-full bg-[#2dd4bf] px-6 py-3 text-sm font-bold text-[#080d0a]">Login <ArrowRight className="h-4 w-4" /></Link>
                  <Link href="/signup" className="inline-flex items-center gap-2 rounded-full border border-[rgba(45,212,191,0.12)] px-6 py-3 text-sm font-semibold transition hover:border-[rgba(45,212,191,0.4)]">Sign up</Link>
                </div>
              </div>
            </div>
          </section>
        </main>
      </EditableSiteShell>
    )
  }

  return (
    <EditableSiteShell>
      <main className="min-h-screen bg-[#080d0a] text-[#e2e8e4]">
        <section className="mx-auto max-w-[var(--editable-container)] px-6 py-14 sm:py-20 lg:px-8">
          <div className="grid gap-10 rounded-2xl border border-[rgba(45,212,191,0.08)] bg-[#111a13] p-6 shadow-[0_16px_48px_rgba(0,0,0,0.2)] lg:grid-cols-[0.85fr_1.15fr] lg:p-10">
            <aside>
              <span className="inline-flex items-center gap-2 rounded-full border border-[rgba(45,212,191,0.2)] bg-[rgba(45,212,191,0.05)] px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#2dd4bf]">{pagesContent.create.hero.badge}</span>
              <h1 className="editable-display mt-5 text-4xl font-bold tracking-[-0.03em] sm:text-5xl">{pagesContent.create.hero.title}</h1>
              <p className="mt-5 max-w-xl text-base leading-8 text-[#8a9b8e]">{pagesContent.create.hero.description}</p>
            </aside>

            <form onSubmit={submit} className="rounded-2xl border border-[rgba(45,212,191,0.08)] bg-[#080d0a] p-5 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8a9b8e]">Create {activeTask?.label || 'post'}</p>
                  <h2 className="editable-display mt-1 text-2xl font-bold tracking-[-0.02em]">{pagesContent.create.formTitle}</h2>
                </div>
                <span className="rounded-full border border-[rgba(45,212,191,0.2)] bg-[rgba(45,212,191,0.05)] px-4 py-2 text-xs font-semibold text-[#2dd4bf]">{session.name}</span>
              </div>

              <div className="mt-6 grid gap-4">
                <input className={fieldClass} value={title} onChange={(event) => setTitle(event.target.value)} placeholder="Post title" required />
                <div className="grid gap-4 sm:grid-cols-2">
                  <input className={fieldClass} value={category} onChange={(event) => setCategory(event.target.value)} placeholder="Category" />
                  <input className={fieldClass} value={url} onChange={(event) => setUrl(event.target.value)} placeholder="Website or source URL" />
                </div>
                <input className={fieldClass} value={image} onChange={(event) => setImage(event.target.value)} placeholder="Featured image URL" />
                <textarea className={`${fieldClass} min-h-24`} value={summary} onChange={(event) => setSummary(event.target.value)} placeholder="Short summary" required />
                <textarea className={`${fieldClass} min-h-48`} value={body} onChange={(event) => setBody(event.target.value)} placeholder="Main content, details, notes, or description" required />
              </div>

              {created ? (
                <div className="mt-5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-emerald-300">
                  <p className="flex items-center gap-2 text-sm font-bold"><CheckCircle2 className="h-5 w-5" /> {pagesContent.create.successTitle}</p>
                  <p className="mt-1 text-sm text-emerald-400/80">{created.title}</p>
                </div>
              ) : null}

              <button type="submit" className="mt-5 inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#2dd4bf] px-6 text-sm font-bold uppercase tracking-[0.18em] text-[#080d0a] transition hover:brightness-110">
                <Send className="h-4 w-4" /> {pagesContent.create.submitLabel}
              </button>
            </form>
          </div>
        </section>
      </main>
    </EditableSiteShell>
  )
}
