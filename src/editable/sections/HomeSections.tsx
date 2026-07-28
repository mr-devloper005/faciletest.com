import Link from 'next/link'
import {
  ArrowRight, ChevronRight, FileText, Megaphone, Search, Shield, Sparkles, TrendingUp, UserRound, Zap,
} from 'lucide-react'
import type { SitePost } from '@/lib/site-connector'
import type { HomeTimeSection } from '@/lib/task-data'
import type { TaskKey } from '@/lib/site-config'
import { SITE_CONFIG } from '@/lib/site-config'
import { pagesContent } from '@/editable/content/pages.content'
import { getEditablePostImage, postHref, toPlainText } from '@/editable/cards/PostCards'

type HomeSectionProps = {
  primaryTask: TaskKey
  primaryRoute: string
  posts: SitePost[]
  timeSections: HomeTimeSection[]
}

const taskIcon: Record<TaskKey, typeof FileText> = {
  article: FileText,
  listing: FileText,
  classified: Megaphone,
  image: FileText,
  sbm: FileText,
  pdf: FileText,
  profile: UserRound,
}

function taskLabel(task: TaskKey) {
  return SITE_CONFIG.tasks.find((item) => item.key === task)?.label || task
}

function getExcerpt(post?: SitePost | null, limit = 130) {
  const content = post?.content && typeof post.content === 'object' ? (post.content as Record<string, unknown>) : {}
  const raw =
    (typeof content.description === 'string' && content.description) ||
    (typeof content.summary === 'string' && content.summary) ||
    (typeof post?.summary === 'string' && post.summary) ||
    (typeof content.body === 'string' && content.body) ||
    (typeof content.excerpt === 'string' && content.excerpt) ||
    ''
  const clean = toPlainText(raw)
  return clean.length > limit ? `${clean.slice(0, limit).trim()}...` : clean
}

function categoryOf(post?: SitePost | null) {
  const content = post?.content && typeof post.content === 'object' ? (post.content as Record<string, unknown>) : {}
  return (typeof content.category === 'string' && content.category) || post?.tags?.[0] || ''
}

const container = 'mx-auto w-full max-w-[var(--editable-container)] px-4 sm:px-6 lg:px-8'

function latestPostImages(posts: SitePost[], max = 8) {
  const seen = new Set<string>()
  const out: string[] = []
  for (const post of posts) {
    const img = getEditablePostImage(post)
    if (!img || img.includes('placeholder') || seen.has(img)) continue
    seen.add(img)
    out.push(img)
    if (out.length >= max) break
  }
  return out
}

function dedupePosts(posts: SitePost[]) {
  const seen = new Set<string>()
  const out: SitePost[] = []
  for (const post of posts) {
    const key = post.slug || post.id || post.title
    if (!key || seen.has(key)) continue
    seen.add(key)
    out.push(post)
  }
  return out
}

/* ============================= HERO ============================= */
export function EditableHomeHero({ primaryTask, primaryRoute, posts, timeSections }: HomeSectionProps) {
  const pool = dedupePosts([...posts, ...timeSections.flatMap((s) => s.posts)])
  const heroImages = latestPostImages(pool)
  const heroTitle = pagesContent.home.hero.title?.join(' ') || `Discover the best on ${SITE_CONFIG.name}`
  const categories = SITE_CONFIG.tasks.filter((t) => t.enabled).slice(0, 6)

  return (
    <section className="relative overflow-hidden">
      {/* Grid background pattern */}
      <div className="absolute inset-0 editable-grid-bg opacity-60" />
      {/* Glow orb */}
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[600px] w-[800px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(45,212,191,0.08),transparent_70%)]" />

      <div className={`relative py-20 sm:py-28 lg:py-36 ${container}`}>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left: text content */}
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--slot4-accent)]/20 bg-[var(--slot4-accent)]/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--slot4-accent)]">
              <Sparkles className="h-3.5 w-3.5" />
              {pagesContent.home.hero.badge || 'Welcome'}
            </div>
            <h1 className="mt-6 text-balance text-4xl font-bold leading-[1.05] tracking-[-0.02em] text-[var(--slot4-page-text)] sm:text-5xl lg:text-6xl">
              {heroTitle}
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-[var(--slot4-muted-text)]">
              {pagesContent.home.hero.description}
            </p>

            {/* Search bar */}
            <form action="/search" className="mt-8 flex w-full max-w-xl overflow-hidden rounded-full border border-[var(--editable-border)] bg-[var(--slot4-surface-bg)] shadow-[0_8px_32px_rgba(0,0,0,0.3)]">
              <div className="flex flex-1 items-center gap-3 px-5">
                <Search className="h-5 w-5 shrink-0 text-[var(--slot4-accent)]" />
                <input
                  name="q"
                  placeholder={pagesContent.home.hero.searchPlaceholder || 'Search...'}
                  className="w-full bg-transparent py-4 text-sm text-[var(--slot4-page-text)] outline-none placeholder:text-[var(--slot4-muted-text)]"
                />
              </div>
              <button className="shrink-0 bg-[var(--slot4-accent)] px-6 text-sm font-bold text-[var(--slot4-on-accent)] transition hover:brightness-110 sm:px-8">
                Search
              </button>
            </form>

            {/* Category pills */}
            <div className="mt-6 flex flex-wrap gap-2">
              {categories.map((task) => (
                <Link
                  key={task.key}
                  href={task.route}
                  className="rounded-full border border-[var(--editable-border)] bg-[var(--slot4-surface-bg)] px-4 py-2 text-sm font-medium text-[var(--slot4-muted-text)] transition hover:border-[var(--slot4-accent)]/40 hover:text-[var(--slot4-accent)]"
                >
                  {task.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Right: stats grid (ZeBeyond style) */}
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-2xl border border-[var(--editable-border)] bg-[var(--slot4-surface-bg)] p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--slot4-accent)]/10 text-[var(--slot4-accent)]">
                <Zap className="h-6 w-6" />
              </div>
              <p className="editable-display mt-4 text-3xl font-bold tracking-[-0.02em] text-[var(--slot4-page-text)]">Fast</p>
              <p className="mt-1 text-sm text-[var(--slot4-muted-text)]">Instant discovery</p>
            </div>
            <div className="rounded-2xl border border-[var(--editable-border)] bg-[var(--slot4-surface-bg)] p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--slot4-accent)]/10 text-[var(--slot4-accent)]">
                <Shield className="h-6 w-6" />
              </div>
              <p className="editable-display mt-4 text-3xl font-bold tracking-[-0.02em] text-[var(--slot4-page-text)]">Trusted</p>
              <p className="mt-1 text-sm text-[var(--slot4-muted-text)]">Community verified</p>
            </div>
            <div className="rounded-2xl border border-[var(--editable-border)] bg-[var(--slot4-surface-bg)] p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--slot4-accent)]/10 text-[var(--slot4-accent)]">
                <TrendingUp className="h-6 w-6" />
              </div>
              <p className="editable-display mt-4 text-3xl font-bold tracking-[-0.02em] text-[var(--slot4-page-text)]">Growing</p>
              <p className="mt-1 text-sm text-[var(--slot4-muted-text)]">Active community</p>
            </div>
            <div className="relative overflow-hidden rounded-2xl border border-[var(--editable-border)] bg-[var(--slot4-surface-bg)] p-6">
              {heroImages[0] ? (
                <>
                  <img src={heroImages[0]} alt="" className="absolute inset-0 h-full w-full object-cover opacity-30" />
                  <div className="absolute inset-0 bg-[var(--slot4-surface-bg)]/70" />
                </>
              ) : null}
              <div className="relative">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--slot4-accent)]">Browse now</p>
                <p className="mt-2 text-sm font-medium text-[var(--slot4-page-text)]">See the latest posts</p>
                <Link href={primaryRoute} className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-[var(--slot4-accent)] transition hover:gap-2">
                  Explore <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Trust strip */}
      <div className="border-t border-[var(--editable-border)] bg-[var(--slot4-surface-bg)]/50">
        <div className={`flex flex-wrap items-center justify-center gap-x-8 gap-y-3 py-4 text-sm text-[var(--slot4-muted-text)] ${container}`}>
          <span className="inline-flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-[var(--slot4-accent)]" /> Trusted platform</span>
          <span className="inline-flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-[var(--slot4-accent)]" /> Updated daily</span>
          <span className="hidden items-center gap-2 sm:inline-flex"><span className="h-1.5 w-1.5 rounded-full bg-[var(--slot4-accent)]" /> Free to browse</span>
          <Link href={primaryRoute} className="inline-flex items-center gap-1 font-semibold text-[var(--slot4-accent)] hover:underline">
            Browse {taskLabel(primaryTask).toLowerCase()} <ChevronRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}

/* ======================== BROWSE BY CATEGORY ======================== */
export function EditableStoryRail({ primaryRoute }: HomeSectionProps) {
  const categories = SITE_CONFIG.tasks.filter((task) => task.enabled)
  if (!categories.length) return null
  return (
    <section className="relative">
      <div className="absolute inset-0 editable-grid-bg opacity-30" />
      <div className={`relative py-16 sm:py-20 ${container}`}>
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--slot4-accent)]">Categories</p>
            <h2 className="editable-display mt-3 text-3xl font-bold tracking-[-0.02em] sm:text-4xl">What are you looking for?</h2>
            <p className="mt-3 max-w-lg text-[var(--slot4-muted-text)]">Jump straight to the section that matters most.</p>
          </div>
          <Link href={primaryRoute} className="hidden items-center gap-1 text-sm font-semibold text-[var(--slot4-accent)] hover:underline sm:inline-flex">
            See all <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {categories.map((task) => {
            const Icon = taskIcon[task.key] || FileText
            return (
              <Link
                key={task.key}
                href={task.route}
                className="group flex flex-col items-center gap-4 rounded-2xl border border-[var(--editable-border)] bg-[var(--slot4-surface-bg)] px-4 py-8 text-center transition duration-300 hover:-translate-y-1 hover:border-[var(--slot4-accent)]/30 hover:shadow-[0_12px_40px_rgba(45,212,191,0.06)]"
              >
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--slot4-accent)]/10 text-[var(--slot4-accent)] transition group-hover:bg-[var(--slot4-accent)]/20 group-hover:scale-110">
                  <Icon className="h-6 w-6" />
                </span>
                <span className="text-sm font-semibold text-[var(--slot4-page-text)]">{task.label}</span>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ======================== RECENT ACTIVITY ======================== */

/* --- Featured card (large, dark overlay) --- */
function FeaturedActivityCard({ post, href }: { post: SitePost; href: string }) {
  const category = categoryOf(post)
  const image = getEditablePostImage(post)
  return (
    <Link href={href} className="group relative col-span-full block overflow-hidden rounded-2xl border border-[var(--editable-border)] transition duration-300 hover:shadow-[0_16px_48px_rgba(45,212,191,0.06)] lg:col-span-2">
      <div className="relative min-h-[360px] p-6 sm:p-8">
        <img src={image} alt={post.title} className="absolute inset-0 h-full w-full object-cover opacity-35 transition duration-500 group-hover:scale-[1.03] group-hover:opacity-45" loading="lazy" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,13,10,0.3),rgba(8,13,10,0.9))]" />
        <div className="relative flex h-full min-h-[300px] flex-col justify-end">
          {category ? (
            <span className="inline-flex w-fit rounded-full border border-[var(--slot4-accent)]/30 bg-[var(--slot4-accent)]/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--slot4-accent)]">{category}</span>
          ) : null}
          <h3 className="mt-3 max-w-2xl text-2xl font-bold leading-snug tracking-[-0.01em] text-white sm:text-3xl">{post.title}</h3>
          <p className="mt-3 max-w-lg text-sm leading-7 text-white/65">{getExcerpt(post, 160)}</p>
          <span className="mt-5 inline-flex w-fit items-center gap-2 text-sm font-semibold text-[var(--slot4-accent)]">
            View details <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
          </span>
        </div>
      </div>
    </Link>
  )
}

/* --- Compact card (dark surface, teal accents) --- */
function CompactActivityCard({ post, href }: { post: SitePost; href: string }) {
  const category = categoryOf(post)
  const image = getEditablePostImage(post)
  return (
    <Link
      href={href}
      className="group flex flex-col overflow-hidden rounded-2xl border border-[var(--editable-border)] bg-[var(--slot4-surface-bg)] transition duration-300 hover:-translate-y-1 hover:border-[var(--slot4-accent)]/20 hover:shadow-[0_12px_40px_rgba(45,212,191,0.06)]"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-[var(--slot4-media-bg)]">
        <img src={image} alt={post.title} className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]" loading="lazy" />
        {category ? (
          <span className="absolute left-3 top-3 rounded-full bg-[var(--slot4-dark-bg)]/80 px-3 py-1 text-[11px] font-semibold text-[var(--slot4-accent)] backdrop-blur-sm">{category}</span>
        ) : null}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="line-clamp-2 text-base font-bold leading-snug tracking-[-0.01em] text-[var(--slot4-page-text)] group-hover:text-[var(--slot4-accent)]">
          {post.title}
        </h3>
        <p className="mt-2 line-clamp-2 flex-1 text-sm leading-6 text-[var(--slot4-muted-text)]">{getExcerpt(post, 110)}</p>
        <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-[var(--slot4-accent)]">
          View <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  )
}

/* --- Horizontal card (side-by-side) --- */
function HorizontalActivityCard({ post, href }: { post: SitePost; href: string }) {
  const image = getEditablePostImage(post)
  const category = categoryOf(post)
  return (
    <Link
      href={href}
      className="group flex gap-4 overflow-hidden rounded-2xl border border-[var(--editable-border)] bg-[var(--slot4-surface-bg)] p-4 transition duration-300 hover:border-[var(--slot4-accent)]/20 hover:shadow-[0_8px_28px_rgba(45,212,191,0.06)]"
    >
      <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-[var(--slot4-media-bg)]">
        <img src={image} alt={post.title} className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105" loading="lazy" />
      </div>
      <div className="min-w-0 flex-1">
        {category ? (
          <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--slot4-accent)]">{category}</span>
        ) : null}
        <h3 className="mt-1 line-clamp-2 text-sm font-bold leading-snug text-[var(--slot4-page-text)] group-hover:text-[var(--slot4-accent)]">{post.title}</h3>
        <p className="mt-1 line-clamp-1 text-xs leading-5 text-[var(--slot4-muted-text)]">{getExcerpt(post, 80)}</p>
      </div>
    </Link>
  )
}

export function EditableMagazineSplit({ primaryTask, primaryRoute, posts, timeSections }: HomeSectionProps) {
  const activity = dedupePosts([...posts, ...timeSections.flatMap((s) => s.posts)]).slice(0, 9)
  if (!activity.length) return null
  const featured = activity[0]
  const compactCards = activity.slice(1, 5)
  const horizontalCards = activity.slice(5, 9)

  return (
    <section className="border-t border-[var(--editable-border)]">
      <div className={`py-16 sm:py-20 ${container}`}>
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--slot4-accent)]">Recent activity</p>
            <h2 className="editable-display mt-3 text-3xl font-bold tracking-[-0.02em] sm:text-4xl">Fresh from the community</h2>
            <p className="mt-3 max-w-lg text-[var(--slot4-muted-text)]">
              The latest classifieds and posts from {SITE_CONFIG.name}.
            </p>
          </div>
          <Link href={primaryRoute} className="hidden items-center gap-1 text-sm font-semibold text-[var(--slot4-accent)] hover:underline sm:inline-flex">
            View all <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Featured + compact grid */}
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {featured ? <FeaturedActivityCard post={featured} href={postHref(primaryTask, featured, primaryRoute)} /> : null}
          {compactCards.map((post) => (
            <CompactActivityCard key={post.id || post.slug} post={post} href={postHref(primaryTask, post, primaryRoute)} />
          ))}
        </div>

        {/* Horizontal cards row */}
        {horizontalCards.length ? (
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {horizontalCards.map((post) => (
              <HorizontalActivityCard key={post.id || post.slug} post={post} href={postHref(primaryTask, post, primaryRoute)} />
            ))}
          </div>
        ) : null}

        <div className="mt-10 text-center sm:hidden">
          <Link href={primaryRoute} className="inline-flex items-center gap-2 rounded-full border border-[var(--editable-border)] bg-[var(--slot4-surface-bg)] px-6 py-3 text-sm font-semibold text-[var(--slot4-page-text)] transition hover:border-[var(--slot4-accent)]/40 hover:text-[var(--slot4-accent)]">
            Show more <ChevronRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}

/* =================== TIME-BASED COLLECTIONS =================== */
function TimeCard({ post, href, variant }: { post: SitePost; href: string; variant: 'image-first' | 'editorial' }) {
  const category = categoryOf(post)
  const image = getEditablePostImage(post)

  if (variant === 'editorial') {
    return (
      <Link href={href} className="group flex items-start gap-4 rounded-2xl border border-[var(--editable-border)] bg-[var(--slot4-surface-bg)] p-4 transition duration-300 hover:border-[var(--slot4-accent)]/20">
        <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-[var(--slot4-media-bg)]">
          <img src={image} alt={post.title} className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
        </div>
        <div className="min-w-0">
          {category ? <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--slot4-accent)]">{category}</span> : null}
          <h3 className="mt-1 line-clamp-2 text-sm font-bold leading-snug text-[var(--slot4-page-text)] group-hover:text-[var(--slot4-accent)]">{post.title}</h3>
          <p className="mt-1 line-clamp-1 text-xs text-[var(--slot4-muted-text)]">{getExcerpt(post, 70)}</p>
        </div>
      </Link>
    )
  }

  return (
    <Link href={href} className="group flex flex-col overflow-hidden rounded-2xl border border-[var(--editable-border)] bg-[var(--slot4-surface-bg)] transition duration-300 hover:-translate-y-1 hover:border-[var(--slot4-accent)]/20 hover:shadow-[0_12px_40px_rgba(45,212,191,0.06)]">
      <div className="relative aspect-[16/10] overflow-hidden bg-[var(--slot4-media-bg)]">
        <img src={image} alt={post.title} className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]" loading="lazy" />
        {category ? (
          <span className="absolute left-3 top-3 rounded-full bg-[var(--slot4-dark-bg)]/80 px-3 py-1 text-[10px] font-semibold text-[var(--slot4-accent)] backdrop-blur-sm">{category}</span>
        ) : null}
      </div>
      <div className="flex flex-1 flex-col p-4">
        <h3 className="line-clamp-2 text-sm font-bold leading-snug text-[var(--slot4-page-text)] group-hover:text-[var(--slot4-accent)]">{post.title}</h3>
        <p className="mt-1.5 line-clamp-2 flex-1 text-xs leading-5 text-[var(--slot4-muted-text)]">{getExcerpt(post, 90)}</p>
      </div>
    </Link>
  )
}

const sectionCopy: Record<string, { eyebrow: string; title: string }> = {
  spotlight: { eyebrow: 'This week', title: 'Fresh additions' },
  browse: { eyebrow: 'Trending', title: 'Popular this month' },
  index: { eyebrow: 'Archive', title: 'Worth exploring' },
}

export function EditableTimeCollections({ primaryTask, primaryRoute, posts, timeSections }: HomeSectionProps) {
  const sections =
    timeSections.length > 0
      ? timeSections
      : ([
          { key: 'spotlight', posts: posts.slice(0, 8), href: primaryRoute },
          { key: 'browse', posts: posts.slice(8, 16), href: primaryRoute },
          { key: 'index', posts: posts.slice(16, 24), href: primaryRoute },
        ] as Pick<HomeTimeSection, 'key' | 'posts' | 'href'>[])

  const visible = sections.filter((s) => s.posts.length)
  if (!visible.length) return null

  return (
    <>
      {visible.map((section, idx) => {
        const copy = sectionCopy[section.key] || { eyebrow: 'Discover', title: 'More to explore' }
        const useEditorial = idx % 2 === 1
        return (
          <section key={section.key} className="border-t border-[var(--editable-border)]">
            <div className={`py-14 sm:py-18 ${container}`}>
              <div className="flex items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--slot4-accent)]">{copy.eyebrow}</p>
                  <h2 className="editable-display mt-2 text-2xl font-bold tracking-[-0.01em] sm:text-3xl">{copy.title}</h2>
                </div>
                <Link href={section.href || primaryRoute} className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-[var(--slot4-accent)] hover:underline">
                  See all <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
              <div className={`mt-8 grid gap-4 ${useEditorial ? 'sm:grid-cols-2 lg:grid-cols-3' : 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4'}`}>
                {section.posts.slice(0, 8).map((post) => (
                  <TimeCard key={post.id || post.slug} post={post} href={postHref(primaryTask, post, primaryRoute)} variant={useEditorial ? 'editorial' : 'image-first'} />
                ))}
              </div>
            </div>
          </section>
        )
      })}
    </>
  )
}

/* ============================== CTA ============================== */
export function EditableHomeCta() {
  return (
    <section id="get-app" className="scroll-mt-24 border-t border-[var(--editable-border)]">
      <div className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(45,212,191,0.06),transparent_70%)]" />
        <div className={`relative flex flex-col items-center gap-6 py-20 text-center sm:py-28 ${container}`}>
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--slot4-accent)]/20 bg-[var(--slot4-accent)]/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--slot4-accent)]">
            {pagesContent.home.cta.badge}
          </div>
          <h2 className="editable-display max-w-2xl text-3xl font-bold tracking-[-0.02em] sm:text-4xl lg:text-5xl">
            {pagesContent.home.cta.title}
          </h2>
          <p className="max-w-xl text-lg text-[var(--slot4-muted-text)]">
            {pagesContent.home.cta.description}
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/create" className="inline-flex items-center gap-2 rounded-full bg-[var(--slot4-accent)] px-7 py-3.5 text-sm font-bold text-[var(--slot4-on-accent)] transition hover:brightness-110">
              {pagesContent.home.cta.primaryCta?.label || 'Get started'} <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/contact" className="inline-flex items-center gap-2 rounded-full border border-[var(--editable-border)] px-7 py-3.5 text-sm font-bold text-[var(--slot4-page-text)] transition hover:border-[var(--slot4-accent)]/40 hover:text-[var(--slot4-accent)]">
              {pagesContent.home.cta.secondaryCta?.label || 'Contact us'}
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
