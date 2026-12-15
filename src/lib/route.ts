// Lógica de la Ruta de aprendizaje, la evaluación de unidad y los simulacros por nivel (A1, A2, B1).
// Nada aquí bloquea: la Ruta solo recomienda y los resultados se guardan como pruebas
// (profile.topics['unit:a1-1'], profile.topics['mock:A1'], profile.topics['mock:A2'], profile.topics['mock:B1'], profile.topics['mock:PRO']) para que entren en los respaldos.
import { ROUTE, unitOfTopic, type RouteUnit } from '../content/route'
import type { Attempt, Exercise, ExerciseMedia, Level, Profile, Skill } from '../types'
import { moduleById, topicByIdCourse, topicRecord, topicState, type Topic } from './course'
import { shuffle } from './normalize'

export { ROUTE }
export const UNIT_EVAL = { size: 20, pass: 0.7 }
/** Niveles de la Ruta que tienen simulacro, en orden. */
export const MOCK_LEVELS: Level[] = ['A1', 'A2', 'B1']
/** Simulacro de nivel: preguntas por habilidad (gramática, vocabulario, audio y lectura). Igual para cada nivel. */
export const MOCK = {
  quota: { grammar: 16, vocabulary: 10, listening: 8, reading: 6 } as Partial<Record<Skill, number>>,
  pass: 0.7,
  passSkill: 0.6,
}
export const unitEvalId = (u: RouteUnit) => `unit:${u.id}`
/** Simulacro de Professional English: preguntas de todos los temas del módulo (palabras, audio, conversación y lectura). */
export const PRO_MOCK = { quota: { vocabulary: 20, listening: 8, speaking: 6, reading: 6 } as Partial<Record<Skill, number>> }
/** Un simulacro es de un nivel de General English (A1, A2, B1) o de Professional English ('PRO'). */
export type MockKind = Level | 'PRO'
export const mockQuota = (kind: MockKind) => (kind === 'PRO' ? PRO_MOCK.quota : MOCK.quota)
export const mockId = (kind: MockKind) => `mock:${kind}`

const mastered = (t: Topic, p: Profile, a: Attempt[]) => {
  const s = topicState(t, p, a)
  return s === 'dominado' || s === 'confirmado'
}
const topicsOf = (ids: string[] = []) => ids.map((id) => topicByIdCourse(id)).filter((t): t is Topic => !!t)

export function unitSummary(u: RouteUnit, p: Profile, a: Attempt[]) {
  const topics = topicsOf(u.topics)
  const done = topics.map((t) => mastered(t, p, a))
  const count = done.filter(Boolean).length
  const evals = topicRecord(p, unitEvalId(u)).tests
  return {
    topics,
    extra: topicsOf(u.extra),
    mastered: count,
    total: topics.length,
    pct: topics.length ? (100 * count) / topics.length : 0,
    complete: count === topics.length,
    next: topics.find((_, i) => !done[i]),
    lastEval: evals.at(-1),
    evalPassed: evals.some((r) => r.passed),
  }
}

/** La unidad en la que vas: la primera que no terminaste (o la última si ya terminaste todas). */
export function currentUnit(p: Profile, a: Attempt[]): RouteUnit {
  return ROUTE.find((u) => !unitSummary(u, p, a).complete) ?? ROUTE[ROUTE.length - 1]
}

/** Temas que conviene dominar antes de este (según su unidad) y que aún no dominas. */
export function missingPrereqs(topicId: string, p: Profile, a: Attempt[]): Topic[] {
  const u = unitOfTopic(topicId)
  if (!u?.requires) return []
  return topicsOf(u.requires).filter((t) => t.id !== topicId && !mastered(t, p, a))
}

export interface QuizItem {
  exercise: Exercise
  topic: Topic
  skill: Skill
  media?: ExerciseMedia
}
const item = (t: Topic, e: Exercise): QuizItem => ({ exercise: e, topic: t, skill: t.skill, media: t.media?.[e.id] })

/** Reparte n preguntas entre los temas, por turnos, tomando de sus bancos de prueba. */
function roundRobin(topics: Topic[], n: number): QuizItem[] {
  const pools = shuffle(topics).map((t) => shuffle(t.test).map((e) => item(t, e)))
  const out: QuizItem[] = []
  for (let k = 0; out.length < n && pools.some((x) => x.length); k++) {
    const pool = pools[k % pools.length]
    if (pool.length) out.push(pool.shift()!)
  }
  return shuffle(out)
}

/** Evaluación de unidad: 20 preguntas de las pruebas de sus temas (sin pistas). */
export const buildUnitEval = (u: RouteUnit) => roundRobin(topicsOf(u.topics), UNIT_EVAL.size)

/** Simulacro de un nivel: preguntas por habilidad de todos los temas de las unidades de ese nivel. 'PRO': de todo Professional English. */
export function buildMock(kind: MockKind = 'A1'): QuizItem[] {
  const topics = kind === 'PRO' ? (moduleById('da')?.topics ?? []) : topicsOf(ROUTE.filter((u) => u.level === kind).flatMap((u) => u.topics))
  const out: QuizItem[] = []
  for (const [skill, n] of Object.entries(mockQuota(kind)) as [Skill, number][])
    out.push(...roundRobin(topics.filter((t) => t.skill === skill), n))
  return out
}

/** Aciertos por habilidad de un simulacro y si estás preparado para el nivel siguiente. */
export function mockVerdict(items: QuizItem[], results: boolean[]) {
  const bySkill: Record<string, { ok: number; total: number }> = {}
  items.forEach((it, k) => {
    bySkill[it.skill] ??= { ok: 0, total: 0 }
    bySkill[it.skill].total++
    if (results[k]) bySkill[it.skill].ok++
  })
  const ok = results.filter(Boolean).length
  const ready = items.length > 0 && ok / items.length >= MOCK.pass && Object.values(bySkill).every((s) => s.ok / s.total >= MOCK.passSkill)
  return { ok, total: items.length, bySkill, ready }
}

const unitNo = (u: RouteUnit) => ROUTE.filter((x) => x.level === u.level).indexOf(u) + 1
export const unitLabel = (u: RouteUnit) => `Unidad ${u.level}-${unitNo(u)} · ${u.title}`

/** Para Inicio: la unidad en la que vas y el siguiente tema sugerido. */
export function todayUnit(p: Profile, a: Attempt[]) {
  const u = currentUnit(p, a)
  const s = unitSummary(u, p, a)
  return { u, s, label: unitLabel(u), moduleName: s.next ? moduleById(s.next.moduleId)?.name : undefined }
}

/** Nivel siguiente (para los textos del simulacro). */
export const nextLevel = (level: Level): Level => (level === 'A1' ? 'A2' : level === 'A2' ? 'B1' : 'B2')
/** Enlace del simulacro: #/ruta/simulacro (A1), #/ruta/simulacro/a2, /b1 o /pro. */
export const mockHref = (kind: MockKind) => (kind === 'A1' ? '#/ruta/simulacro' : `#/ruta/simulacro/${kind.toLowerCase()}`)
