export type Level = 'A1' | 'A2' | 'B1' | 'B2'
export type Skill = 'grammar' | 'vocabulary' | 'listening' | 'reading' | 'speaking' | 'writing'

export const SKILL_ES: Record<Skill, string> = {
  grammar: 'Gramática',
  vocabulary: 'Vocabulario',
  listening: 'Comprensión auditiva',
  reading: 'Lectura',
  speaking: 'Speaking',
  writing: 'Escritura',
}

/** Ejercicio autocorregible. Todos se generan desde el formato compacto de src/lib/parse.ts */
export type Exercise =
  | { id: string; kind: 'choice'; prompt: string; options: string[]; answer: number; explain: string; audio?: boolean }
  | { id: string; kind: 'fill'; prompt: string; answers: string[]; explain: string }
  | { id: string; kind: 'order'; sentence: string; explain: string }
  | { id: string; kind: 'transform'; instruction: string; prompt: string; answers: string[]; explain: string }
  | { id: string; kind: 'correct'; prompt: string; answers: string[]; explain: string }

export interface GrammarTopic {
  id: string
  level: Level
  title: string
  titleEs: string
  theory: string
  exercises: Exercise[]
}

export interface VocabWord {
  id: string
  word: string
  pos: string
  es: string
  example: string
  da?: boolean
}

export interface Dialogue {
  id: string
  title: string
  titleEs: string
  level: Level
  area: 'daily' | 'work'
  lines: { speaker: string; text: string }[]
  questions: Exercise[]
}

export interface Reading {
  id: string
  title: string
  titleEs: string
  level: Level
  text: string
  questions: Exercise[]
}

export interface SpeakingTask {
  id: string
  title: string
  titleEs: string
  level: Level
  context: string
  turns: { prompt: string; model: string }[]
}

export interface InterviewQuestion {
  id: string
  question: string
  es: string
  modelA2: string
  modelB1: string
  tip: string
}

export interface DaPhrase {
  id: string
  phrase: string
  es: string
  context: string
}

export interface WritingTask {
  id: string
  level: Level
  title: string
  prompt: string
  minWords: number
  maxWords: number
  checks: { label: string; pattern: string; flags?: string; hint: string }[]
  model: string
}

/** Registro de cada respuesta. Es la única fuente de las estadísticas. */
export interface Attempt {
  id?: number
  ts: number
  date: string
  skill: Skill
  itemId: string
  topicId?: string
  correct: boolean
  given?: string
  expected?: string
  /** Proporción 0–1 cuando la respuesta tiene puntaje parcial (dictado, coincidencia de palabras). */
  score?: number
  source: 'lesson' | 'practice' | 'diagnostic' | 'test' | 'review'
}

export interface Card {
  id: string
  kind: 'vocab' | 'error'
  due: string
  interval: number
  ease: number
  reps: number
  lapses: number
  lastReview?: string
  created: string
}

export interface DayLog {
  date: string
  seconds: number
  activities: number
}

export interface DiagnosticResult {
  date: string
  level: Level
  label: string
  byLevel: Record<Level, { correct: number; total: number }>
  bySkill: Record<string, { correct: number; total: number }>
  weak: Skill[]
  /** Unidad de la Ruta en la que conviene empezar ('a1-1' … 'a1-6', o 'a2' si las A1 salieron bien: se empieza en la unidad A2-1). */
  startUnit?: string
}

export type StepKey = 'review' | 'grammar' | 'listening' | 'output' | 'da'
export type WeekendStepKey = 'reading1' | 'reading2' | 'review' | 'test' | 'conversation' | 'interview'

export interface Profile {
  startDate: string
  diagnostic?: DiagnosticResult
  newWordsPerDay: number
  voiceURI?: string
  rate: number
  /** Versión de los ajustes de audio (para migrar la velocidad por defecto). */
  audioV?: number
  lessons: Record<number, { steps: Partial<Record<StepKey, boolean>>; completed?: string; introduced?: number }>
  weekends: Record<number, { steps: Partial<Record<WeekendStepKey, boolean>>; testScore?: number }>
  introducedWords: number
  /** Avance por tema de los módulos (pruebas de dominio, confirmaciones). */
  topics?: Record<string, TopicRecord>
  /** Último tema abierto, para «Continuar donde lo dejaste». */
  lastTopic?: string
  /** Palabras que marcaste como «ya la sé» en «Palabras del tema» (forma base en minúscula). */
  knownWords?: string[]
}

/** Contenido de estudio de un tema de gramática (src/content/grammarCourse*.ts). */
export interface Ficha {
  grupo: string
  titulo: string
  resumen: string
  para: string
  estructura: string
  ojo: string
  ejemplos: string[]
}

export interface GrammarCourse {
  id: string
  porque: string
  antes: string[]
  pista: string
  fichas: Ficha[]
  ejemplo: { enunciado: string; pasos: string[]; resultado: string; porque: string }
  prueba: string
}

/** Resultado de una prueba de dominio o de una confirmación. */
export interface TestResult {
  date: string
  ts: number
  ok: number
  total: number
  passed: boolean
  /** Aciertos por habilidad (simulacros de nivel). */
  bySkill?: Record<string, { ok: number; total: number }>
}

export interface TopicRecord {
  tests: TestResult[]
  confirmations: TestResult[]
  /** Último nivel de ejercicios que abriste en el tema. */
  level?: 'guiado' | 'practica' | 'reto'
}

/** Tema de un módulo de palabras y frases (Vocabulary, Data Analyst English). */
export interface WordTopicSrc {
  id: string
  level: Level
  title: string
  titleEs: string
  /** Palabras o términos separados por coma, tal como están en el vocabulario. */
  words: string
  /** Frases exactas de daPhrases, una por línea. */
  phrases?: string
  porque: string
  antes: string[]
  pista: string
  fichas: Ficha[]
  ejemplo: { enunciado: string; pasos: string[]; resultado: string; porque: string }
  links?: { href: string; label: string }[]
}

/** Tema de Listening, Speaking o Reading & Writing: agrupa material existente por situación. */
export interface MediaTopicSrc {
  id: string
  level: Level
  title: string
  titleEs: string
  dialogues?: string[]
  speaking?: string[]
  readings?: string[]
  writing?: string[]
  porque: string
  antes: string[]
  pista: string
  fichas: Ficha[]
  ejemplo: { enunciado: string; pasos: string[]; resultado: string; porque: string }
  links?: { href: string; label: string }[]
}

/** Lo que acompaña a un ejercicio: audio que se escucha y/o texto que se lee. */
export interface ExerciseMedia {
  audio?: string
  /** Palabra o frase para escuchar su pronunciación (temas de palabras). */
  say?: string
  /** true: el botón de pronunciación se muestra antes de responder (la palabra ya está a la vista). */
  sayBefore?: boolean
  /** Las opciones están en inglés: cada una lleva su botón para escucharla. */
  optionAudio?: boolean
  text?: string
  textTitle?: string
  textOpen?: boolean
}
