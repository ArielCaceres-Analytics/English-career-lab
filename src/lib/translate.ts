/** Traducción al español de la oración de cada ejercicio (se muestra después de responder). */
import type { Exercise } from '../types'
import { normalize } from './normalize'
import { esGrammar } from '../content/es/grammar'
import { esVocab } from '../content/es/vocab'
import { esDa } from '../content/es/da'
import { esSkills } from '../content/es/skills'
import { daPhrases } from '../content'

/** Quita las instrucciones en español que van antes de la oración. */
function stripLabel(p: string): string {
  return p
    .replace(/^.*\bResponde:\s*/, '')
    .replace(/^🎧\s*Escucha y completa:\s*/, '')
    .replace(/^Completa la oración del modelo[^:]*:\s*/, '')
}

/** Clave para preguntas de comprensión sin oración: «pregunta => respuesta». */
export function questionKey(e: Exercise): string | null {
  return e.kind === 'choice' && !fullSentence(e) && /^[A-Z"]/.test(e.prompt) ? `${e.prompt} => ${e.options[e.answer]}` : null
}

/** Oración completa en inglés de un ejercicio, ya resuelta. null si el ejercicio no tiene una oración. */
export function fullSentence(e: Exercise): string | null {
  if (e.kind === 'order') return e.sentence
  if (e.kind === 'correct' || e.kind === 'transform') return e.answers[0]
  const ans = e.kind === 'choice' ? e.options[e.answer] : e.answers[0]
  if (e.prompt.includes('___')) {
    const s = stripLabel(e.prompt).replace(/\s*\([^)]*\)\s*/g, ' ').replace('___', ans).replace(/\s+/g, ' ').replace(/\s+([.,!?])/g, '$1').replace(/\s+'(ll|m|re|s|ve|d)\b/g, "'$1").trim()
    // Si el espacio estaba al inicio de una oración, va con mayúscula.
    return s.replace(/(^|[.!?]\s+)([a-z])/g, (_, a: string, b: string) => a + b.toUpperCase())
  }
  // «¿Cuál oración es correcta?»: la opción correcta es una oración completa.
  if (e.kind === 'choice' && /[.!?]$/.test(ans.trim()) && ans.trim().split(/\s+/).length >= 3) return ans.trim()
  return null
}

/** Formato: una línea por oración, «inglés | español». */
export function parseTranslations(src: string): Map<string, string> {
  const m = new Map<string, string>()
  for (const line of src.split('\n')) {
    const i = line.indexOf(' | ')
    if (i < 0) continue
    m.set(normalize(line.slice(0, i)), line.slice(i + 3).trim())
  }
  return m
}

let dict: Map<string, string> | undefined
function all(): Map<string, string> {
  if (dict) return dict
  dict = parseTranslations([esGrammar, esVocab, esDa, esSkills].join('\n'))
  // Las frases de Data Analyst ya traen su traducción en el contenido.
  for (const p of daPhrases) if (!dict.has(normalize(p.phrase))) dict.set(normalize(p.phrase), p.es)
  return dict
}

export function translationOf(sentence: string): string | undefined {
  return all().get(normalize(sentence))
}

/**
 * Traducción para mostrar después de responder.
 * example = true cuando la respuesta es una palabra suelta y se traduce su oración de ejemplo.
 */
export function translationFor(e: Exercise): { en: string; es: string; example?: boolean } | undefined {
  const en = fullSentence(e)
  const es = en ? translationOf(en) : undefined
  if (en && es) return { en, es }
  const q = questionKey(e)
  const qEs = q ? translationOf(q) : undefined
  if (q && qEs) return { en: q, es: qEs }
  const m = e.explain.match(/Ejemplo: (.+)$/)
  const exEs = m ? translationOf(m[1]) : undefined
  return m && exEs ? { en: m[1].trim(), es: exEs, example: true } : undefined
}
