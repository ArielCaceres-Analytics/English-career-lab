// «Tocar una palabra»: el significado de las palabras en inglés de un ejercicio, sin ir al traductor.
import { Fragment, useState } from 'react'
import type { VocabWord } from '../types'
import { dictionary as dict, displayWord, findWords, lookup, posEs, spoken } from '../lib/words'
import { Speak } from './ui'

const SKIP = new Set(['a', 'an', 'the', 'I'])

/** Partes de un enunciado: true = inglés (se puede tocar), false = instrucción o pista en español. */
export function splitPrompt(prompt: string, spanish = false): { text: string; en: boolean }[] {
  if (spanish) return [{ text: prompt, en: false }]
  const out: { text: string; en: boolean }[] = []
  const label = /^(.*\bResponde:\s*|🎧\s*Escucha y completa:\s*|Completa la oración del modelo[^:]*:\s*)/.exec(prompt)
  let rest = prompt
  if (label) {
    out.push({ text: label[0], en: false })
    rest = prompt.slice(label[0].length)
  }
  const esLike = /[¿¡áéíóúñ]|\b(qué|cómo|cuál|significa|escribe|completa|oración|palabra|elige|dirías)\b/i.test(rest.replace(/\([^)]*\)/g, ''))
  for (const part of rest.split(/(\([^)]*\))/)) {
    if (!part) continue
    if (part.startsWith('(')) out.push({ text: part, en: false })
    else if (esLike) part.split(/("[^"]+")/).forEach((q) => q && out.push({ text: q, en: q.startsWith('"') }))
    else out.push({ text: part, en: true })
  }
  return out
}

/** Significado de una palabra tal como aparece (isn't → is, Files → file). */
function tokenWord(t: string): VocabWord | undefined {
  const base = /n't$/i.test(t) ? t.slice(0, -3).replace(/^ca$/i, 'can').replace(/^wo$/i, 'will') : t.split("'")[0]
  if (SKIP.has(base) || base.length < 2) return undefined
  // Con mayúscula puede ser un nombre propio (Lima, United States): solo se busca tal cual o en plural simple.
  if (/^[A-Z]/.test(base)) return dict().get(base.toLowerCase()) ?? (base.endsWith('s') ? dict().get(base.slice(0, -1).toLowerCase()) : undefined) ?? (/^(Is|Are|Am|Was|Were|Does|Did|Has|Had)$/.test(base) ? lookup(base) : undefined)
  return lookup(base)
}

/** Texto en inglés con cada palabra conocida subrayada: al tocarla se muestra su significado. */
export function Glossed({ text, onPick, picked }: { text: string; onPick: (w: VocabWord) => void; picked?: VocabWord | null }) {
  const parts = text.split(/([A-Za-zÀ-ÿ]+(?:'[A-Za-z]+)?)/)
  return (
    <>
      {parts.map((p, i) => {
        const w = i % 2 === 1 ? tokenWord(p) : undefined
        if (!w) return <Fragment key={i}>{p}</Fragment>
        return (
          <button key={i} type="button" className={`gloss${picked?.id === w.id ? ' on' : ''}`} onClick={() => onPick(w)} title="Toca para ver qué significa">
            {p}
          </button>
        )
      })}
    </>
  )
}

/** Tarjeta con el significado de una palabra. */
export function WordInfo({ w, onClose }: { w: VocabWord; onClose?: () => void }) {
  return (
    <div className="word-info" role="status">
      <Speak text={spoken(w)} /> <b>{displayWord(w)}</b> <span className="muted small">({posEs(w.pos)})</span> — {w.es}
      <div className="muted small">Ejemplo: {w.example}</div>
      {onClose && (
        <button type="button" className="btn-link small" onClick={onClose}>
          Cerrar
        </button>
      )}
    </div>
  )
}

/** Botón «¿No conoces una palabra?» con la lista de palabras del ejercicio. */
export function WordsOfExercise({ text }: { text: string }) {
  const [open, setOpen] = useState(false)
  const words = findWords(text).filter((f) => !SKIP.has(f.base))
  if (!words.length) return null
  return (
    <div className="words-help">
      <button type="button" className="btn-link" onClick={() => setOpen(!open)} aria-expanded={open}>
        📖 {open ? 'Ocultar palabras' : words.length === 1 ? '¿No conoces una palabra? Ver su significado' : `¿No conoces una palabra? Ver las ${words.length} de este ejercicio`}
      </button>
      {open && (
        <ul className="words-help-list">
          {words.map((f) => (
            <li key={f.base}>
              <Speak text={spoken(f.entry)} /> <b>{displayWord(f.entry)}</b>
              {f.forms.some((x) => x.toLowerCase() !== f.entry.word.toLowerCase()) && <span className="muted small"> ({f.forms.join(', ')})</span>} — {f.entry.es}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
