import { SaveProgress } from '../components/SaveProgress'
import { useEffect, useMemo, useState } from 'react'
import { ExerciseRunner, ExerciseView, expectedText } from '../components/Exercise'
import { Icon } from '../components/icons'
import { dueCards } from '../components/Review'
import { Progress, RichText, Speak } from '../components/ui'
import {
  confirmationAvailable,
  errorsByCourseTopic,
  LEVELS,
  levelOf,
  MODULES,
  modulesOf,
  moduleSummary,
  pendingConfirmations,
  RULES,
  STATE_INFO,
  topicByIdCourse,
  topicProgress,
  topicRecord,
  topicState,
  TRACKS,
  videoSearchUrl,
  type LevelKey,
  type Module,
  type Topic,
  type TopicState,
} from '../lib/course'
import { shuffle } from '../lib/normalize'
import { useStore, useStudyTimer } from '../store'
import type { Exercise, Ficha } from '../types'
import { displayWord, grammarWords, groupOf, posEs, spoken, WORD_GROUPS } from '../lib/words'
import { missingPrereqs, todayUnit, unitLabel } from '../lib/route'
import { unitOfTopic } from '../content/route'

// ------------------------------------------------------------ piezas comunes

/** Anillo de avance (como en la web de datos). */
export function Anillo({ pct, label, ok }: { pct: number; label: string; ok?: boolean }) {
  const r = 22
  const c = 2 * Math.PI * r
  return (
    <div className={`anillo${ok ? ' ok' : ''}`} role="img" aria-label={`${Math.round(pct)} %`}>
      <svg viewBox="0 0 56 56" width="56" height="56">
        <circle cx="28" cy="28" r={r} className="an-bg" />
        <circle cx="28" cy="28" r={r} className="an-fg" strokeDasharray={c} strokeDashoffset={c * (1 - Math.min(1, pct / 100))} />
      </svg>
      <span>{label}</span>
    </div>
  )
}

export const StateChip = ({ s }: { s: TopicState }) => <span className={`st ${STATE_INFO[s].cls}`}>{STATE_INFO[s].label}</span>

function Crumbs({ items }: { items: [string, string?][] }) {
  return (
    <p className="crumbs">
      {items.map(([label, href], i) => (
        <span key={i}>
          {i > 0 && ' › '}
          {href ? <a href={href}>{label}</a> : label}
        </span>
      ))}
    </p>
  )
}

const topicHref = (t: Topic, sec?: string) => `#/m/${t.moduleId}/${t.id}${sec ? '/' + sec : ''}`

// ------------------------------------------------------------ Inicio

export function HomeView() {
  const { profile, attempts, cards } = useStore()
  const last = profile.lastTopic ? topicByIdCourse(profile.lastTopic) : undefined
  const active = MODULES.filter((m) => m.topics.length)
  const today = todayUnit(profile, attempts)
  const firstNext = today.s.next ?? active.map((m) => moduleSummary(m, profile, attempts).next).find(Boolean)
  const cont = last ?? firstNext
  const due = dueCards(cards)
  const conf = pendingConfirmations(profile, attempts)
  const hard = errorsByCourseTopic(attempts).slice(0, 3)
  return (
    <div>
      <section className="home-hero">
        <div className="home-hero-txt">
          <p className="hello">English Career Lab</p>
          <h1>Learn English understanding what you do</h1>
          <p className="es">Aprende inglés entendiendo lo que haces. Avanzas por dominio, no por días: puedes alternar entre módulos cuando quieras.</p>
          {cont && (
            <a className="btn primary hero-btn" href={topicHref(cont)}>
              ▶ Continuar donde lo dejaste · Tema {cont.n}: {cont.titleEs}
            </a>
          )}
        </div>
      </section>

      <SaveProgress />

      <section className="card">
        <div className="cta-row">
          <div>
            <h3>🗓️ Sesión de hoy</h3>
            <p className="muted">
              {due.length ? `Empieza con tus ${due.length} tarjetas de repaso (vocabulario y errores, unos 10 minutos). ` : 'No tienes tarjetas pendientes de repaso. '}
              {today.s.next
                ? `Luego sigue la Ruta: ${today.label} (${today.s.mastered}/${today.s.total} temas dominados), tema de ${today.moduleName}.`
                : `Terminaste los temas de la ${today.label}: haz su evaluación o el simulacro ${today.u.level}.`}
            </p>
          </div>
          <div className="row wrap">
            {due.length > 0 && (
              <a className="btn" href="#/practice/review">
                Repasar {due.length}
              </a>
            )}
            {today.s.next ? (
              <a className="btn primary" href={topicHref(today.s.next)}>
                {today.s.next.titleEs} →
              </a>
            ) : (
              <a className="btn primary" href={`#/ruta/${today.u.id}/evaluacion`}>
                Evaluación de la unidad →
              </a>
            )}
            <a className="btn" href="#/ruta">
              Ver la Ruta
            </a>
          </div>
        </div>
      </section>

      <ModuleGrid />

      {conf.length > 0 && (
        <section className="card">
          <h3>✅ Confirmaciones de dominio pendientes</h3>
          <p className="muted small">Mini pruebas de {RULES.confirmSize} preguntas para comprobar que aún recuerdas lo que dominaste.</p>
          {conf.map((t) => (
            <p key={t.id}>
              <a href={topicHref(t, 'prueba')}>
                Tema {t.n}: {t.titleEs}
              </a>
            </p>
          ))}
        </section>
      )}

      <section className="card">
        <h3>🧩 Lo que más te cuesta</h3>
        {hard.length ? (
          <>
            {hard.map(({ topic, list }) => (
              <p key={topic.id} className="row between">
                <a href={topicHref(topic)}>
                  Tema {topic.n}: {topic.titleEs}
                </a>
                <span className="st st-practica">{list.length} errores</span>
              </p>
            ))}
            <a href="#/errores">Ver repaso →</a>
          </>
        ) : (
          <p className="muted">Aún no hay errores registrados.</p>
        )}
      </section>

      <section className="card">
        <h3>Cómo estudiar cada tema</h3>
        <div className="how-grid">
          <div className="how-step">
            <b>1. Entiende</b>
            <p className="small">Por qué importa, las fichas de teoría y un ejemplo resuelto paso a paso.</p>
          </div>
          <div className="how-step">
            <b>2. Practica en 3 niveles</b>
            <p className="small">Guiados (con opciones), Práctica (escribes tú) y Retos (transformas y corriges).</p>
          </div>
          <div className="how-step">
            <b>3. Pide ayuda por niveles</b>
            <p className="small">Pista 1 (la regla), pista 2 (el paso clave) y, después de intentarlo, la solución explicada.</p>
          </div>
          <div className="how-step">
            <b>4. Demuestra el dominio</b>
            <p className="small">
              Prueba de {RULES.testSize} preguntas sin pistas ({Math.round(RULES.pass * RULES.testSize)} para aprobar). Si fallas, repasa y vuelve a intentarlo.
            </p>
          </div>
        </div>
      </section>
      {!profile.diagnostic && (
        <p className="muted small center">
          ¿Primera vez? Haz el <a href="#/diagnostic">diagnóstico de nivel</a> (30 minutos) para saber en qué unidad de la Ruta empezar.
        </p>
      )}
    </div>
  )
}

function ModuleGrid() {
  return (
    <>
      {TRACKS.map((tr) => (
        <section key={tr.id} className={`track track-${tr.id}`}>
          <h2 className="track-title">
            {tr.name} <span className="es-inline">· {tr.es}</span>
          </h2>
          <p className="muted small">{tr.desc}</p>
          <ModuleCards list={modulesOf(tr.id)} />
        </section>
      ))}
    </>
  )
}

function ModuleCards({ list }: { list: Module[] }) {
  const { profile, attempts } = useStore()
  return (
    <div className="mod-grid">
      {list.map((m) => {
        if (!m.topics.length)
          return (
            <a key={m.id} className={`card mod-card sk-${m.sk}`} href={`#/m/${m.id}`}>
              <div className="mini-head">
                <span className="mini-ic">
                  <Icon name={m.icon} />
                </span>
                <div>
                  <h3>{m.name}</h3>
                  <p className="es">{m.es}</p>
                </div>
              </div>
              <p className="muted small">🚧 Se ordena en temas en la siguiente etapa. Ya puedes practicar con lo que tiene.</p>
            </a>
          )
        const s = moduleSummary(m, profile, attempts)
        return (
          <a key={m.id} className={`card mod-card sk-${m.sk}`} href={`#/m/${m.id}`}>
            <div className="row between top">
              <div className="mini-head">
                <span className="mini-ic">
                  <Icon name={m.icon} />
                </span>
                <div>
                  <h3>{m.name}</h3>
                  <p className="es">{m.es}</p>
                </div>
              </div>
              <Anillo pct={s.pct} label={`${Math.round(s.pct)}%`} />
            </div>
            <p className="muted small">
              {s.mastered} de {s.topics} temas dominados · {s.done} de {s.total} ejercicios
            </p>
            {s.next && (
              <p className="small">
                Siguiente: {s.next.n}. {s.next.titleEs}
              </p>
            )}
          </a>
        )
      })}
    </div>
  )
}

export function ModulesView() {
  return (
    <div>
      <Crumbs items={[['Inicio', '#/'], ['Módulos']]} />
      <h1>Módulos</h1>
      <p className="muted">General English es el recorrido principal (cinco módulos) y Professional English la especialización. Cada módulo tiene su sílabo y sus temas; ninguno bloquea a otro.</p>
      <ModuleGrid />
    </div>
  )
}

// ------------------------------------------------------------ Módulo

export function ModuleView({ m }: { m: Module }) {
  const { profile, attempts } = useStore()
  return (
    <div className="narrow">
      <Crumbs items={[['Inicio', '#/'], [m.name]]} />
      <h1>
        Módulo {m.name} <span className="es-inline">· {m.es}</span>
      </h1>
      <p className="muted">{m.intro}</p>
      {m.soon && (
        <div className="card soon">
          <p>🚧 {m.soon.note}</p>
          <div className="row wrap">
            {m.soon.links.map((l) => (
              <a key={l.href} className="btn" href={l.href}>
                {l.label} →
              </a>
            ))}
          </div>
        </div>
      )}
      {m.links && (
        <div className="row wrap">
          {m.links.map((l) => (
            <a key={l.href} className="btn" href={l.href}>
              {l.label} →
            </a>
          ))}
        </div>
      )}
      {m.topics.length > 0 && (
        <div className="card plain-box small">
          <b>📒 Sílabo del módulo:</b> {m.topics.map((t) => `${t.n}. ${t.titleEs}`).join(' · ')}
        </div>
      )}
      <div className="ruta">
        {m.topics.map((t, i) => {
          const p = topicProgress(t, attempts)
          const s = topicState(t, profile, attempts)
          const newBlock = t.block && t.block !== m.topics[i - 1]?.block
          return (
            <div key={t.id} className="ruta-item-wrap">
            {newBlock && <h2 className="block-title">{t.block}</h2>}
            <div className="ruta-item">
              <Anillo pct={p.pct} label={`${p.done}/${p.total}`} ok={s === 'confirmado'} />
              <a className="card tarjeta" href={topicHref(t)}>
                <div className="ruta-num">
                  Tema {t.n} · {t.level}
                </div>
                <div className="row between top">
                  <h3>{t.titleEs}</h3>
                  <StateChip s={s} />
                </div>
                <p className="muted small en">{t.title}</p>
                <p className="small">{t.porque.replace(/\*/g, '')}</p>
                <div className="lv-chips">
                  {LEVELS.map((l) => (
                    <span key={l.key} className={`lv lv-${l.key}`}>
                      {l.icon} {p.by[l.key].done}/{p.by[l.key].total}
                    </span>
                  ))}
                  <span className="lv">🏁 {topicRecord(profile, t.id).tests.length ? `${topicRecord(profile, t.id).tests.length} prueba(s)` : 'Sin prueba'}</span>
                </div>
              </a>
            </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

// ------------------------------------------------------------ Tema

function FichaCard({ f }: { f: Ficha }) {
  return (
    <article className="ficha">
      <h4>{f.titulo}</h4>
      <p className="ficha-res">{f.resumen}</p>
      <p className="small">
        <b>Para qué sirve:</b> {f.para}
      </p>
      <div className="ficha-est">
        <RichText text={f.estructura} />
      </div>
      <div className="callout cuidado small">
        <b>⚠️ Ojo:</b> <RichText text={f.ojo} />
      </div>
      <ul className="ejemplos">
        {f.ejemplos.map((e, i) => {
          const [en, es] = e.split(' — ')
          return (
            <li key={i}>
              <Speak text={en} /> <b>{en}</b>
              {es && <span className="muted"> — {es}</span>}
            </li>
          )
        })}
      </ul>
    </article>
  )
}

function WordList({ t }: { t: Topic }) {
  const { cards, addCards } = useStore()
  const words = t.words ?? []
  const pending = words.filter((w) => !cards.has(w.id))
  return (
    <div>
      {words.length > 0 && (
        <>
          <div className="row between wrap">
            <p className="muted small">
              {words.length} palabras. Toca 🔊 para escucharlas. {pending.length ? `${pending.length} aún no están en tu repaso con tarjetas.` : 'Todas están en tu repaso con tarjetas.'}
            </p>
            {pending.length > 0 && (
              <button className="btn" onClick={() => addCards(pending.map((w) => w.id), 'vocab')}>
                ➕ Agregar {pending.length} a mi repaso
              </button>
            )}
          </div>
          <table className="mini words-t">
            <tbody>
              {words.map((w) => (
                <tr key={w.id}>
                  <td>
                    <Speak text={w.word.replace(/\s*\(.*\)/, '')} /> <b>{/^(monday|tuesday|wednesday|thursday|friday|saturday|sunday|january|february|march|april|june|july|august|september|october|november|december|may \(month\))$/.test(w.word) ? w.word[0].toUpperCase() + w.word.slice(1) : w.word}</b>
                  </td>
                  <td>{w.es}</td>
                  <td className="muted small">{w.example}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}
      {(t.phrases ?? []).length > 0 && (
        <>
          <h3 className="grupo">Frases de trabajo</h3>
          <ul className="ejemplos">
            {t.phrases!.map((p) => (
              <li key={p.id}>
                <Speak text={p.phrase} /> <b>{p.phrase}</b> <span className="muted">— {p.es}</span>
                <div className="muted small">{p.context}</div>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  )
}

/** Grammar: las palabras que usan las oraciones del tema, para aprenderlas antes de los ejercicios. */
function GrammarWords({ t }: { t: Topic }) {
  const { profile, updateProfile, cards, addCards } = useStore()
  const tw = grammarWords()[t.id]
  const known = useMemo(() => new Set(profile.knownWords ?? []), [profile.knownWords])
  if (!tw) return null
  const fresh = tw.fresh
  const toggle = (base: string) =>
    updateProfile((p) => {
      const s = new Set(p.knownWords ?? [])
      if (s.has(base)) s.delete(base)
      else s.add(base)
      return { ...p, knownWords: [...s] }
    })
  const knownCount = fresh.filter((w) => known.has(w.base)).length
  const toReview = fresh.filter((w) => !known.has(w.base) && !cards.has(w.entry.id))
  const related = MODULES.flatMap((m) => m.topics.filter((v) => v.words?.length))
    .map((v) => ({ v, n: fresh.filter((w) => v.words?.some((x) => x.id === w.entry.id)).length }))
    .filter((x) => x.n >= 3)
    .sort((a, b) => b.n - a.n)
    .slice(0, 2)
  return (
    <div>
      <div className="callout idea">
        <b>Antes de empezar:</b> estas son las {fresh.length} palabras nuevas que usan las oraciones de este tema. Léelas, escúchalas y marca ✓ las que ya sabes. Las que no, pásalas a tu repaso con tarjetas.
        {' '}
        <span className="muted small">En los ejercicios también puedes tocar cualquier palabra subrayada para ver qué significa.</span>
      </div>
      <div className="row between wrap">
        <div className="grow">
          <div className="muted small">
            Ya sabes {knownCount} de {fresh.length}
          </div>
          <Progress value={knownCount} max={fresh.length} />
        </div>
        {toReview.length > 0 && (
          <button className="btn" onClick={() => addCards(toReview.map((w) => w.entry.id), 'vocab')}>
            ➕ Pasar {toReview.length} que no sé a mi repaso
          </button>
        )}
      </div>
      {WORD_GROUPS.map((g) => {
        const list = fresh.filter((w) => groupOf(w.entry) === g.key)
        if (!list.length) return null
        return (
          <div key={g.key}>
            <h3 className="grupo">
              {g.title} <span className="muted small">· {g.hint}</span>
            </h3>
            <ul className="tw-list">
              {list.map((w) => {
                const k = known.has(w.base)
                const forms = w.forms.filter((f) => f.toLowerCase() !== w.entry.word.toLowerCase())
                return (
                  <li key={w.base} className={k ? 'sabida' : ''}>
                    <label className="tw-check" title="Ya la sé">
                      <input type="checkbox" checked={k} onChange={() => toggle(w.base)} />
                    </label>
                    <div className="grow">
                      <div>
                        <Speak text={spoken(w.entry)} /> <b>{displayWord(w.entry)}</b> {forms.length > 0 && <span className="muted small">({forms.join(', ')})</span>} <span className="muted small">· {posEs(w.entry.pos)}</span>
                      </div>
                      <div className="tw-es">{w.entry.es}</div>
                      {w.example && (
                        <div className="small tw-ej">
                          <Speak text={w.example.en} /> {w.example.en} <span className="muted">— {w.example.es}</span>
                        </div>
                      )}
                    </div>
                  </li>
                )
              })}
            </ul>
          </div>
        )
      })}
      {tw.seen.length > 0 && (
        <details className="tw-seen">
          <summary className="small">Repaso: {tw.seen.length} palabras que ya salieron en temas anteriores</summary>
          <p className="small">
            {tw.seen.map((w, i) => (
              <span key={w.base}>
                {i > 0 && ' · '}
                <b>{displayWord(w.entry)}</b> <span className="muted">{w.entry.es}</span>
              </span>
            ))}
          </p>
        </details>
      )}
      {related.length > 0 && (
        <p className="small muted">
          Si quieres practicar más estas palabras:{' '}
          {related.map((r, i) => (
            <span key={r.v.id}>
              {i > 0 && ' · '}
              <a href={topicHref(r.v)}>
                Vocabulary {r.v.n}: {r.v.titleEs}
              </a>
            </span>
          ))}
        </p>
      )}
    </div>
  )
}

function Section({ id, icon, title, open, children }: { id: string; icon: string; title: string; open?: boolean; children: React.ReactNode }) {
  return (
    <details className="seccion" id={id} open={open}>
      <summary>
        <span className="ico">{icon}</span>
        {title}
      </summary>
      <div className="sec-body">{children}</div>
    </details>
  )
}

function ExerciseRow({ t, e, n, solved, open, onOpen, onSolved }: { t: Topic; e: Exercise; n: number; solved: boolean; open: boolean; onOpen: () => void; onSolved: () => void }) {
  const { record } = useStore()
  const [round, setRound] = useState(0)
  const [last, setLast] = useState<null | boolean>(null)
  return (
    <div className={`ex-row${solved ? ' resuelto' : ''}${open ? ' abierto' : ''}`}>
      <button type="button" className="ex-head" onClick={onOpen} aria-expanded={open}>
        <span className="ex-n">{n}</span>
        <span className="grow">{e.kind === 'order' ? 'Ordena la oración' : e.kind === 'transform' ? e.instruction : e.prompt}</span>
        {solved ? <span className="st st-confirmado">✓ Resuelto</span> : <span className="muted small">Pendiente</span>}
      </button>
      {open && (
        <div className="ex-body">
          <ExerciseView
            key={round}
            ex={e}
            media={t.media?.[e.id]}
            hints={[t.pista, e.explain]}
            onAnswered={(ok, given) => {
              setLast(ok)
              record([{ skill: t.skill, itemId: e.id, topicId: t.id, correct: ok, given, expected: expectedText(e), source: 'practice' }])
            }}
          />
          {last !== null && (
            <div className="row wrap">
              {!last && (
                <button
                  type="button"
                  className="btn"
                  onClick={() => {
                    setLast(null)
                    setRound(round + 1)
                  }}
                >
                  ↻ Intentar otra vez
                </button>
              )}
              <button type="button" className="btn primary" onClick={onSolved}>
                Siguiente pendiente →
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

function Exercises({ t }: { t: Topic }) {
  const { profile, attempts, updateTopic } = useStore()
  const rec = topicRecord(profile, t.id)
  const [lvl, setLvl] = useState<LevelKey>(rec.level ?? 'guiado')
  const prog = topicProgress(t, attempts)
  const list = t.exercises.filter((e) => levelOf(e) === lvl)
  const firstPending = list.find((e) => !prog.solved.has(e.id))
  const [openId, setOpenId] = useState<string | null>(firstPending?.id ?? null)
  const pick = (k: LevelKey) => {
    setLvl(k)
    const l = t.exercises.filter((e) => levelOf(e) === k)
    setOpenId(l.find((e) => !prog.solved.has(e.id))?.id ?? null)
    updateTopic(t.id, (r) => ({ ...r, level: k }))
  }
  const L = LEVELS.find((l) => l.key === lvl)!
  const next = LEVELS[LEVELS.findIndex((l) => l.key === lvl) + 1]
  const solvedHere = list.filter((e) => prog.solved.has(e.id)).length
  const goNext = (from: string) => {
    const i = list.findIndex((e) => e.id === from)
    const after = [...list.slice(i + 1), ...list.slice(0, i)].find((e) => !prog.solved.has(e.id) && e.id !== from)
    setOpenId(after?.id ?? null)
  }
  return (
    <div>
      <p className="muted small">Primero inténtalo sin ayuda. Tienes dos pistas por ejercicio; la solución explicada aparece después de responder.</p>
      <div className="tabs">
        {LEVELS.map((l) => (
          <button key={l.key} type="button" className={l.key === lvl ? 'on' : ''} onClick={() => pick(l.key)}>
            {l.icon} {l.name} · {prog.by[l.key].done}/{prog.by[l.key].total}
          </button>
        ))}
      </div>
      <p className="muted small">{L.desc}</p>
      <div className={`nivel-res${solvedHere === list.length ? ' completo' : ''}`}>
        {solvedHere === list.length ? (
          <>
            <span>
              🎉 <b>Nivel completo:</b> {solvedHere} de {list.length} resueltos.
            </span>
            {next ? (
              <button type="button" className="btn primary" onClick={() => pick(next.key)}>
                Seguir con {next.icon} {next.name} →
              </button>
            ) : (
              <a className="btn primary" href={topicHref(t, 'prueba')}>
                Ir a la prueba de dominio →
              </a>
            )}
          </>
        ) : (
          <span>
            <b>
              Resueltos {solvedHere} de {list.length}
            </b>
          </span>
        )}
      </div>
      <div className="ex-list">
        {list.map((e, i) => (
          <ExerciseRow key={e.id} t={t} e={e} n={i + 1} solved={prog.solved.has(e.id)} open={openId === e.id} onOpen={() => setOpenId(openId === e.id ? null : e.id)} onSolved={() => goNext(e.id)} />
        ))}
      </div>
    </div>
  )
}

function MorePractice({ t }: { t: Topic }) {
  const { attempts } = useStore()
  const [round, setRound] = useState(-1)
  const set = useMemo(() => {
    if (round < 0) return []
    const wrong = new Set(attempts.filter((a) => !a.correct && a.topicId === t.id).map((a) => a.itemId))
    const ok = new Set(attempts.filter((a) => a.correct).map((a) => a.itemId))
    const a = shuffle(t.exercises.filter((e) => wrong.has(e.id) || !ok.has(e.id)))
    const b = shuffle(t.exercises.filter((e) => !(wrong.has(e.id) || !ok.has(e.id))))
    return [...a, ...b].slice(0, 10)
  }, [round]) // eslint-disable-line react-hooks/exhaustive-deps
  if (round < 0)
    return (
      <div>
        <p className="muted small">10 ejercicios mezclados de los 3 niveles. Primero salen los que fallaste o aún no resolviste.</p>
        <button className="btn primary" onClick={() => setRound(0)}>
          🎲 Empezar 10 ejercicios
        </button>
      </div>
    )
  return <ExerciseRunner key={round} exercises={set} skill={t.skill} source="practice" topicId={t.id} mediaFor={(e) => t.media?.[e.id]} onDone={() => setRound(round + 1)} doneLabel="Otros 10 ejercicios" />
}

function MasteryTest({ t }: { t: Topic }) {
  const { profile, attempts, saveTest } = useStore()
  const [mode, setMode] = useState<null | 'test' | 'confirmation'>(null)
  const [result, setResult] = useState<null | { ok: number; total: number; passed: boolean; kind: 'test' | 'confirmation' }>(null)
  const [seed, setSeed] = useState(0)
  const prog = topicProgress(t, attempts)
  const state = topicState(t, profile, attempts)
  const rec = topicRecord(profile, t.id)
  const canConfirm = confirmationAvailable(t, profile, attempts)
  const set = useMemo(() => {
    if (!mode) return []
    // La confirmación prioriza preguntas que no salieron en la última prueba.
    const recent = new Set(attempts.filter((a) => a.source === 'test' && a.topicId === t.id).slice(-RULES.testSize).map((a) => a.itemId))
    if (mode === 'confirmation') return [...shuffle(t.test.filter((e) => !recent.has(e.id))), ...shuffle(t.test.filter((e) => recent.has(e.id)))].slice(0, RULES.confirmSize)
    return shuffle(t.test).slice(0, RULES.testSize)
  }, [mode, seed]) // eslint-disable-line react-hooks/exhaustive-deps

  if (mode)
    return (
      <div>
        <p className="muted small">{mode === 'test' ? `Prueba de dominio: ${RULES.testSize} preguntas sin pistas. Apruebas con ${Math.round(RULES.pass * 100)} %.` : `Confirmación: ${RULES.confirmSize} preguntas. Apruebas con ${Math.round(RULES.passConfirm * 100)} %.`}</p>
        <ExerciseRunner
          key={seed}
          exercises={set}
          skill={t.skill}
          source="test"
          mediaFor={(e) => t.media?.[e.id]}
          topicId={t.id}
          doneLabel="Guardar resultado"
          onDone={async (ok, total) => {
            const kind = mode
            const passed = await saveTest(t.id, kind, ok, total, kind === 'test' ? RULES.pass : RULES.passConfirm)
            setResult({ ok, total, passed, kind })
            setMode(null)
          }}
        />
      </div>
    )

  return (
    <div>
      {result && (
        <div className={`msg ${result.passed ? 'ok' : 'bad'}`}>
          {result.passed ? (
            <>
              🎉 <b>{result.kind === 'test' ? '¡Tema dominado!' : '¡Dominio confirmado!'}</b> {result.ok} de {result.total}.{' '}
              {result.kind === 'test' ? 'Cuando domines otro tema se habilita la confirmación de este.' : ''}
            </>
          ) : (
            <>
              <b>
                {result.ok} de {result.total}: aún no.
              </b>{' '}
              Repasa las fichas, haz 10 ejercicios en «Practicar más» y vuelve a intentarlo. Tus errores quedaron en <a href="#/errores">Mis errores</a>.
            </>
          )}
        </div>
      )}
      <p>
        Estado: <StateChip s={state} />
      </p>
      {canConfirm && (
        <div className="msg info">
          ✅ Ya puedes confirmar tu dominio de este tema.{' '}
          <button
            className="btn primary"
            onClick={() => {
              setResult(null)
              setSeed(seed + 1)
              setMode('confirmation')
            }}
          >
            Confirmar dominio ({RULES.confirmSize} preguntas)
          </button>
        </div>
      )}
      {prog.testReady ? (
        <button
          className="btn primary"
          onClick={() => {
            setResult(null)
            setSeed(seed + 1)
            setMode('test')
          }}
        >
          🏁 {rec.tests.length ? 'Volver a rendir la prueba' : 'Empezar la prueba de dominio'} ({RULES.testSize} preguntas)
        </button>
      ) : (
        <p className="muted">
          🔒 Para habilitar la prueba resuelve al menos {RULES.exForTest} ejercicios (llevas {prog.done}) y {RULES.retosForTest} reto (llevas {prog.by.reto.done}).
        </p>
      )}
      {(rec.tests.length > 0 || rec.confirmations.length > 0) && (
        <table className="mini">
          <tbody>
            <tr>
              <th>Fecha</th>
              <th>Tipo</th>
              <th>Aciertos</th>
              <th></th>
            </tr>
            {[...rec.tests.map((r) => ({ ...r, k: 'Prueba' })), ...rec.confirmations.map((r) => ({ ...r, k: 'Confirmación' }))]
              .sort((a, b) => b.ts - a.ts)
              .map((r) => (
                <tr key={r.ts}>
                  <td>{r.date}</td>
                  <td>{r.k}</td>
                  <td>
                    {r.ok}/{r.total}
                  </td>
                  <td>{r.passed ? '✅' : '—'}</td>
                </tr>
              ))}
          </tbody>
        </table>
      )}
    </div>
  )
}

/** Unidad de la Ruta del tema y aviso suave si conviene repasar algo antes (nunca bloquea). */
function PrereqNote({ t }: { t: Topic }) {
  const { profile, attempts } = useStore()
  const [hide, setHide] = useState(false)
  const u = unitOfTopic(t.id)
  if (!u) return null
  const missing = missingPrereqs(t.id, profile, attempts)
  return (
    <>
      <p className="small muted">
        En la Ruta: <a href="#/ruta">{unitLabel(u)}</a>
      </p>
      {missing.length > 0 && !hide && (
        <div className="msg info prereq">
          <span>
            💡 Te conviene dominar antes:{' '}
            {missing.map((x, i) => (
              <span key={x.id}>
                {i > 0 && ', '}
                <a href={topicHref(x)}>{x.titleEs}</a>
              </span>
            ))}
            . Puedes seguir igual.
          </span>
          <button className="btn" onClick={() => setHide(true)}>
            Entrar igual
          </button>
        </div>
      )}
    </>
  )
}

export function TopicView({ m, t, sec }: { m: Module; t: Topic; sec?: string }) {
  const { profile, attempts, updateProfile } = useStore()
  useStudyTimer()
  useEffect(() => {
    if (profile.lastTopic !== t.id) updateProfile((p) => ({ ...p, lastTopic: t.id }))
    if (sec) setTimeout(() => document.getElementById(`s-${sec}`)?.scrollIntoView({ behavior: 'smooth' }), 50)
  }, [t.id]) // eslint-disable-line react-hooks/exhaustive-deps
  const prog = topicProgress(t, attempts)
  const state = topicState(t, profile, attempts)
  const learnOpen = !prog.tried
  const groups = [...new Set(t.fichas.map((f) => f.grupo))]
  const go = (id: string) => {
    const el = document.getElementById(id) as HTMLDetailsElement | null
    if (el) {
      el.open = true
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }
  const idx = m.topics.findIndex((x) => x.id === t.id)
  const prev = m.topics[idx - 1]
  const next = m.topics[idx + 1]
  return (
    <div>
      <Crumbs items={[['Inicio', '#/'], [m.name, `#/m/${m.id}`], [`Tema ${t.n}`]]} />
      <div className="tema-layout">
        <aside className="lateral">
          <div className="card">
            <div className="row">
              <Anillo pct={prog.pct} label={`${Math.round(prog.pct)}%`} ok={state === 'confirmado'} />
              <div>
                <StateChip s={state} />
                <div className="muted small">
                  {prog.done}/{prog.total} ejercicios
                </div>
              </div>
            </div>
            <div className="lista-lat">
              <div className="titulo-lat">Aprende</div>
              {t.moduleId === 'grammar' && <button onClick={() => go('s-vocab')}>🔤 Palabras del tema</button>}
              <button onClick={() => go('s-porque')}>Por qué importa</button>
              <button onClick={() => go('s-fichas')}>📒 Conceptos (fichas)</button>
              {(t.words?.length || t.phrases?.length) && <button onClick={() => go('s-palabras')}>🗂️ Palabras y frases</button>}
              <button onClick={() => go('s-ejemplo')}>Ejemplo resuelto</button>
              {t.items?.length ? <button onClick={() => go('s-material')}>🎧 Material del tema</button> : null}
              <div className="titulo-lat">Practica</div>
              {LEVELS.map((l) => (
                <button key={l.key} onClick={() => go('s-ejercicios')}>
                  {l.icon} {l.name} <span className="muted small">{prog.by[l.key].done}/{prog.by[l.key].total}</span>
                </button>
              ))}
              <button onClick={() => go('s-extra')}>🎲 Practicar más</button>
              <div className="titulo-lat">Demuestra</div>
              <button onClick={() => go('s-prueba')}>🏁 Prueba de dominio</button>
            </div>
          </div>
        </aside>
        <div className="tema-main">
          <div className="ruta-num">
            Tema {t.n} · {m.name} · {t.level}
          </div>
          <h1>{t.titleEs}</h1>
          <p className="muted en">{t.title}</p>
          <PrereqNote t={t} />
          <div className="row wrap">
            <a className="btn" target="_blank" rel="noopener" href={videoSearchUrl(t)}>
              🎥 Buscar videos de este tema
            </a>
            {t.links?.map((l) => (
              <a key={l.href} className="btn" href={l.href}>
                {l.label}
              </a>
            ))}
            {confirmationAvailable(t, profile, attempts) && (
              <button className="btn" onClick={() => go('s-prueba')}>
                ✅ Confirmar dominio
              </button>
            )}
          </div>

          {t.moduleId === 'grammar' && grammarWords()[t.id] && (
            <Section id="s-vocab" icon="🔤" title={`Palabras del tema (${grammarWords()[t.id].fresh.length} nuevas)`} open={learnOpen}>
              <GrammarWords t={t} />
            </Section>
          )}

          <Section id="s-porque" icon="🎯" title="¿Por qué importa?" open={learnOpen}>
            <RichText text={t.porque} />
          </Section>

          <Section id="s-fichas" icon="📒" title="Conceptos" open={learnOpen}>
            <div className="callout idea">
              <b>Antes de la prueba podrás:</b>
              <ul>
                {t.antes.map((a, i) => (
                  <li key={i}>{a}</li>
                ))}
              </ul>
            </div>
            {groups.map((g) => (
              <div key={g}>
                <h3 className="grupo">{g}</h3>
                <div className="fichas">
                  {t.fichas
                    .filter((f) => f.grupo === g)
                    .map((f) => (
                      <FichaCard key={f.titulo} f={f} />
                    ))}
                </div>
              </div>
            ))}
          </Section>

          {(t.words?.length || t.phrases?.length) && (
            <Section id="s-palabras" icon="🗂️" title={t.words?.length ? 'Palabras y frases del tema' : 'Frases del tema'} open={learnOpen}>
              <WordList t={t} />
            </Section>
          )}

          <Section id="s-ejemplo" icon="🧪" title="Ejemplo resuelto" open={learnOpen}>
            <p>
              <b>{t.ejemplo.enunciado}</b>
            </p>
            <ol>
              {t.ejemplo.pasos.map((p, i) => (
                <li key={i}>
                  <RichText text={p} />
                </li>
              ))}
            </ol>
            <div className="ejemplo-res">
              ✔ Resultado: <RichText text={t.ejemplo.resultado} />
            </div>
            <p className="small">
              <b>Por qué funciona:</b> {t.ejemplo.porque}
            </p>
          </Section>

          {t.items?.length ? (
            <Section id="s-material" icon="🎧" title="Material del tema" open={learnOpen}>
              <p className="muted small">Trabaja cada pieza completa: escúchala, repítela en voz alta, léela o escribe tu propia versión. Los ejercicios de abajo salen de este material.</p>
              <div className="list">
                {t.items.map((it) => (
                  <a key={it.href} className="list-item" href={it.href}>
                    <span aria-hidden>{it.icon}</span>
                    <span className="tag">{it.level}</span>
                    <span className="grow">
                      <b>{it.title}</b>
                      <span className="muted small">{it.titleEs}</span>
                    </span>
                    <span className="muted">→</span>
                  </a>
                ))}
              </div>
            </Section>
          ) : null}

          <Section id="s-ejercicios" icon="✍️" title="Ejercicios" open>
            <Exercises t={t} />
          </Section>

          <Section id="s-extra" icon="🎲" title="Practicar más" open>
            <MorePractice t={t} />
          </Section>

          <Section id="s-prueba" icon="🏁" title="Prueba de dominio" open>
            <MasteryTest t={t} />
          </Section>

          <div className="row between tema-nav">
            {prev ? <a href={topicHref(prev)}>← Tema {prev.n}: {prev.titleEs}</a> : <span />}
            {next ? <a href={topicHref(next)}>Tema {next.n}: {next.titleEs} →</a> : <a href={`#/m/${m.id}`}>Volver al módulo</a>}
          </div>
        </div>
      </div>
    </div>
  )
}

// ------------------------------------------------------------ Mis errores

export function ErrorsView() {
  const { attempts, cards } = useStore()
  const groups = errorsByCourseTopic(attempts)
  const dueErr = dueCards(cards, 'error').length
  const fmt = (s?: string) => (s ? s : '—')
  return (
    <div className="narrow">
      <Crumbs items={[['Inicio', '#/'], ['Mis errores']]} />
      <h1>🧩 Mis errores frecuentes</h1>
      <p className="muted">Agrupados por tema, del que más te cuesta al que menos. Cada error también vuelve como tarjeta de repaso hasta que lo aciertes 3 veces seguidas.</p>
      <div className="card cta-row">
        <p>
          {dueErr ? (
            <>
              Tienes <b>{dueErr}</b> errores para repasar hoy.
            </>
          ) : (
            'No tienes errores pendientes de repaso hoy.'
          )}
        </p>
        <a className={`btn${dueErr ? ' primary' : ''}`} href="#/practice/review">
          Repasar errores
        </a>
      </div>
      {!groups.length && <p className="muted">Aún no hay errores registrados. Cuando falles un ejercicio aparecerá aquí.</p>}
      {groups.map(({ topic, list }) => (
        <div key={topic.id} className="card">
          <div className="row between top">
            <h3>
              Tema {topic.n}: {topic.titleEs}
            </h3>
            <span className="st st-practica">{list.length} errores</span>
          </div>
          <details>
            <summary>Ver los últimos intentos fallidos</summary>
            <table className="mini">
              <tbody>
                <tr>
                  <th>Fecha</th>
                  <th>Tu respuesta</th>
                  <th>Correcta</th>
                </tr>
                {list
                  .slice(-8)
                  .reverse()
                  .map((a) => (
                    <tr key={a.id ?? a.ts + a.itemId}>
                      <td>{a.date}</td>
                      <td>{fmt(a.given)}</td>
                      <td>
                        <b>{fmt(a.expected)}</b>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </details>
          <div className="row wrap">
            <a className="btn" href={topicHref(topic, 'fichas')}>
              📒 Repasar las fichas
            </a>
            <a className="btn primary" href={topicHref(topic, 'extra')}>
              🎲 Practicar este tema
            </a>
          </div>
        </div>
      ))}
    </div>
  )
}

/** Tabla de todos los temas para la página de Progreso. */
export function TopicsTable() {
  const { profile, attempts } = useStore()
  return (
    <>
      {MODULES.filter((m) => m.topics.length).map((m) => (
        <div key={m.id} className="card" style={{ overflowX: 'auto' }}>
          <h3>
            {m.name} · {moduleSummary(m, profile, attempts).mastered} de {m.topics.length} temas dominados
          </h3>
          <table className="mini">
            <tbody>
              <tr>
                <th>#</th>
                <th>Tema</th>
                <th>Estado</th>
                {LEVELS.map((l) => (
                  <th key={l.key}>{l.name}</th>
                ))}
                <th>Pruebas</th>
                <th>Dominado</th>
              </tr>
              {m.topics.map((t) => {
                const p = topicProgress(t, attempts)
                const r = topicRecord(profile, t.id)
                const ok = [...r.tests].reverse().find((x) => x.passed)
                return (
                  <tr key={t.id}>
                    <td>{t.n}</td>
                    <td>
                      <a href={topicHref(t)}>{t.titleEs}</a>
                    </td>
                    <td>
                      <StateChip s={topicState(t, profile, attempts)} />
                    </td>
                    {LEVELS.map((l) => (
                      <td key={l.key}>
                        {p.by[l.key].done}/{p.by[l.key].total}
                      </td>
                    ))}
                    <td>{r.tests.length}</td>
                    <td>{ok ? ok.date : '—'}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      ))}
    </>
  )
}
