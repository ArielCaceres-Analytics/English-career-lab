// Ruta de aprendizaje A1, A2 y B1: unidades que enlazan temas de los módulos, evaluación de unidad y simulacro por nivel.
import { useMemo, useState } from 'react'
import { ExerciseRunner } from '../components/Exercise'
import { Progress } from '../components/ui'
import { STATE_INFO, topicRecord, topicState, type Topic } from '../lib/course'
import { buildMock, buildUnitEval, currentUnit, MOCK, MOCK_LEVELS, mockHref, mockId, mockQuota, type MockKind, mockVerdict, nextLevel, ROUTE, UNIT_EVAL, unitEvalId, unitLabel, unitSummary, type QuizItem } from '../lib/route'
import { unitById, type RouteUnit } from '../content/route'
import { useStore, useStudyTimer } from '../store'
import { SKILL_ES, type Skill } from '../types'

const topicHref = (t: Topic) => `#/m/${t.moduleId}/${t.id}`
const MOD_SHORT: Record<string, string> = { grammar: 'Grammar', vocabulary: 'Vocabulary', listening: 'Listening', speaking: 'Speaking', readwrite: 'Reading & Writing', da: 'Professional' }

function TopicLine({ t }: { t: Topic }) {
  const { profile, attempts } = useStore()
  const s = topicState(t, profile, attempts)
  return (
    <a className="list-item" href={topicHref(t)}>
      <span className="tag">{MOD_SHORT[t.moduleId] ?? t.moduleId}</span>
      <span className="grow">
        <b>{t.titleEs}</b>
        <span className="muted small">
          Tema {t.n} · {t.level}
        </span>
      </span>
      <span className={`st ${STATE_INFO[s].cls}`}>{STATE_INFO[s].label}</span>
    </a>
  )
}

export function RouteView() {
  const { profile, attempts } = useStore()
  const cur = currentUnit(profile, attempts)
  return (
    <div className="narrow">
      <h1>
        Ruta de aprendizaje <span className="es-inline">· A1, A2 y B1</span>
      </h1>
      <p className="muted">
        Unidades que combinan temas de Grammar, Vocabulary, Listening, Speaking y Reading &amp; Writing alrededor de una situación real. Es una <b>recomendación</b>: cada enlace abre el tema de siempre, con tu mismo progreso, y puedes abrir cualquier tema cuando quieras. Una unidad está terminada cuando dominas todos sus temas.
      </p>
      {MOCK_LEVELS.map((level) => (
        <div key={level}>
          <h2>Nivel {level}</h2>
          {ROUTE.filter((u) => u.level === level).map((u) => (
            <UnitCard key={u.id} u={u} current={u.id === cur.id} />
          ))}
          <MockCard level={level} />
        </div>
      ))}
      <h2>Professional English</h2>
      <MockCard level="PRO" />
    </div>
  )
}

const mockName = (k: MockKind) => (k === 'PRO' ? 'Professional English' : k)
const quotaTotal = (k: MockKind) => Object.values(mockQuota(k)).reduce((a, b) => a + (b ?? 0), 0)

function MockCard({ level }: { level: MockKind }) {
  const { profile } = useStore()
  const mock = topicRecord(profile, mockId(level)).tests.at(-1)
  return (
    <div className="card">
      <div className="cta-row">
        <div>
          <h3>🎯 Simulacro {mockName(level)}</h3>
          <p className="muted small">
            {level === 'PRO'
              ? `${quotaTotal(level)} preguntas de palabras de trabajo y de datos, audio, conversación y lectura de todo Professional English, sin pistas. Es aparte de tu nivel general.`
              : `${quotaTotal(level)} preguntas de gramática, vocabulario, audio y lectura de toda la Ruta ${level}, sin pistas. Te dice si estás preparado para pasar a ${nextLevel(level)} en esta plataforma.`}
            {mock && ` Último intento (${mock.date}): ${mock.ok}/${mock.total}${mock.passed ? ' ✅' : ''}.`}
          </p>
        </div>
        <a className="btn primary" href={mockHref(level)}>
          {mock ? 'Repetir simulacro' : 'Hacer el simulacro'}
        </a>
      </div>
    </div>
  )
}

function UnitCard({ u, current }: { u: RouteUnit; current: boolean }) {
  const { profile, attempts } = useStore()
  const s = unitSummary(u, profile, attempts)
  const [open, setOpen] = useState(current)
  return (
    <section className={`card unit${current ? ' unit-current' : ''}`}>
      <button type="button" className="unit-head" onClick={() => setOpen(!open)} aria-expanded={open}>
        <span className="grow">
          <span className="ruta-num">
            {unitLabel(u)}
            {current && <span className="tag">Vas aquí</span>}
            {s.complete && <span className="tag">✅ Terminada</span>}
          </span>
          <b className="unit-title">{u.titleEs}</b>
          <span className="muted small">{u.goal}</span>
        </span>
        <span className="small">
          {s.mastered}/{s.total}
        </span>
      </button>
      <Progress value={s.mastered} max={s.total} />
      {open && (
        <>
          <div className="list">
            {s.topics.map((t) => (
              <TopicLine key={t.id} t={t} />
            ))}
          </div>
          {s.extra.length > 0 && (
            <>
              <p className="small">
                <b>Extra</b> (opcional, con contexto de trabajo; no cuenta para terminar la unidad):
              </p>
              <div className="list">
                {s.extra.map((t) => (
                  <TopicLine key={t.id} t={t} />
                ))}
              </div>
            </>
          )}
          <div className="row wrap between">
            <span className="muted small">
              {s.lastEval ? `Evaluación de unidad (${s.lastEval.date}): ${s.lastEval.ok}/${s.lastEval.total}${s.lastEval.passed ? ' ✅' : ''}` : 'Evaluación de unidad: aún no la haces. Te conviene hacerla cuando domines la mayoría de los temas.'}
            </span>
            <a className="btn" href={`#/ruta/${u.id}/evaluacion`}>
              📝 Evaluación de la unidad ({UNIT_EVAL.size} preguntas)
            </a>
          </div>
        </>
      )}
    </section>
  )
}

/** Corre una lista de preguntas de varios temas y muestra el resultado. */
function Quiz({ items, onDone, doneLabel }: { items: QuizItem[]; onDone: (ok: number, total: number, results: boolean[]) => void; doneLabel: string }) {
  const by = useMemo(() => new Map(items.map((it) => [it.exercise.id, it])), [items])
  return (
    <ExerciseRunner
      exercises={items.map((it) => it.exercise)}
      skill="grammar"
      skillFor={(e) => by.get(e.id)!.skill}
      topicFor={(e) => by.get(e.id)!.topic.id}
      mediaFor={(e) => by.get(e.id)?.media}
      source="test"
      doneLabel={doneLabel}
      onDone={onDone}
    />
  )
}

/** Temas donde fallaste preguntas, para repasar. */
function WeakTopics({ items, results }: { items: QuizItem[]; results: boolean[] }) {
  const wrong = new Map<string, { t: Topic; n: number }>()
  items.forEach((it, k) => {
    if (results[k]) return
    const cur = wrong.get(it.topic.id) ?? { t: it.topic, n: 0 }
    cur.n++
    wrong.set(it.topic.id, cur)
  })
  const list = [...wrong.values()].sort((a, b) => b.n - a.n)
  if (!list.length) return <p>¡Sin errores!</p>
  return (
    <>
      <p>Te conviene repasar:</p>
      <div className="list">
        {list.map(({ t, n }) => (
          <a key={t.id} className="list-item" href={topicHref(t)}>
            <span className="tag">{MOD_SHORT[t.moduleId]}</span>
            <span className="grow">
              <b>{t.titleEs}</b>
            </span>
            <span className="st st-practica">
              {n} {n === 1 ? 'error' : 'errores'}
            </span>
          </a>
        ))}
      </div>
    </>
  )
}

export function UnitEvalView({ id }: { id: string }) {
  const u = unitById(id)
  const { saveTest } = useStore()
  useStudyTimer()
  const [seed, setSeed] = useState(0)
  const [res, setRes] = useState<null | { ok: number; total: number; passed: boolean; results: boolean[] }>(null)
  const items = useMemo(() => (u ? buildUnitEval(u) : []), [u, seed]) // eslint-disable-line react-hooks/exhaustive-deps
  if (!u) return <RouteView />
  return (
    <div className="narrow">
      <p className="crumbs">
        <a href="#/ruta">Ruta</a> › {unitLabel(u)}
      </p>
      <h1>Evaluación de la unidad</h1>
      <p className="muted">
        {u.titleEs}: {UNIT_EVAL.size} preguntas tomadas de las pruebas de sus temas, sin pistas. Apruebas con {Math.round(UNIT_EVAL.pass * 100)} %. No bloquea nada: te dice qué repasar.
      </p>
      {res ? (
        <div className="card">
          <div className={`msg ${res.passed ? 'ok' : 'bad'}`}>
            {res.passed ? '🎉 ' : ''}
            <b>
              {res.ok} de {res.total}
            </b>
            {res.passed ? ': ¡unidad aprobada!' : ': aún no. Repasa los temas de abajo y vuelve a intentarlo.'}
          </div>
          <WeakTopics items={items} results={res.results} />
          <div className="row wrap">
            <a className="btn" href="#/ruta">
              Volver a la Ruta
            </a>
            <button
              className="btn primary"
              onClick={() => {
                setRes(null)
                setSeed(seed + 1)
              }}
            >
              Repetir con otras preguntas
            </button>
          </div>
        </div>
      ) : (
        <div className="card">
          <Quiz
            key={seed}
            items={items}
            doneLabel="Guardar resultado"
            onDone={async (ok, total, results) => {
              const passed = await saveTest(unitEvalId(u), 'test', ok, total, UNIT_EVAL.pass)
              setRes({ ok, total, passed, results })
            }}
          />
        </div>
      )}
    </div>
  )
}

export function MockView({ kind: level }: { kind: MockKind }) {
  const { saveTest, profile } = useStore()
  useStudyTimer()
  const [stage, setStage] = useState<'intro' | 'test' | 'result'>('intro')
  const [seed, setSeed] = useState(0)
  const [res, setRes] = useState<null | (ReturnType<typeof mockVerdict> & { results: boolean[] })>(null)
  const items = useMemo(() => buildMock(level), [seed]) // eslint-disable-line react-hooks/exhaustive-deps
  const prev = topicRecord(profile, mockId(level)).tests
  return (
    <div className="narrow">
      <p className="crumbs">
        <a href="#/ruta">Ruta</a> › Simulacro {mockName(level)}
      </p>
      <h1>Simulacro {mockName(level)}</h1>
      {stage === 'intro' && (
        <div className="card">
          <p>
            {items.length} preguntas {level === 'PRO' ? 'de inglés de trabajo y de datos, sin pistas, de todos los temas de Professional English' : `de inglés general, sin pistas, de todos los temas de la Ruta ${level}`}:{' '}
            {(Object.entries(mockQuota(level)) as [Skill, number][]).map(([s, n]) => `${SKILL_ES[s].toLowerCase()} (${n})`).join(', ')}. Unos 25 minutos.
          </p>
          <p>
            Para {level === 'PRO' ? <b>aprobarlo</b> : <b>estar preparado para {nextLevel(level)} en esta plataforma</b>} necesitas {Math.round(MOCK.pass * 100)} % en total y al menos {Math.round(MOCK.passSkill * 100)} % en cada habilidad.
          </p>
          <p className="warn-box">
            Es una práctica, no un examen oficial: no dice qué nivel MCER tienes ni a qué ciclo del Británico entrarías. {level === 'PRO' ? 'La conversación se evalúa eligiendo o escribiendo la respuesta modelo; la escritura libre no se puntúa aquí.' : 'Habla y escritura no se puntúan aquí; practícalas en Speaking y Reading & Writing.'}
          </p>
          {prev.length > 0 && (
            <p className="muted small">
              Intentos anteriores: {prev.map((r) => `${r.date} ${r.ok}/${r.total}${r.passed ? ' ✅' : ''}`).join(' · ')}
            </p>
          )}
          <button className="btn primary" onClick={() => setStage('test')}>
            Empezar simulacro
          </button>
        </div>
      )}
      {stage === 'test' && (
        <div className="card">
          <Quiz
            key={seed}
            items={items}
            doneLabel="Ver mi resultado"
            onDone={async (_ok, _total, results) => {
              const v = mockVerdict(items, results)
              await saveTest(mockId(level), 'test', v.ok, v.total, MOCK.pass, v.bySkill)
              setRes({ ...v, results })
              setStage('result')
            }}
          />
        </div>
      )}
      {stage === 'result' && res && (
        <div className="card">
          <div className={`msg ${res.ready ? 'ok' : 'bad'}`}>
            <b>
              {res.ok} de {res.total}
            </b>
            {res.ready ? (level === 'PRO' ? ' · 🎉 Aprobado: tu inglés de trabajo va bien en esta plataforma.' : ` · 🎉 Preparado para ${nextLevel(level)} en esta plataforma.`) : ' · Aún no: refuerza las habilidades marcadas y repite el simulacro con otras preguntas.'}
          </div>
          {Object.entries(res.bySkill).map(([s, v]) => (
            <div key={s} className="bar-row">
              <span>{SKILL_ES[s as Skill]}</span>
              <Progress value={v.ok} max={v.total} />
              <span>
                {v.ok}/{v.total} {v.ok / v.total < MOCK.passSkill ? '⚠️' : ''}
              </span>
            </div>
          ))}
          <p className="small muted">Resultado orientativo de esta plataforma. No equivale a una certificación ni a un examen de clasificación.</p>
          <WeakTopics items={items} results={res.results} />
          <div className="row wrap">
            <a className="btn" href="#/ruta">
              Volver a la Ruta
            </a>
            <button
              className="btn primary"
              onClick={() => {
                setRes(null)
                setSeed(seed + 1)
                setStage('intro')
              }}
            >
              Repetir con otras preguntas
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
