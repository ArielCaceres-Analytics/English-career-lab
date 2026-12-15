import { describe, expect, it } from 'vitest'
import { LEVELS, levelOf, MODULES, RULES, TOPIC_ORDER, TRACKS, confirmationAvailable, modulesOf, topicProgress, topicState, trackSummary } from '../src/lib/course'
import { matches } from '../src/lib/normalize'
import { dialogues, readings, speakingTasks, writingTasks } from '../src/content'
import type { Attempt, Profile } from '../src/types'

const grammar = MODULES.find((m) => m.id === 'grammar')!
const profile = (topics: Profile['topics'] = {}): Profile => ({ startDate: '2026-12-01', newWordsPerDay: 15, rate: 0.9, lessons: {}, weekends: {}, introducedWords: 0, topics })
const att = (itemId: string, correct: boolean): Attempt => ({ ts: 1, date: '2026-12-10', skill: 'grammar', itemId, correct, source: 'practice' })

describe('módulo Grammar', () => {
  it('tiene 33 temas numerados del 1 al 33: primero A1 (can en el 6.º lugar), luego A2 y B1', () => {
    expect(grammar.topics.map((t) => t.n)).toEqual(Array.from({ length: 33 }, (_, i) => i + 1))
    expect(grammar.topics.map((t) => t.id)).toEqual(TOPIC_ORDER.grammar)
    expect(grammar.topics[5].id).toBe('g11')
    const levels = grammar.topics.map((t) => t.level)
    expect(levels.lastIndexOf('A1')).toBeLessThan(levels.indexOf('A2'))
    expect(levels.lastIndexOf('A2')).toBeLessThan(levels.indexOf('B1'))
    expect(new Set(grammar.topics.map((t) => t.id)).size).toBe(33)
  })

  it('cada tema tiene por qué importa, lista de «podrás», fichas completas, ejemplo y pista', () => {
    for (const t of grammar.topics) {
      expect(t.porque, t.id).toBeTruthy()
      expect(t.antes.length, t.id).toBeGreaterThanOrEqual(3)
      expect(t.fichas.length, t.id).toBeGreaterThanOrEqual(2)
      for (const f of t.fichas) for (const k of ['grupo', 'titulo', 'resumen', 'para', 'estructura', 'ojo'] as const) expect(f[k], `${t.id} ${f.titulo} ${k}`).toBeTruthy()
      for (const f of t.fichas) expect(f.ejemplos.length, `${t.id} ${f.titulo}`).toBeGreaterThanOrEqual(1)
      expect(t.ejemplo.pasos.length, t.id).toBeGreaterThanOrEqual(2)
      expect(t.pista, t.id).toBeTruthy()
    }
  })

  it('reparte los 40 ejercicios en los 3 niveles', () => {
    for (const t of grammar.topics) for (const l of LEVELS) expect(t.exercises.filter((e) => levelOf(e) === l.key).length, `${t.id} ${l.key}`).toBeGreaterThanOrEqual(6)
  })

  it('cada prueba tiene al menos 12 preguntas válidas con explicación', () => {
    for (const t of grammar.topics) {
      expect(t.test.length, t.id).toBeGreaterThanOrEqual(12)
      for (const e of t.test) {
        expect(e.explain, e.id).not.toBe('')
        if (e.kind === 'choice') expect(new Set(e.options).size, e.id).toBe(e.options.length)
        if (e.kind === 'fill') expect(e.prompt.split('___').length - 1, e.id).toBe(1)
        if (e.kind === 'correct') expect(matches(e.prompt, e.answers), e.id).toBe(false)
      }
    }
  })
})

describe('estados de dominio', () => {
  const t = grammar.topics[0]
  const u = grammar.topics[1]
  it('pasa de pendiente a en práctica con el primer intento', () => {
    expect(topicState(t, profile(), [])).toBe('pendiente')
    expect(topicState(t, profile(), [att(t.exercises[0].id, false)])).toBe('practica')
  })

  it('habilita la prueba con 8 ejercicios resueltos y al menos 1 reto', () => {
    const guiados = t.exercises.filter((e) => levelOf(e) === 'guiado').slice(0, RULES.exForTest)
    expect(topicProgress(t, guiados.map((e) => att(e.id, true))).testReady).toBe(false)
    const reto = t.exercises.find((e) => levelOf(e) === 'reto')!
    expect(topicProgress(t, [...guiados.slice(0, 7), reto].map((e) => att(e.id, true))).testReady).toBe(true)
  })

  it('dominado al aprobar la prueba; confirmación al dominar otro tema después', () => {
    const pass = (ts: number) => ({ date: '2026-12-10', ts, ok: 9, total: 10, passed: true })
    const p1 = profile({ [t.id]: { tests: [pass(10)], confirmations: [] } })
    expect(topicState(t, p1, [])).toBe('dominado')
    expect(confirmationAvailable(t, p1, [])).toBe(false)
    const p2 = profile({ [t.id]: { tests: [pass(10)], confirmations: [] }, [u.id]: { tests: [pass(20)], confirmations: [] } })
    expect(confirmationAvailable(t, p2, [])).toBe(true)
    const p3 = profile({ [t.id]: { tests: [pass(10)], confirmations: [{ ...pass(30), ok: 3, total: 4 }] }, [u.id]: { tests: [pass(20)], confirmations: [] } })
    expect(topicState(t, p3, [])).toBe('confirmado')
  })
})

describe('módulos Vocabulary y Professional English', () => {
  // Los temas de palabras: Vocabulary y los bloques Workplace English y Data Analyst English de Professional English.
  const mods = MODULES.filter((m) => m.id === 'vocabulary' || m.id === 'da').map((m) => ({ ...m, topics: m.topics.filter((t) => t.skill === 'vocabulary') }))
  it('Vocabulary tiene 35 temas generales (17 A1, 10 A2 y 8 B1) y Professional English 18 temas de palabras (3 Workplace + 15 Data Analyst)', () => {
    expect(mods.map((m) => m.topics.length)).toEqual([35, 18])
    const levels = mods[0].topics.map((t) => t.level)
    expect(levels.filter((l) => l === 'A1').length).toBe(17)
    expect(levels.lastIndexOf('A1')).toBeLessThan(levels.indexOf('A2'))
    expect(levels.lastIndexOf('A2')).toBeLessThan(levels.indexOf('B1'))
    for (const t of mods.flatMap((m) => m.topics)) {
      expect(t.fichas.length, t.id).toBeGreaterThanOrEqual(2)
      expect(t.antes.length, t.id).toBeGreaterThanOrEqual(3)
      expect((t.words?.length ?? 0) + (t.phrases?.length ?? 0), t.id).toBeGreaterThanOrEqual(8)
    }
  })

  it('cada tema tiene ejercicios en los 3 niveles, suficientes para habilitar la prueba, y 12+ preguntas de prueba válidas', () => {
    for (const t of mods.flatMap((m) => m.topics)) {
      for (const l of LEVELS) expect(t.exercises.filter((e) => levelOf(e) === l.key).length, `${t.id} ${l.key}`).toBeGreaterThanOrEqual(3)
      expect(t.exercises.length, t.id).toBeGreaterThanOrEqual(RULES.exForTest)
      expect(t.test.length, t.id).toBeGreaterThanOrEqual(12)
      for (const e of [...t.exercises, ...t.test]) {
        if (e.kind === 'choice') {
          expect(e.options.length, e.id).toBe(3)
          expect(new Set(e.options.map((o) => o.toLowerCase())).size, e.id).toBe(3)
        }
        if (e.kind === 'fill') {
          expect(e.prompt.split('___').length - 1, e.id).toBe(1)
          expect(e.answers.every(Boolean), e.id).toBe(true)
        }
      }
      const ids = [...t.exercises, ...t.test].map((e) => e.id)
      expect(new Set(ids).size, t.id).toBe(ids.length)
    }
  })
})

describe('módulos Listening, Speaking y Reading & Writing', () => {
  const mods = MODULES.filter((m) => ['listening', 'speaking', 'readwrite'].includes(m.id))
  const work = MODULES.find((m) => m.id === 'da')!.topics.filter((t) => t.block === 'Work Communication')
  const topics = [...mods.flatMap((m) => m.topics), ...work]
  it('tienen 8, 8 y 6 temas generales + 11 de Work Communication en Professional English, con fichas, ejemplo y material', () => {
    expect(mods.map((m) => m.topics.length)).toEqual([8, 8, 6])
    expect(work.map((t) => t.id)).toEqual(['l02', 'l06', 'rw03', 'l07', 'l08', 'sp05', 'sp06', 'rw02', 'rw04', 'rw06', 'rw07'])
    for (const t of topics) {
      expect(t.fichas.length, t.id).toBeGreaterThanOrEqual(2)
      expect(t.antes.length, t.id).toBeGreaterThanOrEqual(2)
      expect(t.items?.length ?? 0, t.id).toBeGreaterThanOrEqual(3)
    }
  })

  it('usan cada diálogo, role-play, lectura y escritura exactamente una vez', () => {
    const hrefs = topics.flatMap((t) => t.items!.map((i) => i.href))
    expect(new Set(hrefs).size).toBe(hrefs.length)
    const count = (k: string) => hrefs.filter((h) => h.includes(`/${k}/`)).length
    expect([count('listening'), count('speaking'), count('reading'), count('writing')]).toEqual([dialogues.length, speakingTasks.length, readings.length, writingTasks.length])
  })

  it('cada tema tiene los 3 niveles, prueba de 12+ preguntas válidas y audio donde hay que escuchar', () => {
    for (const t of topics) {
      for (const l of LEVELS) expect(t.exercises.filter((e) => levelOf(e) === l.key).length, `${t.id} ${l.key}`).toBeGreaterThanOrEqual(3)
      expect(t.exercises.length, t.id).toBeGreaterThanOrEqual(RULES.exForTest)
      expect(t.test.length, t.id).toBeGreaterThanOrEqual(12)
      for (const e of [...t.exercises, ...t.test]) {
        if (e.kind === 'choice') expect(new Set(e.options.map((o) => o.toLowerCase())).size, e.id).toBe(e.options.length)
        if (e.kind === 'fill') expect(e.prompt.split('___').length - 1, e.id).toBe(1)
        if (e.kind === 'transform' || (e.kind === 'fill' && e.prompt.startsWith('🎧'))) expect(t.media?.[e.id]?.audio, e.id).toBeTruthy()
        if (e.kind === 'transform') expect(e.prompt, e.id).not.toContain(e.answers[0])
      }
      const ids = [...t.exercises, ...t.test].map((e) => e.id)
      expect(new Set(ids).size, t.id).toBe(ids.length)
    }
  })
})

describe('General English y Professional English', () => {
  it('General tiene los 5 módulos de habilidades y Professional el módulo de trabajo y datos', () => {
    expect(TRACKS.map((t) => t.id)).toEqual(['general', 'professional'])
    expect(modulesOf('general').map((m) => m.id)).toEqual(['grammar', 'vocabulary', 'listening', 'speaking', 'readwrite'])
    expect(modulesOf('professional').map((m) => m.id)).toEqual(['da'])
  })

  it('las palabras de oficina y empleo (v05, v06, v12) están en Professional English, bloque Workplace English', () => {
    const da = MODULES.find((m) => m.id === 'da')!
    const vocab = MODULES.find((m) => m.id === 'vocabulary')!
    for (const id of ['v05', 'v06', 'v12']) {
      expect(vocab.topics.some((t) => t.id === id), id).toBe(false)
      expect(da.topics.find((t) => t.id === id)?.block, id).toBe('Workplace English')
    }
    expect(da.topics.filter((t) => t.block === 'Data Analyst English').map((t) => t.id)).toEqual(['d01', 'd02', 'd03', 'd04', 'd05', 'd09', 'd10', 'd11', 'd12', 'd06', 'd07', 'd08', 'd13', 'd14', 'd15'])
  })

  it('el orden de cada módulo sale de TOPIC_ORDER, numerado desde 1, y conserva todos los ids', () => {
    for (const m of MODULES) {
      expect(m.topics.map((t) => t.id), m.id).toEqual(TOPIC_ORDER[m.id])
      expect(m.topics.map((t) => t.n), m.id).toEqual(m.topics.map((_, i) => i + 1))
      for (const t of m.topics) expect(t.moduleId, t.id).toBe(m.id)
    }
    const ids = MODULES.flatMap((m) => m.topics.map((t) => t.id))
    expect(new Set(ids).size).toBe(ids.length)
    expect(ids.length).toBe(119)
  })

  it('ningún tema tiene material de un nivel más alto que el del tema', () => {
    const rank = { A1: 1, A2: 2, B1: 3, B2: 4 }
    for (const t of MODULES.flatMap((m) => m.topics))
      for (const i of t.items ?? []) expect(rank[i.level], `${t.id} (${t.level}) contiene ${i.href} (${i.level})`).toBeLessThanOrEqual(rank[t.level])
  })

  it('el avance de cada recorrido cuenta solo sus propios temas', () => {
    const p = profile({ d03: { tests: [{ ts: 5, date: '2026-12-10', ok: 9, total: 10, passed: true }], confirmations: [] } })
    expect(trackSummary('general', p, []).mastered).toBe(0)
    expect(trackSummary('professional', p, []).mastered).toBe(1)
    expect(trackSummary('general', p, []).topics + trackSummary('professional', p, []).topics).toBe(119)
  })
})
