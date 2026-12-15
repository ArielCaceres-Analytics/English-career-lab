import { describe, expect, test } from 'vitest'
import { MODULES, TOPIC_ORDER } from '../src/lib/course'
import { findWords, grammarWords, lemma, tokens } from '../src/lib/words'
import { splitPrompt } from '../src/components/WordHelp'

describe('palabras del tema', () => {
  test('cada tema de Grammar tiene su lista y todas las palabras tienen significado', () => {
    const g = grammarWords()
    // En el orden del módulo: las palabras nuevas aparecen en el primer tema (según TOPIC_ORDER) que las usa.
    expect(Object.keys(g)).toEqual(TOPIC_ORDER.grammar)
    for (const [id, t] of Object.entries(g)) {
      expect(t.unknown, `${id}: palabras sin significado (agrégalas en src/content/vocab5.ts)`).toEqual([])
      expect(t.fresh.length, id).toBeGreaterThan(0)
      for (const w of t.fresh) expect(w.example?.es, `${id} ${w.base}`).toBeTruthy()
    }
  })

  test('una palabra nueva no se repite en un tema posterior', () => {
    const seen = new Set<string>()
    for (const t of Object.values(grammarWords())) {
      for (const w of t.fresh) {
        expect(seen.has(w.base), w.base).toBe(false)
        seen.add(w.base)
      }
    }
  })

  test('reconoce formas, contracciones y nombres propios', () => {
    expect(lemma('files')).toBe('file')
    expect(lemma('stopped')).toBe('stop')
    expect(lemma('went')).toBe('go')
    expect(tokens("She isn't here.").map((t) => t.w)).toEqual(['She', 'is', 'not', 'here'])
    const f = findWords('My coworkers are from the United States.').map((x) => x.base)
    expect(f).toContain('coworker')
    expect(f).not.toContain('unit')
    expect(findWords('I am a data analyst.').map((x) => x.base)).toContain('data analyst')
    expect(findWords('He is my manager.').find((x) => x.base === 'manager')?.entry.es).toMatch(/jefe/)
  })

  test('solo se puede tocar el inglés del enunciado', () => {
    expect(splitPrompt('¿Qué significa "manager"?').filter((p) => p.en).map((p) => p.text)).toEqual(['"manager"'])
    expect(splitPrompt('I ___ (be) from Peru.').filter((p) => p.en).map((p) => p.text.trim())).toEqual(['I ___', 'from Peru.'])
    expect(splitPrompt('uno', true).some((p) => p.en)).toBe(false)
  })
})

describe('pronunciación en los temas de palabras', () => {
  test('cada ejercicio y pregunta de prueba de Vocabulary y Data English tiene su audio', () => {
    for (const id of ['vocabulary', 'da']) {
      for (const t of MODULES.find((m) => m.id === id)!.topics.filter((t) => t.skill === 'vocabulary'))
        for (const e of [...t.exercises, ...t.test]) expect(t.media?.[e.id]?.say, e.id).toBeTruthy()
    }
  })
})
