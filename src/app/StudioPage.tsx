// Route `/studio` (hidden: linked from nowhere, noindex): turn lessons into carousel slides from the browser. It previews
// the share route's slides (src/app/SharePage.tsx) in same-origin iframes, so the slides are drawn by exactly the code the
// command-line export uses (scripts/social/export-post.mjs). Exports (src/app/studioExport.ts) go into one ZIP (slides,
// caption, carousel-engine markdown and its pictures) or one print sheet (Print or save as PDF), for one lesson or for
// every lesson of several units at once. Lessons past the free ones follow the guest gate, like /share itself.
import { useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { findableCourses, getCourse } from '../content/courses'
import type { Localized } from '../content/types'
import { DEFAULT_TRAIL } from '../domain/profile'
import { useTrail } from '../state/useTrail'
import { ListGroup, ListPicker, ListSwitch } from '../components/SettingsList'
import { Button, Icon, ProgressBar } from '../components/ui'
import type { ParseKeys } from 'i18next'
import i18n from '../i18n'
import { studioAr, studioEn } from '../i18n/locales/studio'
import {
  INSTAGRAM_MAX,
  draftNote,
  exportLessons,
  exportZip,
  shareUrl,
  slideFileName,
  slidePng,
  slideRoot,
  slugOf,
  type ExportLesson,
  type ExportOptions,
  type GuideName,
  type Lang,
  type Progress,
} from './studioExport'
import styles from './StudioPage.module.css'

// The studio's own strings, added to i18next only here (they stay out of the first screen's download). A language's
// strings are added once that language is loaded: adding Arabic earlier would stop i18next loading the main Arabic file.
const STRINGS: Record<string, Record<string, string>> = { en: studioEn, ar: studioAr }
function addStudioStrings(lng: string) {
  if (STRINGS[lng] && !i18n.exists('studio_title', { lng, fallbackLng: false })) i18n.addResourceBundle(lng, 'translation', STRINGS[lng], true, false)
}
addStudioStrings('en')
i18n.on('languageChanged', addStudioStrings)
// Plural keys are written with their _one / _other endings in studio.ts
type StudioKey =
  | keyof typeof studioEn
  | 'studio_download_all'
  | 'studio_assets'
  | 'studio_saved'
  | 'studio_slides'
  | 'studio_unit_lessons'
  | 'studio_batch_zip'
  | 'studio_zip_saved'
  | 'studio_print_open'
  | 'studio_gated'

/** Save `blob` as a file called `name` (a link in the page, clicked, then removed). */
function save(blob: Blob, name: string) {
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = name
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 2000)
}

/** A text in the slides' language (the studio's own screen may be in the other one). */
const inLang = (text: Localized, lang: Lang) => (lang === 'ar' ? (text.ar ?? text.en) : text.en)

export function StudioPage() {
  const { t: tr, i18n: i } = useTranslation()
  addStudioStrings(i.language)
  const t = (key: StudioKey, options?: Record<string, unknown>) => tr(key as ParseKeys, options) as string
  const ui = (text: Localized) => (i.language === 'ar' ? (text.ar ?? text.en) : text.en)
  const [search, setSearch] = useSearchParams()

  // The choice lives in the URL, so a set-up can be bookmarked
  const courseId = getCourse(search.get('course') ?? '') ? search.get('course')! : DEFAULT_TRAIL
  const { course, chapters, loaded } = useTrail(courseId)
  const chapter = chapters.find((c) => c.id === search.get('module')) ?? chapters[0]
  const lesson = chapter?.lessons.find((l) => l.id === search.get('lesson')) ?? chapter?.lessons[0]
  const lang: Lang = search.get('lang') === 'ar' ? 'ar' : 'en'
  const guide: GuideName = search.get('guide') === 'saud' || search.get('guide') === 'sara' ? (search.get('guide') as GuideName) : lang === 'ar' ? 'saud' : 'sara'
  const quiz = search.get('quiz') === '1'
  const opts: ExportOptions = { lang, guide, quiz }
  const units = new Set((search.get('units') ?? '').split(',').filter((id) => chapters.some((c) => c.id === id)))
  const set = (patch: Record<string, string | null>) =>
    setSearch((s) => {
      const next = new URLSearchParams(s)
      for (const [k, v] of Object.entries(patch)) {
        if (v === null || v === '') next.delete(k)
        else next.set(k, v)
      }
      return next
    }, { replace: true })
  const setUnits = (ids: string[]) => set({ units: chapters.filter((c) => ids.includes(c.id)).map((c) => c.id).join(',') || null })

  // Studio pages are tools, not search results
  useEffect(() => {
    const meta = document.createElement('meta')
    meta.name = 'robots'
    meta.content = 'noindex'
    document.head.appendChild(meta)
    return () => meta.remove()
  }, [])

  const key = chapter && lesson ? `${courseId}/${chapter.id}/${lesson.id}` : ''
  const current: ExportLesson | null =
    chapter && lesson
      ? { courseId, moduleId: chapter.id, lessonId: lesson.id, unit: chapters.indexOf(chapter) + 1, lesson: chapter.lessons.indexOf(lesson) + 1, title: inLang(lesson.title, lang) }
      : null
  const slug = current ? slugOf(current, lang) : ''
  const preview = `${key}|${lang}|${guide}|${quiz}`

  // ---- The one-lesson preview: the first slide says how many there are, and holds the caption and the markdown ----
  const [count, setCount] = useState(0)
  const [gated, setGated] = useState(false)
  const [overflow, setOverflow] = useState<number[]>([])
  const [caption, setCaption] = useState('')
  const [engine, setEngine] = useState<{ markdown: string; assets: { from: string; to: string }[] } | null>(null)
  const frames = useRef<(HTMLIFrameElement | null)[]>([])
  const shown = useRef(preview)
  shown.current = preview

  // A new choice starts over
  useEffect(() => {
    setCount(0)
    setGated(false)
    setOverflow([])
    setCaption('')
    setEngine(null)
  }, [preview])

  async function firstLoaded(frame: HTMLIFrameElement) {
    const was = preview
    try {
      const root = await slideRoot(frame)
      if (shown.current !== was) return // the choice changed while it loaded
      if (root === 'gate') return setGated(true)
      setCount(Number(root.dataset.slideCount))
      if (root.dataset.overflow === 'true') setOverflow((o) => (o.includes(1) ? o : [1, ...o]))
      const doc = frame.contentDocument!
      setCaption(`${draftNote(lang)}\n\n${doc.getElementById('share-caption')?.textContent ?? ''}`)
      const pre = doc.getElementById('share-carousel')
      if (pre) setEngine({ markdown: pre.textContent ?? '', assets: JSON.parse(pre.dataset.assets ?? '[]') })
    } catch {
      if (shown.current === was) setNote(t('studio_failed'))
    }
  }

  async function slideLoaded(n: number, frame: HTMLIFrameElement) {
    const was = preview
    const root = await slideRoot(frame).catch(() => null)
    if (shown.current === was && root && root !== 'gate' && root.dataset.overflow === 'true') setOverflow((o) => (o.includes(n) ? o : [...o, n].sort((a, b) => a - b)))
  }

  // ---- Exports: one at a time, for one lesson or many ----
  const [busy, setBusy] = useState<null | 'one' | 'batch'>(null)
  const [progress, setProgress] = useState<Progress | null>(null)
  const [note, setNote] = useState('')
  const [batchNote, setBatchNote] = useState('')
  const [batchWarn, setBatchWarn] = useState<string[]>([])
  const stop = useRef<AbortController | null>(null)
  const [printUrls, setPrintUrls] = useState<string[]>([])

  useEffect(() => setNote(''), [preview])

  /** One slide of the preview, saved as a PNG on its own. */
  async function downloadSlide(n: number) {
    setBusy('one')
    setNote('')
    try {
      const frame = frames.current[n - 1]
      const root = frame && (await slideRoot(frame))
      if (!root || root === 'gate') throw new Error('no slide')
      save(await slidePng(root), slideFileName(slug, n))
      setNote(t('studio_saved', { count: 1 }))
    } catch {
      setNote(t('studio_failed'))
    } finally {
      setBusy(null)
    }
  }

  /** Every slide of `lessons`, then a ZIP or the print sheet. */
  async function run(scope: 'one' | 'batch', lessons: ExportLesson[], to: 'zip' | 'print') {
    const say = scope === 'one' ? setNote : setBatchNote
    setBusy(scope)
    say('')
    if (scope === 'batch') setBatchWarn([])
    setProgress(null)
    const abort = new AbortController()
    stop.current = abort
    try {
      const result = await exportLessons(lessons, opts, { onProgress: setProgress, signal: abort.signal })
      if (result.stopped) return say(t('studio_stopped'))
      const slides = result.done.reduce((n, r) => n + r.slides.length, 0)
      const warn: string[] = []
      if (result.gated.length) warn.push(t('studio_gated', { count: result.gated.length }))
      const tight = result.done.flatMap((r) => r.overflow.map((n) => (lessons.length === 1 ? String(n) : `${r.lesson.title} ${n}`)))
      if (tight.length) warn.push(t('studio_overflow_list', { list: tight.join(lang === 'ar' && i.language === 'ar' ? '، ' : ', ') }))
      if (scope === 'batch') setBatchWarn(warn)
      if (!slides) return say(warn.length ? '' : t('studio_failed'))
      if (to === 'zip') {
        const name = lessons.length === 1 ? `${slug}.zip` : `zubda-${courseId}-${lessons.length}-lessons.${lang}.zip`
        save(await exportZip(result.done), name)
        say(t('studio_zip_saved', { count: slides }))
      } else {
        setPrintUrls(result.done.flatMap((r) => r.slides.map((b) => URL.createObjectURL(b))))
        say(t('studio_print_open', { count: slides }))
      }
    } catch {
      say(t('studio_failed'))
    } finally {
      stop.current = null
      setBusy(null)
      setProgress(null)
    }
  }

  // The print sheet: once its pictures are decoded, open the print window; clear it afterwards
  const sheet = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!printUrls.length) return
    let live = true
    const imgs = [...(sheet.current?.querySelectorAll('img') ?? [])]
    void Promise.all(imgs.map((img) => img.decode().catch(() => undefined))).then(() => {
      if (!live) return
      window.print() // returns when the print window closes (or at once, where printing is not blocking)
      setTimeout(() => live && setPrintUrls([]), 1000)
    })
    return () => {
      live = false
    }
  }, [printUrls])
  useEffect(() => () => printUrls.forEach((u) => URL.revokeObjectURL(u)), [printUrls])

  async function copyCaption() {
    try {
      await navigator.clipboard.writeText(caption)
      setNote(t('studio_copied'))
    } catch {
      setNote(t('studio_failed'))
    }
  }

  const batchLessons: ExportLesson[] = chapters
    .map((c, ci) => ({ c, ci }))
    .filter(({ c }) => units.has(c.id))
    .flatMap(({ c, ci }) => c.lessons.map((l, li) => ({ courseId, moduleId: c.id, lessonId: l.id, unit: ci + 1, lesson: li + 1, title: inLang(l.title, lang) })))

  const slides = Array.from({ length: Math.max(1, count) }, (_, k) => k + 1)
  const cli = `node scripts/social/export-post.mjs ${key.replace(/\//g, ' ')} --lang ${lang} --guide ${guide}${quiz ? ' --quiz' : ''}`
  const progressLine = progress && (progress.slides ? t('studio_progress', { ...progress }) : t('studio_preparing'))
  const progressValue = progress ? progress.lesson - 1 + (progress.slides ? progress.slide / progress.slides : 0) : 0

  const progressBox = (scope: 'one' | 'batch') =>
    busy === scope && (
      <div className={styles.progress}>
        <ProgressBar value={progressValue} max={progress?.lessons ?? 1} label={progressLine || t('studio_preparing')} />
        <p className={styles.note} aria-live="polite">
          {progressLine || t('studio_preparing')}
        </p>
        <Button size="sm" variant="secondary" onClick={() => stop.current?.abort()}>
          {t('studio_stop')}
        </Button>
      </div>
    )

  return (
    <div className={styles.page}>
      <div className={styles.screen}>
        <header className={styles.head}>
          <h1>{t('studio_title')}</h1>
          <p>{t('studio_sub')}</p>
        </header>

        <div className={styles.layout}>
          <div className={styles.controls}>
            <ListGroup title={t('studio_settings')}>
              {findableCourses.length > 1 && (
                <ListPicker
                  icon="book"
                  label={t('studio_course')}
                  value={ui(course.title)}
                  options={findableCourses.map((c) => ({ key: c.id, label: ui(c.title), selected: c.id === courseId, onSelect: () => set({ course: c.id, module: null, lesson: null, units: null }) }))}
                />
              )}
              <ListPicker
                icon="globe"
                label={t('studio_lang')}
                value={lang === 'ar' ? 'العربية' : 'English'}
                options={(['en', 'ar'] as Lang[]).map((l) => ({
                  key: l,
                  label: <span lang={l}>{l === 'ar' ? 'العربية' : 'English'}</span>,
                  selected: l === lang,
                  onSelect: () => set({ lang: l, guide: null }),
                }))}
              />
              <ListPicker
                icon="user"
                label={t('studio_guide')}
                value={t(guide === 'saud' ? 'studio_guide_saud' : 'studio_guide_sara')}
                options={(['sara', 'saud'] as GuideName[]).map((g) => ({ key: g, label: t(g === 'saud' ? 'studio_guide_saud' : 'studio_guide_sara'), selected: g === guide, onSelect: () => set({ guide: g }) }))}
              />
              <ListSwitch icon="help" label={t('studio_quiz')} note={t('studio_quiz_note')} checked={quiz} onChange={(on) => set({ quiz: on ? '1' : null })} />
            </ListGroup>

            {/* One lesson: previewed on the right */}
            <ListGroup title={t('studio_single')}>
              {loaded && chapter && (
                <ListPicker
                  icon="flag"
                  label={t('studio_unit')}
                  value={ui(chapter.title)}
                  options={chapters.map((c, ci) => ({ key: c.id, label: `${ci + 1}. ${ui(c.title)}`, selected: c.id === chapter.id, onSelect: () => set({ module: c.id, lesson: null }) }))}
                />
              )}
              {loaded && chapter && lesson && (
                <ListPicker
                  icon="sprout"
                  label={t('studio_lesson')}
                  value={ui(lesson.title)}
                  options={chapter.lessons.map((l, li) => ({ key: l.id, label: `${li + 1}. ${ui(l.title)}`, selected: l.id === lesson.id, onSelect: () => set({ lesson: l.id }) }))}
                />
              )}
            </ListGroup>

            {gated ? (
              <p className={styles.warn} role="status">
                <Icon name="lock" size={18} /> {t('studio_gate')}
              </p>
            ) : (
              <div className={styles.actions}>
                <Button disabled={!count || !!busy || !current} onClick={() => current && run('one', [current], 'zip')}>
                  {t('studio_download_all', { count })}
                </Button>
                <Button variant="secondary" disabled={!count || !!busy || !current} onClick={() => current && run('one', [current], 'print')}>
                  {t('studio_print')}
                </Button>
                <Button variant="secondary" disabled={!caption} onClick={copyCaption}>
                  {t('studio_copy_caption')}
                </Button>
                <Button variant="secondary" disabled={!engine} onClick={() => engine && save(new Blob([engine.markdown], { type: 'text/markdown' }), `${slug}.md`)}>
                  {t('studio_markdown')}
                </Button>
                {engine && engine.assets.length > 0 && (
                  <details className={styles.assets}>
                    <summary>{t('studio_assets', { count: engine.assets.length })}</summary>
                    <ul>
                      {engine.assets.map((a) => (
                        <li key={a.from}>
                          <a href={`${import.meta.env.BASE_URL}${a.from}`} download={a.to}>
                            {a.to}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </details>
                )}
                {progressBox('one')}
                <p className={styles.note} role="status" aria-live="polite">
                  {note}
                </p>
              </div>
            )}

            {count > INSTAGRAM_MAX && (
              <p className={styles.warn}>
                <Icon name="alert" size={18} /> {t('studio_too_long', { max: INSTAGRAM_MAX })}
              </p>
            )}
            {overflow.map((n) => (
              <p key={n} className={styles.warn}>
                <Icon name="alert" size={18} /> {t('studio_overflow', { n })}
              </p>
            ))}

            {/* Several units: every lesson of the units picked, in one ZIP or one print sheet */}
            <ListGroup title={t('studio_batch')}>
              {loaded &&
                chapters.map((c, ci) => (
                  <ListSwitch
                    key={c.id}
                    icon="flag"
                    label={`${t('studio_unit_n', { n: ci + 1 })} · ${ui(c.title)}`}
                    note={t('studio_unit_lessons', { count: c.lessons.length })}
                    checked={units.has(c.id)}
                    disabled={!!busy}
                    onChange={(on) => setUnits(on ? [...units, c.id] : [...units].filter((id) => id !== c.id))}
                  />
                ))}
            </ListGroup>
            <div className={styles.actions}>
              <p className={styles.sub}>{t('studio_batch_sub')}</p>
              <div className={styles.row}>
                <Button size="sm" variant="secondary" disabled={!!busy || units.size === chapters.length} onClick={() => setUnits(chapters.map((c) => c.id))}>
                  {t('studio_select_all')}
                </Button>
                <Button size="sm" variant="secondary" disabled={!!busy || !units.size} onClick={() => setUnits([])}>
                  {t('studio_select_none')}
                </Button>
              </div>
              <Button disabled={!batchLessons.length || !!busy} onClick={() => run('batch', batchLessons, 'zip')}>
                {batchLessons.length ? t('studio_batch_zip', { count: batchLessons.length }) : t('studio_pick_units')}
              </Button>
              <Button variant="secondary" disabled={!batchLessons.length || !!busy} onClick={() => run('batch', batchLessons, 'print')}>
                {t('studio_print')}
              </Button>
              <p className={styles.sub}>{t('studio_print_note')}</p>
              {progressBox('batch')}
              <p className={styles.note} role="status" aria-live="polite">
                {batchNote}
              </p>
              {batchWarn.map((w) => (
                <p key={w} className={styles.warn}>
                  <Icon name="alert" size={18} /> {w}
                </p>
              ))}
            </div>

            <details className={styles.cli}>
              <summary>{t('studio_cli')}</summary>
              <code dir="ltr">{cli}</code>
            </details>
          </div>

          {/* The slides, drawn by the share route itself, shown at a quarter of their size; later ones load as they scroll in */}
          {key && current && (
            <ol className={styles.grid} aria-label={t('studio_slides', { count })} dir="ltr">
              {slides.map((n) => (
                <li key={`${preview}-${n}`} className={styles.tile}>
                  <div className={styles.frame}>
                    <iframe
                      ref={(el) => {
                        frames.current[n - 1] = el
                      }}
                      title={t('studio_slide_n', { n })}
                      src={shareUrl(current, n, opts)}
                      loading={n > 4 ? 'lazy' : undefined}
                      tabIndex={-1}
                      onLoad={(e) => (n === 1 ? firstLoaded(e.currentTarget) : slideLoaded(n, e.currentTarget))}
                    />
                  </div>
                  {count > 0 && (
                    <Button size="sm" variant="secondary" disabled={!!busy} onClick={() => downloadSlide(n)}>
                      {t('studio_download_slide', { n })}
                    </Button>
                  )}
                </li>
              ))}
            </ol>
          )}
        </div>
      </div>

      {/* What the print window shows: only the slides, one per page */}
      {printUrls.length > 0 && (
        <div ref={sheet} className={styles.printSheet}>
          {printUrls.map((u, k) => (
            <img key={u} src={u} alt={t('studio_slide_n', { n: k + 1 })} />
          ))}
        </div>
      )}
    </div>
  )
}
