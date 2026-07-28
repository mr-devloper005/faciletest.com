import Link from 'next/link'
import { ArrowRight, ChevronLeft } from 'lucide-react'
import type { SitePost, SiteFeedPagination } from '@/lib/site-connector'
import { CATEGORY_OPTIONS } from '@/lib/categories'
import { taskPageVoices } from '@/editable/content/task-pages.content'
import { pagesContent } from '@/editable/content/pages.content'
import { ArticleListCard, postHref } from '@/editable/cards/PostCards'

export function EditableArticleArchive({ posts, pagination, category = 'all', basePath = '/article' }: { posts: SitePost[]; pagination: SiteFeedPagination; category?: string; basePath?: string }) {
  const voice = taskPageVoices.article
  const page = pagination.page || 1
  const pageHref = (nextPage: number) => `${basePath}?${new URLSearchParams({ ...(category && category !== 'all' ? { category } : {}), page: String(nextPage) }).toString()}`
  return (
    <main className="min-h-screen bg-[#080d0a] text-[#e2e8e4]">
      <section className="editable-grid-bg relative overflow-hidden border-b border-[rgba(45,212,191,0.08)]">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_-10%,rgba(45,212,191,0.08),transparent)]" />
        <div className="relative mx-auto max-w-[var(--editable-container)] px-6 py-14 sm:py-20 lg:px-8">
          <div className="rounded-2xl border border-[rgba(45,212,191,0.08)] bg-[#111a13] p-7 shadow-[0_16px_48px_rgba(0,0,0,0.2)] sm:p-10 lg:p-14">
            <span className="inline-flex items-center gap-2 rounded-full border border-[rgba(45,212,191,0.2)] bg-[rgba(45,212,191,0.05)] px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#2dd4bf]">{voice.eyebrow}</span>
            <h1 className="editable-display mt-5 max-w-5xl text-4xl font-bold leading-[1.06] tracking-[-0.03em] sm:text-5xl lg:text-6xl">{voice.headline}</h1>
            <p className="mt-5 max-w-3xl text-base leading-8 text-[#8a9b8e] sm:text-lg">{voice.description}</p>
            <form action={basePath} className="mt-8 flex max-w-xl flex-col gap-3 sm:flex-row">
              <select name="category" defaultValue={category || 'all'} className="min-w-0 flex-1 rounded-full border border-[rgba(45,212,191,0.12)] bg-[#080d0a] px-5 py-3 text-sm font-semibold text-[#e2e8e4] outline-none">
                <option value="all">All categories</option>
                {CATEGORY_OPTIONS.map((item) => <option key={item.slug} value={item.slug}>{item.name}</option>)}
              </select>
              <button className="rounded-full bg-[#2dd4bf] px-6 py-3 text-sm font-bold text-[#080d0a] transition hover:brightness-110">Filter</button>
            </form>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[var(--editable-container)] px-6 py-14 sm:py-16 lg:px-8">
        {posts.length ? (
          <div className="grid gap-5">
            {posts.map((post, index) => <ArticleListCard key={post.id} post={post} href={postHref('article', post, basePath)} index={index + (page - 1) * pagination.limit} />)}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-[rgba(45,212,191,0.12)] bg-[#111a13] p-8 text-center">
            <h2 className="editable-display text-2xl font-bold tracking-[-0.02em]">No articles found</h2>
            <p className="mt-3 text-sm leading-7 text-[#8a9b8e]">Try another category or return to all articles.</p>
          </div>
        )}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          {pagination.hasPrevPage ? <Link href={pageHref(page - 1)} className="rounded-full border border-[rgba(45,212,191,0.12)] px-5 py-3 text-sm font-semibold transition hover:border-[rgba(45,212,191,0.4)]">Previous</Link> : null}
          <span className="rounded-full bg-[#2dd4bf] px-5 py-3 text-sm font-bold text-[#080d0a]">Page {page} of {pagination.totalPages || 1}</span>
          {pagination.hasNextPage ? <Link href={pageHref(page + 1)} className="rounded-full border border-[rgba(45,212,191,0.12)] px-5 py-3 text-sm font-semibold transition hover:border-[rgba(45,212,191,0.4)]">Next</Link> : null}
        </div>
      </section>
    </main>
  )
}

export function EditableArticleDetailShell({ slug, post }: { slug: string; post: SitePost | null }) {
  const voice = taskPageVoices.article
  return (
    <main className="min-h-screen bg-[#080d0a] text-[#e2e8e4]">
      <section className="mx-auto max-w-[var(--editable-container)] px-6 pt-14 sm:pt-20 lg:px-8">
        <div className="grid gap-6 rounded-2xl border border-[rgba(45,212,191,0.08)] bg-[#111a13] p-6 shadow-[0_16px_48px_rgba(0,0,0,0.2)] lg:grid-cols-[minmax(0,1fr)_320px] lg:p-10">
          <div className="min-w-0">
            <Link href="/article" className="inline-flex items-center gap-2 rounded-full border border-[rgba(45,212,191,0.12)] px-4 py-2 text-sm font-semibold transition hover:border-[rgba(45,212,191,0.4)]"><ChevronLeft className="h-4 w-4" /> Articles</Link>
            <span className="mt-8 inline-flex items-center gap-2 rounded-full border border-[rgba(45,212,191,0.2)] bg-[rgba(45,212,191,0.05)] px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#2dd4bf]">{voice.eyebrow}</span>
            <h1 className="editable-display mt-4 max-w-4xl text-4xl font-bold leading-[1.06] tracking-[-0.03em] sm:text-5xl lg:text-6xl">{post?.title || pagesContent.detailPages.article.fallbackTitle}</h1>
          </div>
          <aside className="min-w-0 rounded-2xl bg-[#080d0a] p-6">
            <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#2dd4bf]">Reading note</span>
            <p className="mt-4 text-sm leading-7 text-[#8a9b8e]">{voice.secondaryNote}</p>
            <Link href="/contact" className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#2dd4bf] px-5 py-3 text-sm font-bold text-[#080d0a] transition hover:brightness-110">Contact <ArrowRight className="h-4 w-4" /></Link>
          </aside>
        </div>
      </section>
      <section className="mx-auto w-full max-w-5xl px-6 pb-16 pt-6 lg:px-8 lg:pb-24">
        <div className="rounded-2xl border border-[rgba(45,212,191,0.08)] bg-[#111a13] p-6 shadow-[0_16px_48px_rgba(0,0,0,0.2)] sm:p-8 lg:p-10">
          <p className="text-sm leading-8 text-[#8a9b8e]">{post?.summary || `Article detail content for ${slug} will render through the editable detail page.`}</p>
        </div>
      </section>
    </main>
  )
}
