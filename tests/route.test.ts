import { describe, expect, it } from 'vitest'
import { ROUTE } from '../src/content/route'
import { MODULES, modulesOf, topicByIdCourse } from '../src/lib/course'
import { scoreDiagnostic } from '../src/lib/diagnostic'
import { buildMock, buildUnitEval, currentUnit, missingPrereqs, MOCK, mockHref, mockVerdict, PRO_MOCK, UNIT_EVAL, unitSummary } from '../src/lib/route'
import type { Profile } from '../src/types'

const profile = (topics: Profile['topics'] = {}): Profile => ({ startDate: '2026-12-01', newWordsPerDay: 15, rate: 0.9, lessons: {}, weekends: {}, introducedWords: 0, topics })
const pass = { tests: [{ date: '2026-12-10', ts: 1, ok: 9, total: 10, passed: true }], confirmations: [] }

describe('Ruta de aprendizaje A1, A2 y B1', () => {
  it('tiene 6 unidades A1, 5 A2 y 5 B1 que solo enlazan temas existentes de General English de su nivel', () => {
    expect(ROUTE.filter((u) => u.level === 'A1')).toHaveLength(6)
    expect(ROUTE.filter((u) => u.level === 'A2')).toHaveLength(5)
    expect(ROUTE.filter((u) => u.level === 'B1')).toHaveLength(5)
    expect(ROUTE.map((u) => u.level)).toEqual([...ROUTE.map((u) => u.level)].sort())
    for (const u of ROUTE)
      for (const id of u.topics) {
        const t = topicByIdCourse(id)
        expect(t, `${u.id} ${id}`).toBeTruthy()
        expect(MODULES.find((m) => m.id === t!.moduleId)!.track, id).toBe('general')
        expect(t!.level, id).toBe(u.level)
      }
  })

  it('cada tema A1, A2 y B1 de General English está en una sola unidad (como tema o como extra)', () => {
    const where = new Map<string, string[]>()
    for (const u of ROUTE) for (const id of [...u.topics, ...(u.extra ?? [])]) where.set(id, [...(where.get(id) ?? []), u.id])
    for (const t of modulesOf('general').flatMap((m) => m.topics).filter((t) => t.level === 'A1' || t.level === 'A2' || t.level === 'B1')) expect(where.get(t.id), t.id).toHaveLength(1)
  })

  it('los requisitos son temas de Grammar de unidades anteriores', () => {
    ROUTE.forEach((u, i) => {
      const before = new Set(ROUTE.slice(0, i).flatMap((x) => x.topics))
      for (const id of u.requires ?? []) {
        expect(id.startsWith('g'), id).toBe(true)
        expect(before.has(id), `${u.id} requiere ${id}`).toBe(true)
      }
    })
  })

  it('la unidad actual es la primera sin terminar y el aviso de requisitos nunca incluye lo dominado', () => {
    expect(currentUnit(profile(), []).id).toBe('a1-1')
    const done = Object.fromEntries(ROUTE[0].topics.map((id) => [id, pass]))
    expect(currentUnit(profile(done), []).id).toBe('a1-2')
    expect(unitSummary(ROUTE[0], profile(done), []).complete).toBe(true)
    expect(missingPrereqs('g04', profile(), []).map((t) => t.id)).toEqual(['g01'])
    expect(missingPrereqs('g04', profile({ g01: pass }), [])).toEqual([])
    expect(missingPrereqs('g01', profile(), [])).toEqual([])
  })

  it('la evaluación de unidad saca 20 preguntas distintas de las pruebas de sus temas', () => {
    for (const u of ROUTE) {
      const q = buildUnitEval(u)
      expect(q.length, u.id).toBe(UNIT_EVAL.size)
      expect(new Set(q.map((x) => x.exercise.id)).size, u.id).toBe(q.length)
      for (const x of q) expect(u.topics.includes(x.topic.id), x.exercise.id).toBe(true)
      // Todos los temas de la unidad aparecen.
      expect(new Set(q.map((x) => x.topic.id)).size, u.id).toBe(u.topics.length)
    }
  })

  it('los simulacros A1, A2 y B1 respetan las cuotas por habilidad, usan solo temas de su nivel, y el veredicto exige total y cada habilidad', () => {
    for (const level of ['A1', 'A2', 'B1'] as const) {
      const m = buildMock(level)
      for (const [s, n] of Object.entries(MOCK.quota)) expect(m.filter((x) => x.skill === s).length, `${level} ${s}`).toBe(n)
      expect(new Set(m.map((x) => x.exercise.id)).size, level).toBe(m.length)
      for (const x of m) expect(x.topic.level, x.exercise.id).toBe(level)
    }
    const q = buildMock()
    const all = mockVerdict(q, q.map(() => true))
    expect(all.ready).toBe(true)
    // 100 % en todo menos audio (0 %): el total pasa el 70 %, pero una habilidad no llega al 60 %.
    const noListening = mockVerdict(q, q.map((x) => x.skill !== 'listening'))
    expect(noListening.ok / noListening.total).toBeGreaterThanOrEqual(MOCK.pass)
    expect(noListening.ready).toBe(false)
  })

  it('el simulacro de Professional English usa solo temas de Professional English y respeta sus cuotas', () => {
    const m = buildMock('PRO')
    for (const [s, n] of Object.entries(PRO_MOCK.quota)) expect(m.filter((x) => x.skill === s).length, s).toBe(n)
    expect(m.every((x) => x.topic.moduleId === 'da')).toBe(true)
    expect(new Set(m.map((x) => x.exercise.id)).size).toBe(m.length)
    expect(mockHref('PRO')).toBe('#/ruta/simulacro/pro')
  })

  it('el diagnóstico recomienda la primera unidad con errores (A1 → A2 → B1)', () => {
    const units = ROUTE.map((u) => u.id)
    const a = (unit: string, correct: boolean) => ({ level: 'A1' as const, skill: 'grammar' as const, correct, unit })
    expect(scoreDiagnostic([a('a1-1', true), a('a1-2', true), a('a1-3', false), a('a1-5', false)], units).startUnit).toBe('a1-3')
    expect(scoreDiagnostic([a('a1-1', true), a('a1-6', true), a('a2-3', false), a('b1-1', false)], units).startUnit).toBe('a2-3')
    expect(scoreDiagnostic([a('a1-1', true), a('a2-1', true), a('b1-2', false)], units).startUnit).toBe('b1-2')
    expect(scoreDiagnostic([a('a1-1', true), a('a2-1', true), a('b1-5', true)], units).startUnit).toBe('b2')
  })
})
