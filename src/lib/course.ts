// Estructura del curso: módulos → temas → (Aprende · Practica en 3 niveles · Demuestra).
// Misma lógica que la web «Dominio de Datos»: avanzas por dominio, no por días, y ningún módulo bloquea a otro.
import { daPhrases, dialogues, exerciseById, grammarTopics, readings, speakingTasks, vocabOrder, writingTasks } from '../content'
import { listeningCourse, readWriteCourse, speakingCourse } from '../content/skillsCourse'
import { daCourse } from '../content/daCourse'
import { vocabCourse } from '../content/vocabCourse'
import { grammarCourse1 } from '../content/grammarCourse1'
import { grammarCourse2 } from '../content/grammarCourse2'
import type { Attempt, DaPhrase, Exercise, ExerciseMedia, Ficha, GrammarCourse, Level, Profile, Skill, TestResult, TopicRecord, MediaTopicSrc, VocabWord, WordTopicSrc } from '../types'
import type { IconName } from '../components/icons'
import { buildMediaTopic, buildWordTopic, type MediaItem } from './generate'
import { parseExercises } from './parse'

export type LevelKey = 'guiado' | 'practica' | 'reto'
export const LEVELS: { key: LevelKey; name: string; icon: string; kinds: Exercise['kind'][]; desc: string }[] = [
  { key: 'guiado', name: 'Guiados', icon: '🧭', kinds: ['choice'], desc: 'Eliges entre opciones para fijar la regla. Usa las pistas solo si las necesitas.' },
  { key: 'practica', name: 'Práctica', icon: '✍️', kinds: ['fill', 'order'], desc: 'Escribes tú la palabra que falta u ordenas la oración, sin opciones.' },
  { key: 'reto', name: 'Retos', icon: '🏔️', kinds: ['transform', 'correct'], desc: 'Transformas oraciones completas y encuentras el error. No te dicen qué regla usar.' },
]
export const levelOf = (e: Exercise): LevelKey => LEVELS.find((l) => l.kinds.includes(e.kind))!.key

export const RULES = { exForTest: 8, retosForTest: 1, testSize: 10, pass: 0.8, confirmSize: 4, passConfirm: 0.75 }

export type TopicState = 'pendiente' | 'practica' | 'dominado' | 'confirmado'
export const STATE_INFO: Record<TopicState, { label: string; cls: string }> = {
  pendiente: { label: 'Pendiente', cls: 'st-pendiente' },
  practica: { label: 'En práctica', cls: 'st-practica' },
  dominado: { label: 'Dominado · por confirmar', cls: 'st-dominado' },
  confirmado: { label: 'Dominio confirmado', cls: 'st-confirmado' },
}

export interface Topic {
  id: string
  n: number
  moduleId: string
  skill: Skill
  level: Level
  title: string
  titleEs: string
  porque: string
  antes: string[]
  pista: string
  fichas: Ficha[]
  ejemplo: GrammarCourse['ejemplo']
  exercises: Exercise[]
  test: Exercise[]
  /** Temas de palabras: la lista para estudiar y agregar al repaso con tarjetas. */
  words?: VocabWord[]
  phrases?: DaPhrase[]
  links?: { href: string; label: string }[]
  /** Audio y/o texto que acompaña a cada ejercicio (por id). */
  media?: Record<string, ExerciseMedia>
  /** Diálogos, role-plays, lecturas y escrituras del tema, para trabajarlos completos. */
  items?: MediaItem[]
}

export interface Module {
  id: string
  name: string
  es: string
  icon: IconName
  sk: string
  intro: string
  topics: Topic[]
  /** Herramientas complementarias del módulo. */
  links?: { href: string; label: string }[]
  /** Módulos que aún no se reorganizan en temas: qué se puede practicar mientras tanto. */
  soon?: { note: string; links: { href: string; label: string }[] }
}

const courses: Record<string, GrammarCourse> = Object.fromEntries([...grammarCourse1, ...grammarCourse2].map((c) => [c.id, c]))

const grammar: Topic[] = [...grammarTopics]
  .sort((a, b) => a.id.localeCompare(b.id))
  .map((t, i) => {
    const c = courses[t.id]
    return { ...t, ...c, id: t.id, n: i + 1, moduleId: 'grammar', skill: 'grammar' as Skill, test: parseExercises(c.prueba, `${t.id}-test`) }
  })

const wordLookup = new Map(vocabOrder.map((w) => [w.word.toLowerCase(), w]))
const phraseLookup = new Map(daPhrases.map((p) => [p.phrase, p]))
const wordTopics = (list: WordTopicSrc[], moduleId: string, skill: Skill): Topic[] =>
  list.map((src, i) => {
    const { words: _w, phrases: _p, ...meta } = src
    return { ...meta, ...buildWordTopic(src, wordLookup, phraseLookup), n: i + 1, moduleId, skill }
  })
const vocabulary = wordTopics(vocabCourse, 'vocabulary', 'vocabulary')
const dataEnglish = wordTopics(daCourse, 'da', 'vocabulary')

const content = { dialogues, readings, speaking: speakingTasks, writing: writingTasks }
const mediaTopics = (list: MediaTopicSrc[], moduleId: string, skill: Skill): Topic[] =>
  list.map((src, i) => {
    const { dialogues: _d, speaking: _s, readings: _r, writing: _w, ...meta } = src
    return { ...meta, ...buildMediaTopic(src, content), n: i + 1, moduleId, skill }
  })
const listening = mediaTopics(listeningCourse, 'listening', 'listening')
const speaking = mediaTopics(speakingCourse, 'speaking', 'speaking')
const readWrite = mediaTopics(readWriteCourse, 'readwrite', 'reading')

// Las preguntas de las pruebas también vuelven como tarjetas de repaso si las fallas.
for (const t of [...grammar, ...vocabulary, ...dataEnglish, ...listening, ...speaking, ...readWrite])
  for (const e of [...t.exercises, ...t.test]) exerciseById[e.id] ??= { exercise: e, skill: t.skill, topicId: t.id }

export const MODULES: Module[] = [
  {
    id: 'grammar',
    name: 'Grammar',
    es: 'Gramática',
    icon: 'grammar',
    sk: 'grammar',
    intro:
      'Catorce temas de gramática de nivel A1 a A2, en el orden en que se necesitan: primero to be y el presente, luego cantidades y lugares, y al final el pasado y el futuro. Cada tema tiene fichas de teoría en español, un ejemplo resuelto, 40 ejercicios en 3 niveles y una prueba de dominio sin pistas (8 de 10).',
    topics: grammar,
  },
  {
    id: 'vocabulary',
    name: 'Vocabulary',
    es: 'Vocabulario',
    icon: 'vocabulary',
    sk: 'vocabulary',
    intro: `Doce temas con las palabras que más vas a usar, agrupadas por situación: números, fechas, oficina, verbos de trabajo, comunicación, empleo y más. Cada tema tiene fichas, ejercicios en 3 niveles, una prueba de dominio y un botón para pasar sus palabras a tu repaso con tarjetas. El resto de las ${vocabOrder.length.toLocaleString('en-US')} palabras sigue en el Vocabulary Trainer.`,
    topics: vocabulary,
    links: [
      { href: '#/practice/vocab', label: 'Vocabulary Trainer (todas las palabras)' },
      { href: '#/practice/review', label: 'Repaso de tarjetas de hoy' },
    ],
  },
  {
    id: 'listening',
    name: 'Listening',
    es: 'Comprensión auditiva y pronunciación',
    icon: 'listening',
    sk: 'listening',
    intro: `Ocho temas que agrupan los ${dialogues.length} diálogos por situación: presentaciones, oficina, horarios, vida diaria, llamadas, trabajo en curso, el pasado y los planes. En cada tema escuchas y respondes, completas lo que oyes y haces dictado; luego trabajas cada diálogo completo con shadowing.`,
    topics: listening,
    links: [{ href: '#/practice/listening', label: `Listening Lab (${dialogues.length} diálogos)` }],
  },
  {
    id: 'speaking',
    name: 'Speaking',
    es: 'Conversación',
    icon: 'speaking',
    sk: 'speaking',
    intro: `Seis temas con los ${speakingTasks.length} role-plays ordenados por situación: presentarte, tu día y tu trabajo, pedir ayuda, small talk, tu experiencia y la agenda. En cada tema eliges y armas la respuesta correcta y la escribes de oído; después la dices en voz alta en el role-play con micrófono.`,
    topics: speaking,
    links: [
      { href: '#/practice/speaking', label: `Speaking Practice (${speakingTasks.length} role-plays)` },
      { href: '#/practice/interview', label: 'Simulador de entrevista' },
    ],
  },
  {
    id: 'readwrite',
    name: 'Reading & Writing',
    es: 'Lectura y escritura',
    icon: 'reading',
    sk: 'reading',
    intro: `Siete temas que juntan las ${readings.length} lecturas con las ${writingTasks.length} tareas de escritura del mismo tema: sobre ti, correos de trabajo, trabajo remoto, datos y negocio, vida diaria, tu carrera y tus planes. Lees y respondes con el texto a la vista, ordenas oraciones y escribes oraciones modelo; luego redactas tu propio texto en el Writing Lab, con corrección por reglas.`,
    topics: readWrite,
    links: [
      { href: '#/practice/reading', label: `Reading Lab (${readings.length} lecturas)` },
      { href: '#/practice/writing', label: `Writing Lab (${writingTasks.length} escrituras)` },
    ],
  },
  {
    id: 'da',
    name: 'Data Analyst English',
    es: 'Inglés para analistas de datos',
    icon: 'data',
    sk: 'data',
    intro: 'El inglés de tu profesión en diez temas: presentarte, hablar de datos y limpieza, SQL, Excel y Power BI, métricas, estadística, gráficos, presentar hallazgos, reuniones y la entrevista. Cada tema junta los términos y las frases de trabajo que le corresponden, con fichas, ejercicios en 3 niveles y prueba de dominio.',
    topics: dataEnglish,
    links: [
      { href: '#/practice/da', label: 'Todas las frases y términos' },
      { href: '#/practice/interview', label: 'Simulador de entrevista' },
    ],
  },
]

export const moduleById = (id: string) => MODULES.find((m) => m.id === id)
export const allTopics = (): Topic[] => MODULES.flatMap((m) => m.topics)
export const topicByIdCourse = (id: string) => allTopics().find((t) => t.id === id)

export const topicRecord = (p: Profile, id: string): TopicRecord => p.topics?.[id] ?? { tests: [], confirmations: [] }

/** Ejercicios resueltos bien al menos una vez (en práctica), por nivel. */
export function topicProgress(t: Topic, attempts: Attempt[]) {
  const ids = new Set(t.exercises.map((e) => e.id))
  const solved = new Set<string>()
  let tried = false
  for (const a of attempts) {
    if (!ids.has(a.itemId)) continue
    tried = true
    if (a.correct) solved.add(a.itemId)
  }
  const by = Object.fromEntries(
    LEVELS.map((l) => {
      const list = t.exercises.filter((e) => levelOf(e) === l.key)
      return [l.key, { done: list.filter((e) => solved.has(e.id)).length, total: list.length }]
    }),
  ) as Record<LevelKey, { done: number; total: number }>
  const done = solved.size
  const total = t.exercises.length
  const testReady = done >= RULES.exForTest && by.reto.done >= RULES.retosForTest
  return { solved, by, done, total, pct: total ? (100 * done) / total : 0, tried, testReady }
}

const lastPassed = (list: TestResult[]) => [...list].reverse().find((r) => r.passed)

export function topicState(t: Topic, p: Profile, attempts: Attempt[]): TopicState {
  const r = topicRecord(p, t.id)
  const passed = lastPassed(r.tests)
  if (passed && r.confirmations.some((c) => c.passed && c.ts > passed.ts)) return 'confirmado'
  if (passed) return 'dominado'
  if (r.tests.length || topicProgress(t, attempts).tried) return 'practica'
  return 'pendiente'
}

/**
 * La confirmación de un tema dominado se habilita cuando dominas otro tema después
 * (así compruebas que lo recuerdas tras estudiar otra cosa).
 */
export function confirmationAvailable(t: Topic, p: Profile, attempts: Attempt[]): boolean {
  if (topicState(t, p, attempts) !== 'dominado') return false
  const mine = lastPassed(topicRecord(p, t.id).tests)!
  return allTopics().some((o) => o.id !== t.id && topicRecord(p, o.id).tests.some((x) => x.passed && x.ts > mine.ts))
}

export function pendingConfirmations(p: Profile, attempts: Attempt[]) {
  return allTopics().filter((t) => confirmationAvailable(t, p, attempts))
}

export function moduleSummary(m: Module, p: Profile, attempts: Attempt[]) {
  const states = m.topics.map((t) => topicState(t, p, attempts))
  const progs = m.topics.map((t) => topicProgress(t, attempts))
  const done = progs.reduce((s, x) => s + x.done, 0)
  const total = progs.reduce((s, x) => s + x.total, 0)
  const mastered = states.filter((s) => s === 'dominado' || s === 'confirmado').length
  const next = m.topics.find((_, i) => states[i] !== 'dominado' && states[i] !== 'confirmado')
  return { mastered, topics: m.topics.length, done, total, pct: total ? (100 * done) / total : 0, next }
}

/** Errores de los temas de módulo, agrupados por tema y ordenados por cantidad. */
export function errorsByCourseTopic(attempts: Attempt[]) {
  const out = new Map<string, Attempt[]>()
  for (const a of attempts) {
    if (a.correct || !a.topicId || a.source === 'diagnostic') continue
    if (!topicByIdCourse(a.topicId)) continue
    const l = out.get(a.topicId) ?? []
    l.push(a)
    out.set(a.topicId, l)
  }
  return [...out.entries()].map(([id, list]) => ({ topic: topicByIdCourse(id)!, list })).sort((a, b) => b.list.length - a.list.length)
}

export const videoSearchUrl = (t: Topic) => `https://www.youtube.com/results?search_query=${encodeURIComponent(`${t.title} inglés explicación`)}`
