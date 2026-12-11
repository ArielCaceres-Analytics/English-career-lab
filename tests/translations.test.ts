import { describe, expect, test } from 'vitest'
import { MODULES } from '../src/lib/course'
import { fullSentence, translationFor } from '../src/lib/translate'
import { splitSentences, voiceScore } from '../src/lib/speech'

describe('traducciones', () => {
  test('cada ejercicio de Grammar con oración tiene su traducción al español', () => {
    const grammar = MODULES.find((m) => m.id === 'grammar')!
    const missing: string[] = []
    for (const t of grammar.topics)
      for (const e of [...t.exercises, ...t.test]) {
        const s = fullSentence(e)
        if (s && !translationFor(e)) missing.push(`${e.id}: ${s}`)
      }
    expect(missing).toEqual([])
  })

  test('cada ejercicio de los demás módulos muestra una traducción', () => {
    const missing: string[] = []
    for (const id of ['vocabulary', 'da', 'listening', 'speaking', 'readwrite']) {
      const m = MODULES.find((x) => x.id === id)!
      for (const t of m.topics)
        for (const e of [...t.exercises, ...t.test]) {
          // «¿Qué significa…?» y «¿Cómo se dice…?» ya muestran el español en las opciones.
          if (e.kind === 'choice' && /^(¿Qué significa|¿Cómo se dice|🎧 Escucha\. ¿Qué te dijeron)/.test(e.prompt)) continue
          if (!translationFor(e)) missing.push(`${e.id}: ${fullSentence(e) ?? e.explain}`)
        }
    }
    expect(missing).toEqual([])
  })

  test('arma la oración completa con mayúscula y contracciones pegadas', () => {
    expect(fullSentence({ id: 'x', kind: 'fill', prompt: '___ (be) she a data analyst?', answers: ['is'], explain: '' })).toBe('Is she a data analyst?')
    expect(fullSentence({ id: 'x', kind: 'fill', prompt: "I ___ (will) answer it.", answers: ["'ll"], explain: '' })).toBe("I'll answer it.")
    expect(translationFor({ id: 'x', kind: 'order', sentence: 'I am a data analyst.', explain: '' })?.es).toBe('Soy analista de datos.')
  })
})

describe('audio', () => {
  test('prefiere voces neuronales y de Google sobre las de escritorio', () => {
    const david = voiceScore({ name: 'Microsoft David - English (United States)', lang: 'en-US' })
    const aria = voiceScore({ name: 'Microsoft Aria Online (Natural) - English (United States)', lang: 'en-US' })
    const google = voiceScore({ name: 'Google US English', lang: 'en-US' })
    expect(aria).toBeGreaterThan(google)
    expect(google).toBeGreaterThan(david)
  })

  test('divide el texto en oraciones', () => {
    expect(splitSentences('Hi! I am Ariel. Are you ready?')).toEqual(['Hi!', 'I am Ariel.', 'Are you ready?'])
    expect(splitSentences('No final dot')).toEqual(['No final dot'])
  })
})
