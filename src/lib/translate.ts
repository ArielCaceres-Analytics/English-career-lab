/** Traducción al español de la oración de cada ejercicio (se muestra después de responder). */
import type { Exercise } from '../types'
import { normalize } from './normalize'
import { esGrammar } from '../content/es/grammar'

/** Oración completa en inglés de un ejercicio, ya resuelta. null si el ejercicio no tiene una oración. */
export function fullSentence(e: Exercise): string | null {
  if (e.kind === 'order') return e.sentence
  if (e.kind === 'correct' || e.kind === 'transform') return e.answers[0]
  const ans = e.kind === 'choice' ? e.options[e.answer] : e.answers[0]
  if (e.prompt.includes('___')) {
    const s = e.prompt.replace(/\s*\([^)]*\)\s*/g, ' ').replace('___', ans).replace(/\s+/g, ' ').replace(/\s+([.,!?])/g, '$1').replace(/\s+'(ll|m|re|s|ve|d)\b/g, "'$1").trim()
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
const all = () => (dict ??= parseTranslations([esGrammar].join('\n')))

export function translationOf(sentence: string): string | undefined {
  return all().get(normalize(sentence))
}

export function translationFor(e: Exercise): { en: string; es: string } | undefined {
  const en = fullSentence(e)
  if (!en) return undefined
  const es = translationOf(en)
  return es ? { en, es } : undefined
}
