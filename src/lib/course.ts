// Estructura del curso: módulos → temas → (Aprende · Practica en 3 niveles · Demuestra).
// Misma lógica que la web «Dominio de Datos»: avanzas por dominio, no por días, y ningún módulo bloquea a otro.
import { daPhrases, dialogues, exerciseById, grammarTopics, readings, speakingTasks, vocabOrder, writingTasks } from '../content'
import { listeningCourse, readWriteCourse, speakingCourse } from '../content/skillsCourse'
import { daCourse } from '../content/daCourse'
import { vocabCourse } from '../content/vocabCourse'
import { grammarCourse1 } from '../content/grammarCourse1'
import { grammarCourse2 } from '../content/grammarCourse2'
import { grammarCourse3 } from '../content/grammarCourse3'
import { grammarCourse4 } from '../content/grammarCourse4'
import { grammarCourse5 } from '../content/grammarCourse5'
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
  /** Bloque dentro del módulo (Professional English: Workplace English / Data Analyst English). */
  block?: string
}

/** General English es el recorrido principal; Professional English, la especialización complementaria. */
export type Track = 'general' | 'professional'
export const TRACKS: { id: Track; name: string; es: string; desc: string }[] = [
  { id: 'general', name: 'General English', es: 'Inglés general', desc: 'El recorrido principal: el inglés de la vida diaria de A1 a B1. Es lo que mide tu nivel y lo que evalúa una prueba de clasificación.' },
  { id: 'professional', name: 'Professional English', es: 'Inglés profesional', desc: 'La especialización: inglés de oficina y de análisis de datos. Complementa al inglés general y no cuenta para tu nivel general.' },
]

export interface Module {
  id: string
  track: Track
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

const courses: Record<string, GrammarCourse> = Object.fromEntries([...grammarCourse1, ...grammarCourse2, ...grammarCourse3, ...grammarCourse4, ...grammarCourse5].map((c) => [c.id, c]))

/**
 * Orden de los temas en cada módulo, por id. El número de tema (n) sale de este orden.
 * Los ids nunca cambian: el progreso guardado (intentos, pruebas, tarjetas) se guarda por id.
 */
export const TOPIC_ORDER: Record<string, string[]> = {
  // A1 primero (can sube al 6.º lugar; temas nuevos g17–g20 intercalados), luego A2 (pasado y futuro).
  grammar: ['g01', 'g02', 'g03', 'g04', 'g05', 'g11', 'g06', 'g19', 'g17', 'g07', 'g08', 'g09', 'g18', 'g10', 'g20', 'g12', 'g13', 'g22', 'g21', 'g14', 'g15', 'g16', 'g24', 'g23', 'g25', 'g26', 'g30', 'g27', 'g33', 'g29', 'g28', 'g32', 'g31'],
  // A1 por situación (17 temas, en el orden de la auditoría), luego A2.
  vocabulary: ['v13', 'v14', 'v01', 'v15', 'v04', 'v03', 'v02', 'v16', 'v11', 'v17', 'v18', 'v19', 'v10', 'v20', 'v21', 'v08', 'v09', 'v07', 'v22', 'v24', 'v25', 'v26', 'v27', 'v28', 'v29', 'v30', 'v23', 'v31', 'v32', 'v33', 'v34', 'v35', 'v36', 'v37', 'v38'],
  listening: ['l01', 'l03', 'l04', 'l05', 'l09', 'l10', 'l11', 'l12'],
  speaking: ['sp01', 'sp02', 'sp03', 'sp04', 'sp07', 'sp08', 'sp09', 'sp10'],
  readwrite: ['rw01', 'rw05', 'rw08', 'rw09', 'rw10', 'rw11'],
  // Workplace English (palabras) → Work Communication (escuchar, hablar, leer y escribir en el trabajo) → Data Analyst English.
  da: ['v05', 'v06', 'v12', 'l02', 'l06', 'rw03', 'l07', 'l08', 'sp05', 'sp06', 'rw02', 'rw04', 'rw06', 'rw07', 'd01', 'd02', 'd03', 'd04', 'd05', 'd09', 'd10', 'd11', 'd12', 'd06', 'd07', 'd08', 'd13', 'd14', 'd15'],
}
/** Temas de vocabulario de trabajo: viven en Professional English (bloque Workplace English). */
const WORKPLACE_VOCAB = new Set(['v05', 'v06', 'v12'])
/** Temas de Listening, Speaking y Reading & Writing con situaciones de trabajo: viven en Professional English (bloque Work Communication). */
const WORK_SKILLS = new Set(['l02', 'l06', 'l07', 'l08', 'sp05', 'sp06', 'rw02', 'rw03', 'rw04', 'rw06', 'rw07'])

function ordered(moduleId: string, list: Topic[]): Topic[] {
  const order = TOPIC_ORDER[moduleId]
  const byId = new Map(list.map((t) => [t.id, t]))
  if (order.length !== list.length || order.some((id) => !byId.has(id))) throw new Error(`TOPIC_ORDER de ${moduleId} no coincide con sus temas`)
  return order.map((id, i) => ({ ...byId.get(id)!, n: i + 1, moduleId }))
}

const grammar: Topic[] = ordered(
  'grammar',
  grammarTopics.map((t) => {
    const c = courses[t.id]
    return { ...t, ...c, id: t.id, n: 0, moduleId: 'grammar', skill: 'grammar' as Skill, test: parseExercises(c.prueba, `${t.id}-test`) }
  }),
)

const wordLookup = new Map(vocabOrder.map((w) => [w.word.toLowerCase(), w]))
const phraseLookup = new Map(daPhrases.map((p) => [p.phrase, p]))
const wordTopics = (list: WordTopicSrc[], moduleId: string, skill: Skill, block?: string): Topic[] =>
  list.map((src) => {
    const { words: _w, phrases: _p, ...meta } = src
    return { ...meta, ...buildWordTopic(src, wordLookup, phraseLookup), n: 0, moduleId, skill, block }
  })
const vocabulary = ordered('vocabulary', wordTopics(vocabCourse.filter((t) => !WORKPLACE_VOCAB.has(t.id)), 'vocabulary', 'vocabulary'))
const content = { dialogues, readings, speaking: speakingTasks, writing: writingTasks }
const mediaTopics = (list: MediaTopicSrc[], moduleId: string, skill: Skill, block?: string): Topic[] =>
  list.map((src) => {
    const { dialogues: _d, speaking: _s, readings: _r, writing: _w, ...meta } = src
    return { ...meta, ...buildMediaTopic(src, content), n: 0, moduleId, skill, block }
  })
const general = (list: MediaTopicSrc[]) => list.filter((t) => !WORK_SKILLS.has(t.id))
const work = (list: MediaTopicSrc[]) => list.filter((t) => WORK_SKILLS.has(t.id))
const listening = ordered('listening', mediaTopics(general(listeningCourse), 'listening', 'listening'))
const speaking = ordered('speaking', mediaTopics(general(speakingCourse), 'speaking', 'speaking'))
const readWrite = ordered('readwrite', mediaTopics(general(readWriteCourse), 'readwrite', 'reading'))
const professional = ordered('da', [
  ...wordTopics(vocabCourse.filter((t) => WORKPLACE_VOCAB.has(t.id)), 'da', 'vocabulary', 'Workplace English'),
  ...mediaTopics(work(listeningCourse), 'da', 'listening', 'Work Communication'),
  ...mediaTopics(work(speakingCourse), 'da', 'speaking', 'Work Communication'),
  ...mediaTopics(work(readWriteCourse), 'da', 'reading', 'Work Communication'),
  ...wordTopics(daCourse, 'da', 'vocabulary', 'Data Analyst English'),
])

// Las preguntas de las pruebas también vuelven como tarjetas de repaso si las fallas.
for (const t of [...grammar, ...vocabulary, ...professional, ...listening, ...speaking, ...readWrite])
  for (const e of [...t.exercises, ...t.test]) exerciseById[e.id] ??= { exercise: e, skill: t.skill, topicId: t.id }

export const MODULES: Module[] = [
  {
    id: 'grammar',
    track: 'general',
    name: 'Grammar',
    es: 'Gramática',
    icon: 'grammar',
    sk: 'grammar',
    intro:
      'Treinta y tres temas de gramática con ejemplos de la vida diaria, en el orden en que se necesitan: 15 temas A1 (to be, presente, can, preguntas, cantidades, lugares, gustos, imperativo), 9 temas A2 (pasado, futuro, comparativos, present perfect) y 9 temas B1 (condicionales, pasiva, relativas, estilo indirecto, conectores). Cada tema tiene fichas de teoría en español, un ejemplo resuelto, 40 ejercicios en 3 niveles y una prueba de dominio sin pistas (8 de 10).',
    topics: grammar,
  },
  {
    id: 'vocabulary',
    track: 'general',
    name: 'Vocabulary',
    es: 'Vocabulario',
    icon: 'vocabulary',
    sk: 'vocabulary',
    intro: `${vocabulary.length} temas con las palabras de la vida diaria, agrupadas por situación: 17 temas A1 (saludos, países, números, profesiones, familia, horarios, rutina, comida, ropa, la casa, objetos, la ciudad, compras, pasatiempos, adjetivos y emociones), 10 temas A2 (transporte, viajes, restaurante, salud, clima, estudios, tecnología, relaciones) y 8 temas B1 (opiniones, etapas de la vida, problemas, noticias, medio ambiente, dinero, phrasal verbs y tendencias). Las palabras de oficina y de empleo están en Professional English. Cada tema tiene fichas, ejercicios en 3 niveles, una prueba de dominio y un botón para pasar sus palabras a tu repaso con tarjetas. El resto de las ${vocabOrder.length.toLocaleString('en-US')} palabras sigue en el Vocabulary Trainer.`,
    topics: vocabulary,
    links: [
      { href: '#/practice/vocab', label: 'Vocabulary Trainer (todas las palabras)' },
      { href: '#/practice/review', label: 'Repaso de tarjetas de hoy' },
    ],
  },
  {
    id: 'listening',
    track: 'general',
    name: 'Listening',
    es: 'Comprensión auditiva y pronunciación',
    icon: 'listening',
    sk: 'listening',
    intro: `${listening.length} temas de la vida diaria, de A1 a B1: presentaciones, horarios, vida diaria, llamadas, viajes, salud e invitaciones, historias de vida y noticias. En cada tema escuchas y respondes, completas lo que oyes y haces dictado; luego trabajas cada diálogo completo con shadowing. Las conversaciones de trabajo están en Professional English.`,
    topics: listening,
    links: [{ href: '#/practice/listening', label: `Listening Lab (${dialogues.length} diálogos)` }],
  },
  {
    id: 'speaking',
    track: 'general',
    name: 'Speaking',
    es: 'Conversación',
    icon: 'speaking',
    sk: 'speaking',
    intro: `${speaking.length} temas de role-plays de la vida diaria, de A1 a B1: presentarte, tu día y tu casa, pedir ayuda, conversaciones diarias, viajes, salud, opiniones y reclamos, y tu vida. En cada tema eliges y armas la respuesta correcta y la escribes de oído; después la dices en voz alta en el role-play con micrófono. Los role-plays de trabajo están en Professional English.`,
    topics: speaking,
    links: [
      { href: '#/practice/speaking', label: `Speaking Practice (${speakingTasks.length} role-plays)` },
      { href: '#/practice/interview', label: 'Simulador de entrevista' },
    ],
  },
  {
    id: 'readwrite',
    track: 'general',
    name: 'Reading & Writing',
    es: 'Lectura y escritura',
    icon: 'reading',
    sk: 'reading',
    intro: `${readWrite.length} temas que juntan lecturas y tareas de escritura de la vida diaria, de A1 a B1: sobre ti, vida diaria, blogs de viaje, correos personales, artículos de opinión, correos formales e historias. Lees y respondes con el texto a la vista, ordenas oraciones y escribes oraciones modelo; luego redactas tu propio texto en el Writing Lab, con corrección por reglas. Los correos y textos de trabajo están en Professional English.`,
    topics: readWrite,
    links: [
      { href: '#/practice/reading', label: `Reading Lab (${readings.length} lecturas)` },
      { href: '#/practice/writing', label: `Writing Lab (${writingTasks.length} escrituras)` },
    ],
  },
  {
    id: 'da',
    track: 'professional',
    name: 'Professional English',
    es: 'Inglés profesional: trabajo y análisis de datos',
    icon: 'data',
    sk: 'data',
    intro: 'La especialización, en tres bloques. Workplace English: las palabras de la oficina, del trabajo diario y del empleo. Work Communication: escuchar, hablar, leer y escribir en el trabajo (la oficina, trabajo remoto, reuniones, correos, tu experiencia). Data Analyst English: presentarte como analista, datos y limpieza, SQL, Excel y Power BI, métricas, estadística, gráficos, presentar hallazgos, reuniones, la entrevista, pedir acceso a datos, explicar tu proceso, explicar errores o retrasos, negociar plazos y presentar tu portafolio. Complementa al inglés general y no cuenta para tu nivel general.',
    topics: professional,
    links: [
      { href: '#/ruta/simulacro/pro', label: '🎯 Simulacro de Professional English (40 preguntas)' },
      { href: '#/practice/da', label: 'Todas las frases y términos' },
      { href: '#/practice/interview', label: 'Simulador de entrevista' },
    ],
  },
]

export const moduleById = (id: string) => MODULES.find((m) => m.id === id)
export const modulesOf = (track: Track) => MODULES.filter((m) => m.track === track)
export const trackOf = (t: Topic): Track => moduleById(t.moduleId)?.track ?? 'general'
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

/** Avance de un recorrido (General o Professional): temas dominados por nivel y ejercicios resueltos. */
export function trackSummary(track: Track, p: Profile, attempts: Attempt[]) {
  const topics = modulesOf(track).flatMap((m) => m.topics)
  const byLevel = new Map<Level, { mastered: number; topics: number }>()
  let mastered = 0
  let done = 0
  let total = 0
  for (const t of topics) {
    const st = topicState(t, p, attempts)
    const ok = st === 'dominado' || st === 'confirmado'
    const pr = topicProgress(t, attempts)
    done += pr.done
    total += pr.total
    if (ok) mastered++
    const l = byLevel.get(t.level) ?? { mastered: 0, topics: 0 }
    l.topics++
    if (ok) l.mastered++
    byLevel.set(t.level, l)
  }
  const levels = [...byLevel.entries()].sort(([a], [b]) => a.localeCompare(b)).map(([level, v]) => ({ level, ...v }))
  return { mastered, topics: topics.length, done, total, pct: total ? (100 * done) / total : 0, levels }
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
