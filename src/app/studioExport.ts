// The studio's batch export (src/app/StudioPage.tsx): every slide of one or many lessons drawn by the share route
// (src/app/SharePage.tsx) in one hidden, same-origin iframe, turned into a 1080×1350 PNG with html-to-image, plus each
// lesson's caption, carousel-engine markdown and its pictures. The iframe loads the app once; after that it moves from
// slide to slide through the router (history + popstate), which is much faster than reloading the page per slide.
// The results go into one ZIP (src/domain/zip.ts) or a print sheet, never dozens of separate downloads.
import { zip, type ZipEntry } from '../domain/zip'

export const SLIDE_W = 1080
export const SLIDE_H = 1350
/** Most slides Instagram takes in one carousel post. */
export const INSTAGRAM_MAX = 20

export type Lang = 'en' | 'ar'
export type GuideName = 'saud' | 'sara'

export interface ExportOptions {
  lang: Lang
  guide: GuideName
  quiz: boolean
}

/** One lesson to export, with where it sits in its course (for folder names). */
export interface ExportLesson {
  courseId: string
  moduleId: string
  lessonId: string
  /** 1-based unit and lesson number, as on the course path */
  unit: number
  lesson: number
  /** The lesson's title in the slides' language (for messages) */
  title: string
}

export interface LessonResult {
  lesson: ExportLesson
  slug: string
  slides: Blob[]
  caption: string
  markdown: string
  assets: { from: string; to: string }[]
  /** Slides whose text did not fit even at the smallest size (1-based) */
  overflow: number[]
}

export interface ExportResult {
  done: LessonResult[]
  /** Lessons behind the sign-up gate (only when accounts are on and nobody is signed in) */
  gated: ExportLesson[]
  stopped: boolean
}

export interface Progress {
  lesson: number
  lessons: number
  slide: number
  slides: number
}

const base = () => import.meta.env.BASE_URL
export const slugOf = (l: Pick<ExportLesson, 'courseId' | 'moduleId' | 'lessonId'>, lang: Lang) => `zubda-${l.courseId}-${l.moduleId}-${l.lessonId}.${lang}`
export const slideFileName = (slug: string, n: number) => `${slug}-${String(n).padStart(2, '0')}.png`
export const shareUrl = (l: Pick<ExportLesson, 'courseId' | 'moduleId' | 'lessonId'>, n: number, o: ExportOptions) =>
  `${base()}share/${l.courseId}/${l.moduleId}/${l.lessonId}?slide=${n}&lang=${o.lang}&guide=${o.guide}${o.quiz ? '&quiz=1' : ''}`

export const draftNote = (lang: Lang) => (lang === 'ar' ? '[مسودة: راجِعها وعدّلها قبل النشر]' : '[DRAFT: review and edit before posting]')

const pause = (ms: number) => new Promise((r) => setTimeout(r, ms))

/** The slide root inside a share iframe, once drawn and fitted; 'gate' when the lesson is behind the sign-up gate.
 *  With `want`, only that lesson's slide counts (the iframe may still show the one before). */
export async function slideRoot(frame: HTMLIFrameElement, want?: { lesson: string; slide: number }, timeout = 20_000): Promise<HTMLElement | 'gate'> {
  const start = Date.now()
  for (;;) {
    const doc = frame.contentDocument
    const root = doc?.querySelector<HTMLElement>('[data-slide-count][data-ready]')
    if (root && (!want || (root.dataset.lesson === want.lesson && root.dataset.slide === String(want.slide)))) {
      await doc!.fonts.ready
      return root
    }
    // The share route shows the sign-up gate instead of the slide for a lesson a guest can't open
    if (doc?.querySelector('a[href$="/signup"]') && !doc.querySelector('[data-slide-count]')) return 'gate'
    if (Date.now() - start > timeout) throw new Error('slide did not load')
    await pause(60)
  }
}

/** Open `url` in the iframe: through its router when the app is already loaded there (fast), else by loading it. */
async function open(frame: HTMLIFrameElement, url: string, want: { lesson: string; slide: number }): Promise<HTMLElement | 'gate'> {
  const win = frame.contentWindow
  const loaded = frame.dataset.app === 'ready' && win && frame.contentDocument?.readyState === 'complete'
  if (loaded) {
    try {
      win.history.replaceState({ usr: null, key: 'studio', idx: 0 }, '', url)
      win.dispatchEvent(new PopStateEvent('popstate', { state: win.history.state }))
      return await slideRoot(frame, want, 8_000)
    } catch {
      // Fall through to a full load
    }
  }
  await new Promise<void>((resolve) => {
    frame.addEventListener('load', () => resolve(), { once: true })
    frame.src = url
  })
  frame.dataset.app = 'ready'
  return slideRoot(frame, want)
}

/** A hidden iframe the size of one slide, laid out off-screen so it is measured and drawn like a real page. */
export function makeWorkerFrame(): HTMLIFrameElement {
  const frame = document.createElement('iframe')
  frame.setAttribute('aria-hidden', 'true')
  frame.tabIndex = -1
  frame.title = 'export'
  Object.assign(frame.style, { position: 'fixed', insetInlineStart: '-20000px', top: '0', width: `${SLIDE_W}px`, height: `${SLIDE_H}px`, border: '0', pointerEvents: 'none' })
  document.body.appendChild(frame)
  return frame
}

/** A drawn slide root as a 1080×1350 PNG. `fonts` is the embedded-font CSS, worked out once per batch (the slow part). */
export async function slidePng(root: HTMLElement, fonts?: { css?: string }): Promise<Blob> {
  const { toBlob, getFontEmbedCSS } = await import('html-to-image')
  if (fonts && fonts.css === undefined) fonts.css = await getFontEmbedCSS(root)
  const blob = await toBlob(root, { width: SLIDE_W, height: SLIDE_H, pixelRatio: 1, canvasWidth: SLIDE_W, canvasHeight: SLIDE_H, fontEmbedCSS: fonts?.css })
  if (!blob) throw new Error('empty picture')
  return blob
}

/** Every slide of `lessons`, one after another, in one hidden iframe. Stops between slides when `signal` aborts. */
export async function exportLessons(lessons: ExportLesson[], o: ExportOptions, { onProgress, signal }: { onProgress?: (p: Progress) => void; signal?: AbortSignal } = {}): Promise<ExportResult> {
  const frame = makeWorkerFrame()
  const fonts: { css?: string } = {}
  const result: ExportResult = { done: [], gated: [], stopped: false }
  try {
    for (const [i, lesson] of lessons.entries()) {
      if (signal?.aborted) return { ...result, stopped: true }
      const key = `${lesson.courseId}/${lesson.moduleId}/${lesson.lessonId}`
      onProgress?.({ lesson: i + 1, lessons: lessons.length, slide: 1, slides: 0 })
      const first = await open(frame, shareUrl(lesson, 1, o), { lesson: key, slide: 1 })
      if (first === 'gate') {
        result.gated.push(lesson)
        continue
      }
      // The first slide holds the count, the draft caption and the engine markdown
      const count = Number(first.dataset.slideCount)
      const doc = frame.contentDocument!
      const pre = doc.getElementById('share-carousel')
      const done: LessonResult = {
        lesson,
        slug: slugOf(lesson, o.lang),
        slides: [],
        caption: `${draftNote(o.lang)}\n\n${doc.getElementById('share-caption')?.textContent ?? ''}`,
        markdown: pre?.textContent ?? '',
        assets: JSON.parse(pre?.dataset.assets ?? '[]'),
        overflow: [],
      }
      for (let n = 1; n <= count; n++) {
        if (signal?.aborted) {
          result.done.push(done)
          return { ...result, stopped: true }
        }
        onProgress?.({ lesson: i + 1, lessons: lessons.length, slide: n, slides: count })
        const root = n === 1 ? first : await open(frame, shareUrl(lesson, n, o), { lesson: key, slide: n })
        if (root === 'gate') throw new Error('gated mid-lesson')
        if (root.dataset.overflow === 'true') done.overflow.push(n)
        done.slides.push(await slidePng(root, fonts))
      }
      result.done.push(done)
    }
    return result
  } finally {
    frame.remove()
  }
}

/** The pictures a lesson's engine markdown points to, fetched from the app's own files. */
async function assetFiles(assets: LessonResult['assets']): Promise<{ to: string; data: Uint8Array }[]> {
  const files = await Promise.all(
    assets.map(async (a) => {
      const res = await fetch(`${base()}${a.from}`)
      return res.ok ? { to: a.to, data: new Uint8Array(await res.arrayBuffer()) } : null
    }),
  )
  return files.flatMap((f) => (f ? [f] : []))
}

const two = (n: number) => String(n).padStart(2, '0')

/** One ZIP of everything exported: a folder per unit and per lesson, each with its slides, caption.txt, the engine
 *  markdown and its assets/ folder. One lesson alone goes at the top level, without the unit folders. */
export async function exportZip(done: LessonResult[]): Promise<Blob> {
  const text = new TextEncoder()
  const entries: ZipEntry[] = []
  for (const r of done) {
    const { lesson } = r
    const dir = done.length === 1 ? `${r.slug}/` : `${two(lesson.unit)}-${lesson.moduleId}/${two(lesson.lesson)}-${lesson.lessonId}/`
    for (const [k, png] of r.slides.entries()) entries.push({ name: `${dir}${slideFileName(r.slug, k + 1)}`, data: new Uint8Array(await png.arrayBuffer()) })
    entries.push({ name: `${dir}caption.txt`, data: text.encode(r.caption) })
    if (r.markdown) entries.push({ name: `${dir}${r.slug}.md`, data: text.encode(r.markdown) })
    for (const a of await assetFiles(r.assets)) entries.push({ name: `${dir}assets/${a.to}`, data: a.data })
  }
  return new Blob([zip(entries) as BlobPart], { type: 'application/zip' })
}
