// Genera los ejercicios (3 niveles) y la prueba de un tema de palabras y frases.
// Todo sale del propio contenido: palabra, traducción, ejemplo y frases del día.
import type { DaPhrase, Dialogue, Exercise, ExerciseMedia, Level, MediaTopicSrc, Reading, SpeakingTask, VocabWord, WordTopicSrc, WritingTask } from '../types'
import { parseExercise } from './parse'
import { shuffle } from './normalize'

function seed(s: string) {
  let h = 2166136261
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619)
  return h >>> 0
}
// Días, meses e idiomas van con mayúscula en inglés (en el vocabulario están en minúscula).
const PROPER = /^(monday|tuesday|wednesday|thursday|friday|saturday|sunday|january|february|march|april|may|june|july|august|september|october|november|december|english|spanish)$/i
const clean = (w: string) => {
  const s = w.replace(/\s*\([^)]*\)\s*/g, '').trim()
  return PROPER.test(s) ? s[0].toUpperCase() + s.slice(1) : s
}
const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
// Los separadores del formato compacto no pueden aparecer dentro de un campo.
const safe = (s: string) => s.replace(/ \| /g, ' / ').replace(/ ~ /g, ' - ')

/** Elige n distractores distintos de la respuesta y entre sí. */
function distractors(pool: string[], correct: string, n: number, key: string) {
  const seen = new Set([correct.toLowerCase()])
  const out: string[] = []
  for (const x of shuffle(pool, seed(key))) {
    if (seen.has(x.toLowerCase())) continue
    seen.add(x.toLowerCase())
    out.push(x)
    if (out.length === n) break
  }
  return out
}

/** Busca la palabra (con posibles terminaciones: filtered, increased…) dentro del ejemplo. */
function findIn(sentence: string, word: string) {
  const re = new RegExp(`\\b${clean(word).split(/\s+/).map((t) => esc(t) + '\\w*').join('\\s+')}\\b`, 'i')
  const m = re.exec(sentence)
  return m ? { text: m[0], at: m.index } : null
}

/** Palabra clave de una frase para el ejercicio de completar (la más larga, o la n-ésima más larga). */
function keyWord(phrase: string, rank = 0) {
  const words = phrase.match(/[A-Za-z][A-Za-z'-]{3,}/g) ?? []
  const sorted = [...new Set(words)].sort((a, b) => b.length - a.length)
  return sorted[Math.min(rank, sorted.length - 1)]
}
const blank = (phrase: string, w: string) => phrase.replace(new RegExp(`\\b${esc(w)}\\b`), '___')

export interface BuiltWordTopic {
  words: VocabWord[]
  phrases: DaPhrase[]
  exercises: Exercise[]
  test: Exercise[]
  /** Pronunciación de la palabra o frase de cada ejercicio. */
  media: Record<string, ExerciseMedia>
}

export function buildWordTopic(src: WordTopicSrc, lookup: Map<string, VocabWord>, phraseLookup: Map<string, DaPhrase>): BuiltWordTopic {
  const words = src.words
    .split(',')
    .map((w) => w.trim())
    .filter(Boolean)
    .map((w) => {
      const v = lookup.get(w.toLowerCase())
      if (!v) throw new Error(`${src.id}: la palabra "${w}" no está en el vocabulario`)
      return v
    })
  const phrases = (src.phrases ?? '')
    .split('\n')
    .map((p) => p.trim())
    .filter(Boolean)
    .map((p) => {
      const v = phraseLookup.get(p)
      if (!v) throw new Error(`${src.id}: la frase "${p}" no está en daPhrases`)
      return v
    })
  const esOf = (w: VocabWord) => safe(w.es)
  const allEs = words.map(esOf)
  const allEn = words.map((w) => clean(w.word))
  const allPh = phrases.map((p) => safe(p.phrase))
  const allPhEs = phrases.map((p) => safe(p.es))
  // Palabras del tema que comparten traducción: todas se aceptan como respuesta.
  const sameEs = (w: VocabWord) => words.filter((x) => x.es === w.es).map((x) => clean(x.word))

  const ex: string[] = []
  const ids: string[] = []
  const media: Record<string, ExerciseMedia> = {}
  const add = (line: string, id: string, m?: ExerciseMedia) => {
    ex.push(line)
    ids.push(id)
    if (m) media[id] = m
  }
  // El audio se muestra antes de responder solo si la palabra en inglés ya está a la vista.
  const before = (say: string): ExerciseMedia => ({ say, sayBefore: true })
  const after = (say: string): ExerciseMedia => ({ say })
  words.forEach((w, i) => {
    const en = clean(w.word)
    const why = `"${en}" = ${esOf(w)}. Ejemplo: ${safe(w.example)}`
    // Guiados: qué significa
    const d = distractors(allEs, esOf(w), 2, `${src.id}g${i}`)
    if (d.length === 2) add(`C: ¿Qué significa "${en}"? | *${esOf(w)} ~ ${d.join(' ~ ')} | ${why}`, `${src.id}-w${i + 1}g`, before(en))
    // Práctica: completar el ejemplo
    const f = findIn(w.example, en)
    if (f) add(`F: ${safe(w.example.slice(0, f.at) + '___' + w.example.slice(f.at + f.text.length))} (${esOf(w)}) | ${safe(f.text)} | ${why}`, `${src.id}-w${i + 1}p`, after(en))
    // Retos: escribir la palabra en inglés sin opciones
    add(`T: Escribe en inglés | ${esOf(w)} | ${sameEs(w).join(' ~ ')} | ${why}`, `${src.id}-w${i + 1}r`, after(en))
  })
  phrases.forEach((p, i) => {
    const why = `${safe(p.phrase)} = ${safe(p.es)} (${safe(p.context)})`
    const d = distractors(allPh, safe(p.phrase), 2, `${src.id}pg${i}`)
    if (d.length === 2) add(`C: ¿Cómo dirías: "${safe(p.es)}"? | *${safe(p.phrase)} ~ ${d.join(' ~ ')} | ${why}`, `${src.id}-p${i + 1}g`, { say: p.phrase, optionAudio: true })
    if (p.phrase.split(' ').length <= 12) add(`O: ${safe(p.phrase)} | ${why}`, `${src.id}-p${i + 1}p`, after(p.phrase))
    const k = keyWord(p.phrase)
    if (k) add(`F: ${safe(blank(p.phrase, k))} (${safe(p.es)}) | ${k} | ${why}`, `${src.id}-p${i + 1}f`, after(p.phrase))
    // Retos: escribir la frase completa a partir del español (se aceptan contracciones y sin puntuación)
    add(`T: Escribe la frase completa en inglés | ${safe(p.es)} | ${safe(p.phrase)} | ${why}`, `${src.id}-p${i + 1}r`, after(p.phrase))
  })
  const exercises = ex.map((l, k) => parseExercise(l, ids[k]))

  // Prueba: formatos distintos a la práctica (español → inglés con opciones, otra palabra de la frase, significado de la frase).
  const pool: [string, string][] = []
  words.forEach((w, i) => {
    const d = distractors(allEn, clean(w.word), 2, `${src.id}t${i}`).filter((x) => !sameEs(w).includes(x))
    if (d.length === 2) pool.push([`C: ¿Cómo se dice "${esOf(w)}" en inglés? | *${clean(w.word)} ~ ${d.join(' ~ ')} | "${clean(w.word)}" = ${esOf(w)}.`, `${src.id}-tw${i + 1}`])
    media[`${src.id}-tw${i + 1}`] = { say: clean(w.word), optionAudio: true }
  })
  phrases.forEach((p, i) => {
    const k = keyWord(p.phrase, 1)
    if (k) pool.push([`F: ${safe(blank(p.phrase, k))} (${safe(p.es)}) | ${k} | ${safe(p.phrase)}`, `${src.id}-tp${i + 1}`])
    media[`${src.id}-tp${i + 1}`] = after(p.phrase)
    const d = distractors(allPhEs, safe(p.es), 2, `${src.id}tm${i}`)
    if (d.length === 2) pool.push([`C: ¿Qué significa "${safe(p.phrase)}"? | *${safe(p.es)} ~ ${d.join(' ~ ')} | ${safe(p.context)}`, `${src.id}-tm${i + 1}`])
    media[`${src.id}-tm${i + 1}`] = before(p.phrase)
  })
  const test = shuffle(pool, seed(src.id)).map(([l, id]) => parseExercise(l, id))
  return { words, phrases, exercises, test, media }
}

// ───────────── Temas de Listening, Speaking y Reading & Writing ─────────────

export interface MediaItem {
  href: string
  title: string
  titleEs: string
  level: Level
  icon: string
}
export interface BuiltMediaTopic {
  exercises: Exercise[]
  test: Exercise[]
  media: Record<string, ExerciseMedia>
  items: MediaItem[]
}
export interface MediaContent {
  dialogues: Dialogue[]
  readings: Reading[]
  speaking: SpeakingTask[]
  writing: WritingTask[]
}

const nWords = (s: string) => s.split(/\s+/).filter(Boolean).length
/** Frases que se pueden dictar: sin números ni tildes (se escriben distinto según la persona). */
const dictable = (s: string) => !s.includes(":") && nWords(s) >= 3 && nWords(s) <= 12 && !/\d/.test(s) && !/[^\x20-\x7E]/.test(s)
const orderable = (s: string) => nWords(s) >= 4 && nWords(s) <= 12 && !/[^\x20-\x7E]/.test(s)
const sentences = (text: string) =>
  text
    .split(/\n+|(?<=[.!?])\s+(?=[A-Z])/)
    .map((s) => s.trim())
    .filter(Boolean)

export function buildMediaTopic(src: MediaTopicSrc, c: MediaContent): BuiltMediaTopic {
  const get = <T extends { id: string }>(list: T[], ids: string[] | undefined, what: string) =>
    (ids ?? []).map((id) => {
      const x = list.find((y) => y.id === id)
      if (!x) throw new Error(`${src.id}: no existe ${what} ${id}`)
      return x
    })
  const exercises: Exercise[] = []
  const test: Exercise[] = []
  const media: Record<string, ExerciseMedia> = {}
  const items: MediaItem[] = []
  const put = (to: Exercise[], line: string, id: string, m?: ExerciseMedia) => {
    to.push(parseExercise(line, id))
    if (m) media[id] = m
  }
  const fill = (to: Exercise[], s: string, id: string, intro: string, m?: ExerciseMedia, rank = 0) => {
    const k = keyWord(s, rank)
    if (k) put(to, `F: ${intro}${safe(blank(s, k))} | ${k} | ${safe(s)}`, id, m)
  }
  const dictation = (to: Exercise[], s: string, id: string, instruction = 'Escribe exactamente lo que escuchas') =>
    put(to, `T: ${instruction} | 🎧 Escucha la frase (puedes repetirla en lento). | ${safe(s)} | ${safe(s)}`, id, { audio: s })

  // Listening: comprensión del diálogo (con audio), escuchar y completar, dictado.
  for (const d of get(c.dialogues, src.dialogues, 'el diálogo')) {
    items.push({ href: `#/practice/listening/${d.id}`, title: d.title, titleEs: d.titleEs, level: d.level, icon: '🎧' })
    const m: ExerciseMedia = { audio: d.lines.map((l) => l.text).join(' '), text: d.lines.map((l) => `${l.speaker}: ${l.text}`).join('\n'), textTitle: `Transcripción: ${d.title}`, textOpen: false }
    d.questions.forEach((q, i) => {
      const e = { ...q, explain: q.explain || `Escucha otra vez «${d.title}» y lee la transcripción.` }
      ;(i < d.questions.length - 1 ? exercises : test).push(e)
      media[e.id] = m
    })
    const lines = shuffle(d.lines.map((l) => l.text).filter(dictable), seed(d.id))
    lines.slice(0, 2).forEach((s, k) => fill(exercises, s, `${d.id}-lf${k + 1}`, '🎧 Escucha y completa: ', { audio: s }))
    if (lines[2]) dictation(exercises, lines[2], `${d.id}-ld1`)
    if (lines[3]) fill(test, lines[3], `${d.id}-tf1`, '🎧 Escucha y completa: ', { audio: lines[3] })
    if (lines[4]) dictation(test, lines[4], `${d.id}-td1`)
  }

  // Speaking: elegir la respuesta, armarla, y escribir la respuesta modelo que escuchas.
  const tasks = get(c.speaking, src.speaking, 'el role-play')
  const turns = tasks.flatMap((t) => t.turns.filter((x) => x.model).map((x, i) => ({ ...x, id: `${t.id}-t${i + 1}`, ctx: t.context })))
  for (const t of tasks) items.push({ href: `#/practice/speaking/${t.id}`, title: t.title, titleEs: t.titleEs, level: t.level, icon: '🎙️' })
  const models = turns.map((x) => safe(x.model))
  const prompts = turns.map((x) => safe(x.prompt))
  turns.forEach((x) => {
    const said = `Te dicen: «${safe(x.prompt)}»`
    const why = `Respuesta modelo: ${safe(x.model)}`
    const d = distractors(models, safe(x.model), 2, `${x.id}g`)
    if (d.length === 2) put(exercises, `C: ${said} ¿Qué respondes? | *${safe(x.model)} ~ ${d.join(' ~ ')} | ${why}`, `${x.id}g`, { audio: x.prompt })
    if (orderable(x.model)) put(exercises, `O: ${safe(x.model)} | ${why}`, `${x.id}p`, { text: `${x.prompt}\n(${x.ctx})`, textTitle: 'Te dicen', textOpen: true })
    else fill(exercises, x.model, `${x.id}p`, `${said} Responde: `)
    if (dictable(x.model)) dictation(exercises, x.model, `${x.id}r`, 'Escucha la respuesta modelo y escríbela')
    const dp = distractors(prompts, safe(x.prompt), 2, `${x.id}tc`)
    if (dp.length === 2) put(test, `C: 🎧 Escucha. ¿Qué te dijeron? | *${safe(x.prompt)} ~ ${dp.join(' ~ ')} | ${safe(x.prompt)}`, `${x.id}tc`, { audio: x.prompt })
    fill(test, x.model, `${x.id}tf`, `${said} Responde: `, undefined, 1)
  })

  // Reading & Writing: preguntas sobre el texto (que se muestra), ordenar oraciones, dictado de oraciones modelo.
  for (const r of get(c.readings, src.readings, 'la lectura')) {
    items.push({ href: `#/practice/reading/${r.id}`, title: r.title, titleEs: r.titleEs, level: r.level, icon: '📖' })
    const m: ExerciseMedia = { text: r.text, textTitle: `Lee: ${r.title}`, textOpen: true }
    r.questions.forEach((q, i) => {
      const e = { ...q, explain: q.explain || `Busca la respuesta en «${r.title}».` }
      ;(i < 3 ? exercises : test).push(e)
      media[e.id] = m
    })
    const ss = shuffle(sentences(r.text).filter(orderable), seed(r.id))
    ss.slice(0, 2).forEach((s, k) => put(exercises, `O: ${safe(s)} | Oración de «${safe(r.title)}».`, `${r.id}-ro${k + 1}`))
    if (ss[2]) put(test, `O: ${safe(ss[2])} | Oración de «${safe(r.title)}».`, `${r.id}-to1`)
    const dr = sentences(r.text).filter((s) => dictable(s) && !ss.slice(0, 3).includes(s))
    if (dr[0]) dictation(exercises, dr[0], `${r.id}-rd1`, 'Escucha una oración de la lectura y escríbela')
    if (dr[1]) dictation(test, dr[1], `${r.id}-td1`, 'Escucha una oración de la lectura y escríbela')
  }
  for (const w of get(c.writing, src.writing, 'la escritura')) {
    items.push({ href: `#/practice/writing/${w.id}`, title: w.title, titleEs: w.prompt, level: w.level, icon: '✍️' })
    const ss = shuffle(sentences(w.model), seed(w.id))
    const intro = `Completa la oración del modelo («${safe(w.title)}»): `
    const dict = ss.filter(dictable)
    const rest = ss.filter((s) => !dict.includes(s))
    dict.slice(0, 2).forEach((s, k) => dictation(exercises, s, `${w.id}-wd${k + 1}`, 'Escucha la oración modelo y escríbela'))
    ;[...rest, ...dict.slice(2)].slice(0, 2).forEach((s, k) => fill(exercises, s, `${w.id}-wf${k + 1}`, intro))
    if (dict[2]) dictation(test, dict[2], `${w.id}-twd`, 'Escucha la oración modelo y escríbela')
    if (ss[0]) fill(test, ss[0], `${w.id}-twf`, intro, undefined, 1)
  }

  return { exercises, test: shuffle(test, seed(src.id)), media, items }
}
