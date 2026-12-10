// Genera los ejercicios (3 niveles) y la prueba de un tema de palabras y frases.
// Todo sale del propio contenido: palabra, traducción, ejemplo y frases del día.
import type { DaPhrase, Exercise, VocabWord, WordTopicSrc } from '../types'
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
  const add = (line: string, id: string) => {
    ex.push(line)
    ids.push(id)
  }
  words.forEach((w, i) => {
    const en = clean(w.word)
    const why = `"${en}" = ${esOf(w)}. Ejemplo: ${safe(w.example)}`
    // Guiados: qué significa
    const d = distractors(allEs, esOf(w), 2, `${src.id}g${i}`)
    if (d.length === 2) add(`C: ¿Qué significa "${en}"? | *${esOf(w)} ~ ${d.join(' ~ ')} | ${why}`, `${src.id}-w${i + 1}g`)
    // Práctica: completar el ejemplo
    const f = findIn(w.example, en)
    if (f) add(`F: ${safe(w.example.slice(0, f.at) + '___' + w.example.slice(f.at + f.text.length))} (${esOf(w)}) | ${safe(f.text)} | ${why}`, `${src.id}-w${i + 1}p`)
    // Retos: escribir la palabra en inglés sin opciones
    add(`T: Escribe en inglés | ${esOf(w)} | ${sameEs(w).join(' ~ ')} | ${why}`, `${src.id}-w${i + 1}r`)
  })
  phrases.forEach((p, i) => {
    const why = `${safe(p.phrase)} = ${safe(p.es)} (${safe(p.context)})`
    const d = distractors(allPh, safe(p.phrase), 2, `${src.id}pg${i}`)
    if (d.length === 2) add(`C: ¿Cómo dirías: "${safe(p.es)}"? | *${safe(p.phrase)} ~ ${d.join(' ~ ')} | ${why}`, `${src.id}-p${i + 1}g`)
    if (p.phrase.split(' ').length <= 12) add(`O: ${safe(p.phrase)} | ${why}`, `${src.id}-p${i + 1}p`)
    const k = keyWord(p.phrase)
    if (k) add(`F: ${safe(blank(p.phrase, k))} (${safe(p.es)}) | ${k} | ${why}`, `${src.id}-p${i + 1}f`)
    // Retos: escribir la frase completa a partir del español (se aceptan contracciones y sin puntuación)
    add(`T: Escribe la frase completa en inglés | ${safe(p.es)} | ${safe(p.phrase)} | ${why}`, `${src.id}-p${i + 1}r`)
  })
  const exercises = ex.map((l, k) => parseExercise(l, ids[k]))

  // Prueba: formatos distintos a la práctica (español → inglés con opciones, otra palabra de la frase, significado de la frase).
  const pool: [string, string][] = []
  words.forEach((w, i) => {
    const d = distractors(allEn, clean(w.word), 2, `${src.id}t${i}`).filter((x) => !sameEs(w).includes(x))
    if (d.length === 2) pool.push([`C: ¿Cómo se dice "${esOf(w)}" en inglés? | *${clean(w.word)} ~ ${d.join(' ~ ')} | "${clean(w.word)}" = ${esOf(w)}.`, `${src.id}-tw${i + 1}`])
  })
  phrases.forEach((p, i) => {
    const k = keyWord(p.phrase, 1)
    if (k) pool.push([`F: ${safe(blank(p.phrase, k))} (${safe(p.es)}) | ${k} | ${safe(p.phrase)}`, `${src.id}-tp${i + 1}`])
    const d = distractors(allPhEs, safe(p.es), 2, `${src.id}tm${i}`)
    if (d.length === 2) pool.push([`C: ¿Qué significa "${safe(p.phrase)}"? | *${safe(p.es)} ~ ${d.join(' ~ ')} | ${safe(p.context)}`, `${src.id}-tm${i + 1}`])
  })
  const test = shuffle(pool, seed(src.id)).map(([l, id]) => parseExercise(l, id))
  return { words, phrases, exercises, test }
}
