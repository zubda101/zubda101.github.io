import { describe, expect, it } from 'vitest'
import { courses, loadModule } from '../src/content/courses'
import type { Module } from '../src/content/types'
import { lessonsFor, MAX_CARDS, readTo, runFits, type CardStep } from '../src/domain/lessons'
import { isActivity } from '../src/domain/activities'

async function allModules() {
  const mods: Module[] = []
  for (const course of courses) for (const load of Object.values(course.loaders)) mods.push(await load())
  return mods
}

describe('roadmap lessons (every module)', () => {
  it('asks every question exactly once, after content of the same lesson', async () => {
    for (const mod of await allModules()) {
      const asked: string[] = []
      for (const lesson of lessonsFor(mod, { practice: true })) {
        let shown = 0
        for (const step of lesson.steps) {
          if (step.kind === 'content') shown++
          else {
            expect(shown, `${mod.id}/${lesson.id}: ${step.question.id} asked before any card`).toBeGreaterThan(0)
            asked.push(step.question.id)
          }
        }
      }
      expect(asked.sort(), mod.id).toEqual(mod.questions.map((q) => q.id).sort())
    }
  })

  it('keeps lessons short, with unique ids, one per section part', async () => {
    for (const mod of await allModules()) {
      const lessons = lessonsFor(mod, { practice: true })
      const ids = lessons.map((l) => l.id)
      expect(new Set(ids).size, `${mod.id}: duplicate lesson ids`).toBe(ids.length)
      for (const lesson of lessons) {
        const cards = lesson.steps.filter((s) => s.kind === 'content')
        expect(cards.length, `${mod.id}/${lesson.id}`).toBeGreaterThan(0)
        expect(cards.length, `${mod.id}/${lesson.id}`).toBeLessThanOrEqual(MAX_CARDS)
        expect(lesson.part).toBeLessThanOrEqual(lesson.parts)
      }
      expect(new Set(lessons.map((l) => l.sectionId)).size).toBe(mod.sections.length)
    }
  })

  it('opens each section with its heading, and later parts with its label', async () => {
    for (const mod of await allModules()) {
      for (const lesson of lessonsFor(mod, { practice: true })) {
        const section = mod.sections.find((s) => s.id === lesson.sectionId)!
        const first = lesson.steps[0]
        expect(first.kind).toBe('content')
        if (first.kind !== 'content') continue
        expect(first.heading?.label).toEqual(section.sectionLabel)
        expect(first.heading?.html, `${mod.id}/${lesson.id}`).toEqual(lesson.part === 1 ? section.headingHtml : undefined)
      }
    }
  })

  it('cuts content into cards without losing Arabic', async () => {
    for (const mod of await allModules()) {
      for (const lesson of lessonsFor(mod, { practice: true })) {
        for (const step of lesson.steps) {
          if (step.kind !== 'content') continue
          for (const b of step.blocks) if (b.type === 'html') expect(b.html.ar, `${mod.id}/${lesson.id}`).toBeTruthy()
        }
      }
    }
  })
})

describe('lesson time, recap and next lesson', () => {
  it('estimates at least a minute per lesson, more for longer ones', async () => {
    const { lessonMinutes } = await import('../src/domain/lessons')
    for (const mod of await allModules()) {
      for (const lesson of lessonsFor(mod, { practice: true })) expect(lessonMinutes(lesson), `${mod.id}/${lesson.id}`).toBeGreaterThanOrEqual(1)
    }
    const short = { id: 'a', sectionId: 's', part: 1, parts: 1, title: { en: '' }, steps: [{ kind: 'content' as const, sectionId: 's', blocks: [{ type: 'html' as const, html: { en: 'word '.repeat(150) } }] }] }
    const long = { ...short, steps: [{ ...short.steps[0], blocks: [{ type: 'html' as const, html: { en: 'word '.repeat(900) } }] }] }
    expect(lessonMinutes(short)).toBe(1)
    expect(lessonMinutes(long)).toBe(5)
  })

  it('recaps with the takeaways block if a lesson has one, else its bold terms (deduped, at most 6)', async () => {
    const { lessonRecap } = await import('../src/domain/lessons')
    const lesson = (blocks: import('../src/content/types').Block[]) => ({
      id: 'a', sectionId: 's', part: 1, parts: 1, title: { en: '' },
      steps: [{ kind: 'content' as const, sectionId: 's', blocks }],
    })
    const takeaways = { type: 'takeaways' as const, label: { en: 'K' }, items: [{ en: 'one', ar: 'واحد' }] }
    expect(lessonRecap(lesson([{ type: 'html', html: { en: '<strong>x</strong>' } }, takeaways]))).toEqual({ kind: 'takeaways', items: takeaways.items })
    const html = { en: '<p><strong>ATS</strong> and <strong>keywords</strong>, <strong>ATS</strong></p>', ar: '<p><strong>ATS</strong> و<strong>الكلمات</strong>، <strong>ATS</strong></p>' }
    expect(lessonRecap(lesson([{ type: 'html', html }]))).toEqual({
      kind: 'terms',
      items: [{ en: 'ATS', ar: 'ATS' }, { en: 'keywords', ar: 'الكلمات' }],
    })
    expect(lessonRecap(lesson([{ type: 'html', html: { en: '<p>plain</p>' } }]))).toBeNull()
  })

  it('continues a course in the chapter already started, else the first unfinished one', async () => {
    const { nextInCourse, lessonKey } = await import('../src/domain/lessons')
    const mods = (await allModules()).filter((w) => w.courseId === 'tech-interview')
    expect(nextInCourse('tech-interview', mods, [])).toMatchObject({ mod: { id: 'resume' }, lesson: { id: 'overview' } })
    const started = [lessonKey('tech-interview', 'dsa', 'approach')]
    expect(nextInCourse('tech-interview', mods, started)).toMatchObject({ mod: { id: 'dsa' }, lesson: { id: 'big-o' } })
    const all = mods.flatMap((w) => lessonsFor(w).map((l) => lessonKey('tech-interview', w.id, l.id)))
    expect(nextInCourse('tech-interview', mods, all)).toBeNull()
  })
})

describe('fixed lesson ids', () => {
  // Paragraphs long enough (40 words) that short-card merging leaves one card each
  const filler = ' word'.repeat(38)
  const para = (n: number) => ({ type: 'html' as const, html: { en: `<p>Card ${n}${filler}</p>`, ar: `<p>بطاقة ${n}${filler}</p>` } })
  const mod = (lessonIds?: string[]): Module =>
    ({
      id: 'm',
      courseId: 'c',
      cover: { kicker: { en: '', ar: '' }, titleHtml: { en: '', ar: '' } },
      questions: [],
      sections: [
        {
          id: 's',
          navLabel: { en: 'S', ar: 'س' },
          sectionLabel: { en: 'S', ar: 'س' },
          headingHtml: { en: '<h2>S</h2>', ar: '<h2>س</h2>' },
          blocks: [1, 2, 3, 4, 5].map(para),
          ...(lessonIds ? { lessonIds } : {}),
        },
      ],
    }) as unknown as Module

  it('use the author ids and share the cards out between them', () => {
    const lessons = lessonsFor(mod(['intro', 'deeper']))
    expect(lessons.map((l) => l.id)).toEqual(['intro', 'deeper'])
    expect(lessons.map((l) => l.steps.length)).toEqual([3, 2])
  })

  it('keep the ids when the text grows (no split, no reset)', () => {
    expect(lessonsFor(mod(['only'])).map((l) => l.id)).toEqual(['only'])
    expect(lessonsFor(mod()).map((l) => l.id)).toEqual(['s'])
  })
})

describe('readTo (a lesson read as one page on a laptop)', () => {
  const text = (): CardStep => ({ kind: 'content', sectionId: 's', blocks: [{ type: 'html', html: { en: '<p>x</p>', ar: '<p>x</p>' } }] })
  const act = (): CardStep => ({ kind: 'content', sectionId: 's', blocks: [{ type: 'myth', statement: { en: 'm', ar: 'm' }, fact: false, explain: { en: 'e', ar: 'e' } }] })
  const ask = (): CardStep => ({ kind: 'question', sectionId: 's', question: { id: 'x-q001', moduleId: 'm', topic: 't', prompt: { en: 'p', ar: 'p' }, options: [], answer: 0 } })

  it('reads on through plain text and stops on the step before a question', () => {
    expect(readTo([text(), text(), text(), ask(), ask()], 0)).toBe(2)
  })
  it('stops at an activity, which is shown and then waits', () => {
    expect(readTo([text(), act(), text(), ask()], 0)).toBe(1)
    expect(readTo([text(), act(), text(), ask()], 2)).toBe(2)
  })
  it('stays on a question, and never runs past the last step', () => {
    expect(readTo([text(), ask(), ask()], 1)).toBe(1)
    expect(readTo([text(), text()], 0)).toBe(1)
    expect(readTo([text()], 5)).toBe(0)
  })
})

describe('runFits (resuming a lesson where it was left)', () => {
  const text = (): CardStep => ({ kind: 'content', sectionId: 's', blocks: [{ type: 'html', html: { en: '<p>x</p>', ar: '<p>x</p>' } }] })
  const ask = (): CardStep => ({ kind: 'question', sectionId: 's', question: { id: 'x-q001', moduleId: 'm', topic: 't', prompt: { en: 'p', ar: 'p' }, options: [], answer: 0 } })
  const answer = { first: true, selected: 0, settled: true }

  it('resumes when the step and every answer still fit the steps', () => {
    expect(runFits([text(), ask(), text()], { index: 2, answers: { 1: answer } })).toBe(true)
  })
  it('starts over when the lesson was cut differently since', () => {
    expect(runFits([text(), ask()], { index: 2, answers: {} })).toBe(false)
    expect(runFits([text(), text(), ask()], { index: 1, answers: { 1: answer } })).toBe(false)
  })
})

describe('reading lessons (one page, e.g. an Investing chapter)', () => {
  it('end a step at each activity, so the text after a guess shows once it is answered', async () => {
    const mod = await loadModule('investing', 'basics')
    const chapter = lessonsFor(mod).find((l) => l.id === 'why')!
    const withActivity = chapter.steps.filter((s) => s.kind === 'content' && s.blocks.some(isActivity))
    expect(withActivity.length).toBeGreaterThan(1)
    for (const s of withActivity) if (s.kind === 'content') expect(isActivity(s.blocks.at(-1)!)).toBe(true)
  })

  it('leave the practice lessons out while the simulator is off', async () => {
    const mod = await loadModule('investing', 'basics')
    expect(lessonsFor(mod, { practice: false }).map((l) => l.id)).toEqual(['why', 'risk-return'])
    expect(lessonsFor(mod, { practice: true }).map((l) => l.id)).toEqual(['why', 'risk-return', 'practice-first-buy'])
  })
})
