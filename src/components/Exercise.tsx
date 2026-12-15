import { useMemo, useState } from 'react'
import type { Attempt, Exercise, ExerciseMedia, Skill } from '../types'
import { matches, normalize, shuffle } from '../lib/normalize'
import { useStore } from '../store'
import { Progress, Speak } from './ui'
import { fullSentence, translationFor } from '../lib/translate'
import type { VocabWord } from '../types'
import { Glossed, splitPrompt, WordInfo, WordsOfExercise } from './WordHelp'

// Ejercicios que preguntan justo el significado: la ayuda de palabras aparece recién al responder.
const ASKS_MEANING = /significa|¿Cómo se dice|¿Cómo dirías|Escribe en inglés|Escribe la frase/

const KIND_ES: Record<Exercise['kind'], string> = {
  choice: 'Elige la opción correcta',
  fill: 'Completa el espacio',
  order: 'Ordena las palabras',
  transform: 'Transforma la oración',
  correct: 'Corrige el error',
}

export function expectedText(e: Exercise): string {
  switch (e.kind) {
    case 'choice':
      return e.options[e.answer]
    case 'order':
      return e.sentence
    default:
      return e.answers[0]
  }
}

/** Una pregunta: muestra el ejercicio, valida y explica en español. */
export function ExerciseView({ ex, onAnswered, audio, hints, media }: { ex: Exercise; onAnswered: (correct: boolean, given: string) => void; audio?: string; hints?: string[]; media?: ExerciseMedia }) {
  const sound = audio ?? media?.audio
  const [shown, setShown] = useState(0)
  const [given, setGiven] = useState('')
  const [pickedOpt, setPicked] = useState<number | null>(null)
  const [built, setBuilt] = useState<number[]>([])
  const [result, setResult] = useState<null | boolean>(null)
  const tokens = useMemo(() => (ex.kind === 'order' ? shuffle(ex.sentence.split(' ')) : []), [ex])
  const [picked, setWord] = useState<VocabWord | null>(null)

  const check = (choice?: number) => {
    let ok = false
    let g = ''
    if (ex.kind === 'choice') {
      const i = choice ?? pickedOpt
      if (i === null || i === undefined) return
      ok = i === ex.answer
      g = ex.options[i]
      setPicked(i)
    } else if (ex.kind === 'order') {
      g = built.map((i) => tokens[i]).join(' ')
      ok = normalize(g) === normalize(ex.sentence)
    } else {
      g = given
      if (!g.trim()) return
      ok = matches(g, ex.answers)
    }
    setResult(ok)
    onAnswered(ok, g)
  }

  const done = result !== null
  const sentence = fullSentence(ex)
  const tr = done ? translationFor(ex) : undefined
  const instruction = ex.kind === 'transform' ? ex.instruction : ''
  const asksMeaning = ASKS_MEANING.test(ex.kind === 'order' ? '' : ex.prompt) || ASKS_MEANING.test(instruction)
  const help = done || !asksMeaning
  const promptParts = ex.kind === 'order' ? [] : splitPrompt(ex.prompt, /Escribe (en inglés|la frase)/.test(instruction))
  const optionsEn = ex.kind === 'choice' && !/significa/.test(ex.prompt)
  const visibleEn = [
    ...promptParts.filter((p) => p.en).map((p) => p.text),
    ...(optionsEn ? ex.options : []),
    ...(ex.kind === 'order' ? [ex.sentence] : []),
    ...(done && sentence ? [sentence] : []),
  ].join(' . ')
  const say = media?.say

  return (
    <div className="exercise">
      <p className="kind">{ex.kind === 'transform' ? ex.instruction : KIND_ES[ex.kind]}</p>
      {sound && (
        <div className="audio-row">
          <Speak text={sound} label="Escuchar" />
          <Speak text={sound} rate={0.65} label="Lento" />
        </div>
      )}
      {media?.text && (
        <details className="ctx" open={media.textOpen}>
          <summary>{media.textTitle ?? 'Texto'}</summary>
          <div className="ctx-text">{media.text}</div>
        </details>
      )}
      {ex.kind !== 'order' && (
        <p className="prompt">
          {help
            ? promptParts.map((p, k) => (p.en ? <Glossed key={k} text={p.text} picked={picked} onPick={(w) => setWord(picked?.id === w.id ? null : w)} /> : <span key={k}>{p.text}</span>))
            : ex.prompt}
        </p>
      )}
      {picked && help && <WordInfo w={picked} onClose={() => setWord(null)} />}
      {say && (media?.sayBefore || done) && (
        <div className="audio-row">
          <Speak text={say} label={`Escuchar «${say.length > 40 ? 'la frase' : say}»`} />
          <Speak text={say} rate={0.6} label="Lento" />
        </div>
      )}

      {ex.kind === 'choice' && (
        <div className="options">
          {ex.options.map((o, i) => {
            const b = (
              <button
                key={i}
                type="button"
                disabled={done}
                className={`option${done && i === ex.answer ? ' right' : ''}${done && i === pickedOpt && i !== ex.answer ? ' wrong' : ''}`}
                onClick={() => check(i)}
              >
                {o}
              </button>
            )
            return media?.optionAudio ? (
              <div key={i} className="option-row">
                {b}
                <Speak text={o} />
              </div>
            ) : (
              b
            )
          })}
        </div>
      )}

      {(ex.kind === 'fill' || ex.kind === 'transform' || ex.kind === 'correct') && (
        <form
          onSubmit={(e) => {
            e.preventDefault()
            if (!done) check()
          }}
        >
          <input
            className={`answer${done ? (result ? ' right' : ' wrong') : ''}`}
            value={given}
            onChange={(e) => setGiven(e.target.value)}
            placeholder={ex.kind === 'correct' ? 'Escribe la oración corregida' : ex.kind === 'fill' ? 'Escribe la palabra que falta' : 'Escribe la oración'}
            autoCapitalize="off"
            autoCorrect="off"
            autoComplete="off"
            spellCheck={false}
            disabled={done}
            autoFocus
          />
          {!done && (
            <button className="btn primary" type="submit" disabled={!given.trim()}>
              Comprobar
            </button>
          )}
        </form>
      )}

      {ex.kind === 'order' && (
        <div>
          <div className={`built${done ? (result ? ' right' : ' wrong') : ''}`}>
            {built.length ? built.map((i) => tokens[i]).join(' ') : <span className="muted">Toca las palabras en orden…</span>}
          </div>
          <div className="chips">
            {tokens.map((t, i) => (
              <button key={i} type="button" className="chip" disabled={done || built.includes(i)} onClick={() => setBuilt([...built, i])}>
                {t}
              </button>
            ))}
          </div>
          {!done && (
            <div className="row">
              <button type="button" className="btn" onClick={() => setBuilt(built.slice(0, -1))} disabled={!built.length}>
                ↶ Deshacer
              </button>
              <button type="button" className="btn primary" onClick={() => check()} disabled={built.length !== tokens.length}>
                Comprobar
              </button>
            </div>
          )}
        </div>
      )}

      {help && <WordsOfExercise key={done ? 'done' : 'open'} text={visibleEn} />}

      {hints && hints.length > 0 && !done && (
        <div className="hints">
          {hints.slice(0, shown).map((h, k) => (
            <p key={k} className="hint">
              <b>💡 Pista {k + 1}:</b> {h}
            </p>
          ))}
          {shown < hints.length && (
            <button type="button" className="btn-link" onClick={() => setShown(shown + 1)}>
              💡 Ver pista {shown + 1}
            </button>
          )}
        </div>
      )}

      {done && (
        <div className={`feedback ${result ? 'ok' : 'bad'}`} role="status">
          <strong>{result ? '¡Correcto!' : 'Incorrecto'}</strong>
          {!result && (
            <p>
              Respuesta correcta: <b>{expectedText(ex)}</b>
            </p>
          )}
          {ex.explain && <p>{ex.explain}</p>}
          {tr && (
            <p className="translation">
              {tr.example ? (
                <>
                  <span className="translation-label">Ejemplo:</span> {tr.en} → {tr.es}
                </>
              ) : (
                <>
                  <span className="translation-label">En español:</span> {tr.es}
                </>
              )}
            </p>
          )}
          {sentence && <Speak text={sentence} label="Escuchar la oración" />}
        </div>
      )}
    </div>
  )
}

/** Serie de ejercicios con registro de cada respuesta y resumen final. */
export function ExerciseRunner({
  exercises,
  skill,
  source,
  topicId,
  audioFor,
  mediaFor,
  onDone,
  doneLabel = 'Terminar',
  skillFor,
  topicFor,
}: {
  exercises: Exercise[]
  skill: Skill
  source: Attempt['source']
  topicId?: string
  audioFor?: (e: Exercise) => string | undefined
  mediaFor?: (e: Exercise) => ExerciseMedia | undefined
  /** results: acierto o error de cada ejercicio, en orden. */
  onDone?: (correct: number, total: number, results: boolean[]) => void
  doneLabel?: string
  skillFor?: (e: Exercise) => Skill
  /** Tema de cada ejercicio cuando la lista mezcla temas (evaluaciones de unidad, simulacros). */
  topicFor?: (e: Exercise) => string | undefined
}) {
  const { record } = useStore()
  const [i, setI] = useState(0)
  const [answered, setAnswered] = useState(false)
  const [results, setResults] = useState<boolean[]>([])
  const finished = i >= exercises.length
  const correct = results.filter(Boolean).length

  if (!exercises.length) return <p className="muted">No hay ejercicios disponibles.</p>

  if (finished) {
    const wrong = exercises.filter((_, k) => !results[k])
    return (
      <div className="summary">
        <h3>
          Resultado: {correct} / {exercises.length}
        </h3>
        <Progress value={correct} max={exercises.length} />
        {wrong.length > 0 ? (
          <>
            <p>Estos ejercicios pasan a tu repaso de errores (vuelven mañana):</p>
            <ul className="wrong-list">
              {wrong.map((e) => (
                <li key={e.id}>
                  {e.kind === 'order' ? e.sentence : e.prompt} → <b>{expectedText(e)}</b>
                  {translationFor(e) && <span className="tr">{translationFor(e)!.es}</span>}
                </li>
              ))}
            </ul>
          </>
        ) : (
          <p>¡Perfecto! Sin errores.</p>
        )}
        {onDone && (
          <button className="btn primary" onClick={() => onDone(correct, exercises.length, results)}>
            {doneLabel}
          </button>
        )}
      </div>
    )
  }

  const ex = exercises[i]
  return (
    <div>
      <div className="runner-top">
        <span className="muted">
          {i + 1} / {exercises.length}
        </span>
        <Progress value={i} max={exercises.length} />
      </div>
      <ExerciseView
        key={ex.id + i}
        ex={ex}
        audio={audioFor?.(ex)}
        media={mediaFor?.(ex)}
        onAnswered={(ok, given) => {
          setAnswered(true)
          setResults((r) => [...r, ok])
          record([{ skill: skillFor?.(ex) ?? skill, itemId: ex.id, topicId: topicId ?? topicFor?.(ex) ?? /^(g\d\d)-/.exec(ex.id)?.[1], correct: ok, given, expected: expectedText(ex), source }])
        }}
      />
      {answered && (
        <button
          className="btn primary next"
          autoFocus
          onClick={() => {
            setAnswered(false)
            setI(i + 1)
          }}
        >
          {i + 1 < exercises.length ? 'Siguiente →' : 'Ver resultado'}
        </button>
      )}
    </div>
  )
}
