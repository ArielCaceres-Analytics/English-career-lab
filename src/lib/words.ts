// Diccionario de palabras para los temas de Grammar y para «tocar una palabra» en los ejercicios.
// Sale del mismo vocabulario de la app (vocab1–5 y términos de Data Analyst): significado, categoría y ejemplo.
import { vocabOrder } from '../content'
import { esGrammar } from '../content/es/grammar'
import type { VocabWord } from '../types'

// Palabras tan básicas que se dan por sabidas desde el primer tema.
const TOO_BASIC = new Set(['a', 'an', 'the', 'I'])

const key = (w: string) => w.replace(/\s*\([^)]*\)\s*/g, ' ').trim().toLowerCase()

let dictCache: Map<string, VocabWord> | undefined
export function dictionary(): Map<string, VocabWord> {
  if (dictCache) return dictCache
  const m = new Map<string, VocabWord>()
  for (const w of vocabOrder) {
    const k = key(w.word)
    if (!m.has(k)) m.set(k, w)
  }
  dictCache = m
  return m
}

// Formas irregulares que no salen con reglas de terminación.
const IRREGULAR: Record<string, string> = {
  am: 'be', is: 'be', are: 'be', was: 'be', were: 'be', been: 'be', being: 'be',
  has: 'have', had: 'have', does: 'do', did: 'do', done: 'do', goes: 'go', went: 'go', gone: 'go',
  wrote: 'write', written: 'write', bought: 'buy', found: 'find', built: 'build', made: 'make', met: 'meet',
  got: 'get', took: 'take', taken: 'take', knew: 'know', known: 'know', gave: 'give', given: 'give', sent: 'send',
  thought: 'think', said: 'say', saw: 'see', seen: 'see', came: 'come', told: 'tell', felt: 'feel', left: 'leave',
  brought: 'bring', began: 'begin', ran: 'run', spoke: 'speak', spent: 'spend', paid: 'pay', read: 'read',
  forgot: 'forget', lost: 'lose', sold: 'sell', understood: 'understand', drove: 'drive', ate: 'eat',
  drank: 'drink', slept: 'sleep', woke: 'wake', chose: 'choose', broke: 'break', heard: 'hear', kept: 'keep',
  taught: 'teach', caught: 'catch', won: 'win', put: 'put', set: 'set', cut: 'cut', shut: 'shut', let: 'let',
  children: 'child', women: 'woman', men: 'man', people: 'person', feet: 'foot', teeth: 'tooth',
  better: 'good', best: 'good', worse: 'bad', worst: 'bad',
  rang: 'ring', rung: 'ring', flew: 'fly', flown: 'fly', rode: 'ride', ridden: 'ride', eaten: 'eat', driven: 'drive',
  swam: 'swim', swum: 'swim', sang: 'sing', sung: 'sing', farther: 'far', farthest: 'far',
  forgotten: 'forget', wore: 'wear', worn: 'wear', spoken: 'speak', stole: 'steal', stolen: 'steal', grew: 'grow', grown: 'grow',
  broken: 'break', fell: 'fall', fallen: 'fall', chosen: 'choose', bitten: 'bite', bit: 'bite', hidden: 'hide', hid: 'hide',
}
// Contracciones: la parte después del apóstrofo.
const CONTRACTION: Record<string, string> = { m: 'am', re: 'are', ll: 'will', ve: 'have', d: 'would' }
const NEG_BASE: Record<string, string> = { ca: 'can', wo: 'will', sha: 'shall' }

export interface Token {
  w: string
  /** Empieza con mayúscula en medio de la oración: nombre propio o marca (Lima, Excel, United States). */
  proper: boolean
}

/** Divide un texto en palabras en inglés, separando las contracciones (isn't → is + not). */
export function tokens(text: string): Token[] {
  const out: Token[] = []
  for (const m of text.matchAll(/(?<![\w'-])[A-Za-zÀ-ÿ]+(?:'[A-Za-z]+)?/g)) {
    const t = m[0]
    const before = text.slice(0, m.index).trimEnd()
    const proper = t !== 'I' && !t.startsWith("I'") && /^[A-Z]/.test(t) && before !== '' && !/[.!?:"(¿¡—–-]$/.test(before)
    if (/^o'clock$/i.test(t)) {
      out.push({ w: "o'clock", proper: false })
      continue
    }
    const neg = /^(.+)n't$/i.exec(t)
    if (neg) {
      out.push({ w: NEG_BASE[neg[1].toLowerCase()] ?? neg[1], proper: false }, { w: 'not', proper: false })
      continue
    }
    const [base, suf] = t.split("'")
    if (base.length > 1 || /^[aI]$/i.test(base)) out.push({ w: base, proper })
    if (suf && CONTRACTION[suf.toLowerCase()]) out.push({ w: CONTRACTION[suf.toLowerCase()], proper: false })
  }
  return out
}

/** Forma base de una palabra (files → file, working → work, went → go) si está en el diccionario. */
export function lemma(word: string): string {
  const w = word.toLowerCase()
  const d = dictionary()
  if (w === 'i') return 'I'
  if (IRREGULAR[w]) return IRREGULAR[w]
  if (d.has(w)) return w
  const rules: [string, string][] = [
    ['ies', 'y'], ['es', ''], ['s', ''], ['ied', 'y'], ['ed', ''], ['ed', 'e'], ['ing', ''], ['ing', 'e'],
    ['ier', 'y'], ['iest', 'y'], ['er', ''], ['er', 'e'], ['est', ''], ['est', 'e'], ['ly', ''], ['ily', 'y'],
  ]
  for (const [suf, rep] of rules) {
    if (w.length > suf.length + 1 && w.endsWith(suf) && d.has(w.slice(0, -suf.length) + rep)) return w.slice(0, -suf.length) + rep
  }
  // Consonante doble: stopped → stop, running → run, bigger → big.
  for (const suf of ['ed', 'ing', 'er', 'est']) {
    const b = w.slice(0, -suf.length)
    if (w.endsWith(suf) && b.length > 2 && b.at(-1) === b.at(-2) && d.has(b.slice(0, -1))) return b.slice(0, -1)
  }
  return w
}

export interface FoundWord {
  /** Clave en el diccionario (forma base). */
  base: string
  /** Formas tal como aparecen en el texto. */
  forms: string[]
  entry: VocabWord
}

/** Palabras del diccionario que aparecen en un texto, en orden. Junta términos de 2 o 3 palabras (data analyst). */
export function findWords(text: string, unknown?: Set<string>): FoundWord[] {
  const d = dictionary()
  const tk = tokens(text)
  const out = new Map<string, FoundWord>()
  const add = (base: string, form: string, entry: VocabWord) => {
    const f = out.get(base)
    if (f) {
      if (!f.forms.includes(form)) f.forms.push(form)
    } else out.set(base, { base, forms: [form], entry })
  }
  for (let i = 0; i < tk.length; i++) {
    let used = 0
    for (const n of [3, 2]) {
      if (i + n > tk.length) continue
      const parts = tk.slice(i, i + n).map((x) => x.w)
      const exact = parts.join(' ').toLowerCase()
      const lem = [...parts.slice(0, -1).map((p) => p.toLowerCase()), lemma(parts[n - 1])].join(' ')
      const k = d.has(exact) ? exact : d.has(lem) ? lem : null
      if (k) {
        add(k, parts.join(' '), d.get(k)!)
        used = n
        break
      }
    }
    if (used) {
      i += used - 1
      continue
    }
    const { w: t, proper } = tk[i]
    // Nombres propios y marcas (Lima, Ariel, United States) no son palabras por aprender, salvo que estén
    // tal cual en el diccionario (Monday, Excel, English).
    if (proper) {
      const e = d.get(t.toLowerCase())
      if (e) add(t.toLowerCase(), t, e)
      continue
    }
    const b = lemma(t)
    const e = d.get(b) ?? d.get(b.toLowerCase())
    if (e) add(b, t, e)
    else if (unknown && !/^[A-Z]/.test(t) && !TOO_BASIC.has(t)) unknown.add(t)
  }
  return [...out.values()]
}

const POS_ES: Record<string, string> = {
  'n.': 'sustantivo', 'v.': 'verbo', 'adj.': 'adjetivo', 'adv.': 'adverbio', 'prep.': 'preposición', 'pron.': 'pronombre',
  'conj.': 'conjunción', 'det.': 'determinante', 'num.': 'número', 'art.': 'artículo', 'abbr.': 'abreviatura', 'interj.': 'expresión',
}
export const posEs = (pos: string) => POS_ES[pos.split(/[ /]/)[0]] ?? pos

export const WORD_GROUPS = [
  { key: 'n', title: 'Personas, cosas y lugares', hint: 'sustantivos' },
  { key: 'v', title: 'Acciones', hint: 'verbos' },
  { key: 'adj', title: 'Cómo es algo', hint: 'adjetivos' },
  { key: 'other', title: 'Palabras que unen y acompañan', hint: 'pronombres, preposiciones, adverbios…' },
] as const
export function groupOf(w: VocabWord): (typeof WORD_GROUPS)[number]['key'] {
  const p = w.pos.split(/[ /]/)[0]
  if (p === 'n.') return 'n'
  if (p === 'v.' && !w.pos.includes('aux')) return 'v'
  if (p === 'adj.') return 'adj'
  return 'other'
}


export interface TopicWord extends FoundWord {
  /** Oración del tema donde aparece, con su traducción. */
  example?: { en: string; es: string }
}
export interface TopicWords {
  /** Palabras que aparecen por primera vez en este tema. */
  fresh: TopicWord[]
  /** Palabras que ya salieron en temas anteriores. */
  seen: TopicWord[]
  /** Palabras sin significado en el diccionario (los tests exigen que no haya ninguna). */
  unknown: string[]
}

let grammarCache: Record<string, TopicWords> | undefined
/** Palabras de cada tema de Grammar, a partir de todas sus oraciones (ejercicios y prueba). */
export function grammarWords(): Record<string, TopicWords> {
  if (grammarCache) return grammarCache
  const byTopic: [string, { en: string; es: string }[]][] = []
  for (const line of esGrammar.split('\n')) {
    const h = /^# (g\d\d)/.exec(line)
    if (h) byTopic.push([h[1], []])
    else if (byTopic.length && line.includes(' | ')) {
      const [en, es] = line.split(' | ')
      // Sin las instrucciones del ejercicio («Use the short form.», «Write the -ing form:»).
      byTopic.at(-1)![1].push({
        en: en.replace(/\s*Use the short form\.$/, '').replace(/^Write the -ing form:\s*/, '').trim(),
        es: es.replace(/\s*\(Usa la forma corta\.\)$/, '').replace(/^Forma -ing:\s*/, '').trim(),
      })
    }
  }
  const before = new Set<string>()
  const res: Record<string, TopicWords> = {}
  for (const [id, sents] of byTopic) {
    const unknown = new Set<string>()
    const all = new Map<string, TopicWord>()
    for (const s of sents) {
      for (const f of findWords(s.en, unknown)) {
        if (TOO_BASIC.has(f.base)) continue
        const cur = all.get(f.base)
        if (cur) {
          f.forms.forEach((x) => !cur.forms.some((y) => y.toLowerCase() === x.toLowerCase()) && cur.forms.push(x))
          // Ejemplo: la oración más corta (más fácil de entender) donde aparece.
          if (s.en.length < (cur.example?.en.length ?? Infinity) && !s.en.includes('→')) cur.example = s
        }
        else all.set(f.base, { ...f, example: s })
      }
    }
    const list = [...all.values()]
    res[id] = { fresh: list.filter((w) => !before.has(w.base)), seen: list.filter((w) => before.has(w.base)), unknown: [...unknown] }
    list.forEach((w) => before.add(w.base))
  }
  grammarCache = res
  return res
}

/** Busca una palabra suelta (al tocarla en un ejercicio). */
export function lookup(word: string): VocabWord | undefined {
  const d = dictionary()
  return d.get(lemma(word)) ?? d.get(word.toLowerCase())
}

/** Muestra la palabra como en el diccionario, con los días y meses en mayúscula. */
export function displayWord(w: VocabWord): string {
  const s = w.word
  return /^(monday|tuesday|wednesday|thursday|friday|saturday|sunday|january|february|march|april|june|july|august|september|october|november|december|may \(month\)|english|spanish)$/.test(s) ? s[0].toUpperCase() + s.slice(1) : s
}
export const spoken = (w: VocabWord) => w.word.replace(/\s*\(.*\)/, '')
