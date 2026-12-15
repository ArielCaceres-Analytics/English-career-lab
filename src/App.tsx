import { SaveButton } from './components/SaveProgress'
import { Icon, Logo, type IconName } from './components/icons'
import { useHash } from './components/ui'
import { moduleById, MODULES } from './lib/course'
import { THEME_LABEL, useTheme } from './lib/theme'
import { PROFILE } from './profile'
import { AboutView } from './views/About'
import { useStore } from './store'
import { ErrorsView, HomeView, ModulesView, ModuleView, TopicView } from './views/Course'
import { DiagnosticView } from './views/Diagnostic'
import {
  DaPage, GrammarTopicPage, InterviewPage, ListeningList, ListeningPage, PracticeHub, ReadingList, ReadingPage, ReviewPage, SpeakingList, SpeakingPage, VocabPage, WritingList, WritingPage,
} from './views/Practice'
import { ProgressView } from './views/ProgressView'
import { MockView, RouteView, UnitEvalView } from './views/Route'
import { Settings } from './views/Settings'

/** Herramientas de práctica que pertenecen a cada módulo (para marcar el menú). */
const PRACTICE_MODULE: Record<string, string> = { vocab: 'vocabulary', review: 'vocabulary', listening: 'listening', speaking: 'speaking', reading: 'readwrite', writing: 'readwrite', da: 'da', interview: 'da', grammar: 'grammar' }
const moduleOfHash = (h: string) => {
  const p = h.replace(/^#\/?/, '').split('/')
  return p[0] === 'm' ? p[1] : p[0] === 'practice' ? PRACTICE_MODULE[p[1]] : undefined
}

const SHORT: Record<string, string> = { grammar: 'Grammar', vocabulary: 'Vocabulary', listening: 'Listening', speaking: 'Speaking', readwrite: 'Reading & Writing', da: 'Professional' }

/** Menú de escritorio, como en la web de datos: Inicio, un enlace por módulo, Mis errores y Progreso. */
const TOPNAV: { href: string; label: string; match: (h: string) => boolean }[] = [
  { href: '#/', label: 'Inicio', match: (h) => h === '#/' || h === '#' },
  { href: '#/ruta', label: 'Ruta', match: (h) => h.startsWith('#/ruta') },
  ...MODULES.map((m) => ({ href: `#/m/${m.id}`, label: SHORT[m.id] ?? m.name, match: (h: string) => moduleOfHash(h) === m.id })),
  { href: '#/errores', label: 'Mis errores', match: (h) => h.startsWith('#/errores') },
  { href: '#/progress', label: 'Progreso', match: (h) => h.startsWith('#/progress') },
]

/** Barra inferior del celular. */
const TABBAR: { href: string; icon: IconName; label: string; match: (h: string) => boolean }[] = [
  { href: '#/', icon: 'today', label: 'Inicio', match: (h) => h === '#/' || h === '#' },
  { href: '#/ruta', icon: 'target', label: 'Ruta', match: (h) => h.startsWith('#/ruta') },
  { href: '#/modulos', icon: 'grammar', label: 'Módulos', match: (h) => h.startsWith('#/modulos') || !!moduleOfHash(h) },
  { href: '#/errores', icon: 'review', label: 'Errores', match: (h) => h.startsWith('#/errores') },
  { href: '#/progress', icon: 'progress', label: 'Progreso', match: (h) => h.startsWith('#/progress') },
]

function route(h: string) {
  const p = h.replace(/^#\/?/, '').split('/').filter(Boolean)
  switch (p[0]) {
    case undefined:
      return <HomeView />
    case 'modulos':
      return <ModulesView />
    case 'm': {
      const m = moduleById(p[1])
      if (!m) return <ModulesView />
      const t = p[2] ? m.topics.find((x) => x.id === p[2]) : undefined
      return t ? <TopicView key={t.id + (p[3] ?? '')} m={m} t={t} sec={p[3]} /> : <ModuleView m={m} />
    }
    case 'ruta':
      if (p[1] === 'simulacro') return <MockView key={p[2] ?? 'a1'} kind={p[2] === 'pro' ? 'PRO' : p[2] === 'b1' ? 'B1' : p[2] === 'a2' ? 'A2' : 'A1'} />
      return p[1] && p[2] === 'evaluacion' ? <UnitEvalView key={p[1]} id={p[1]} /> : <RouteView />
    case 'errores':
      return <ErrorsView />
    case 'diagnostic':
      return <DiagnosticView />
    case 'progress':
      return <ProgressView />
    case 'settings':
      return <Settings />
    case 'about':
      return <AboutView />
    case 'practice':
      switch (p[1]) {
        case undefined:
          return <PracticeHub />
        case 'review':
          return <ReviewPage />
        case 'grammar':
          return p[2] ? <GrammarTopicPage key={p[2]} id={p[2]} /> : <ModuleView m={moduleById('grammar')!} />
        case 'vocab':
          return <VocabPage />
        case 'listening':
          return p[2] ? <ListeningPage key={p[2]} id={p[2]} /> : <ListeningList />
        case 'reading':
          return p[2] ? <ReadingPage key={p[2]} id={p[2]} /> : <ReadingList />
        case 'speaking':
          return p[2] ? <SpeakingPage key={p[2]} id={p[2]} /> : <SpeakingList />
        case 'writing':
          return p[2] ? <WritingPage key={p[2]} id={p[2]} /> : <WritingList />
        case 'interview':
          return <InterviewPage />
        case 'da':
          return <DaPage />
      }
  }
  return <HomeView />
}

function ThemeToggle() {
  const { mode, cycle } = useTheme()
  const icon: IconName = mode === 'auto' ? 'auto' : mode === 'light' ? 'sun' : 'moon'
  return (
    <button type="button" className="theme-toggle" onClick={cycle} title={`Tema: ${THEME_LABEL[mode]} (toca para cambiar)`} aria-label={`Tema: ${THEME_LABEL[mode]}. Cambiar tema`}>
      <Icon name={icon} size={18} />
      <span>{THEME_LABEL[mode]}</span>
    </button>
  )
}

export default function App() {
  const hash = useHash()
  const { loaded } = useStore()
  return (
    <div className="app">
      <header className="topbar">
        <div className="topbar-in">
          <a className="brand" href="#/">
            <Logo size={38} />
            <span>
              English Career Lab
              <small>por {PROFILE.fullName}</small>
            </span>
          </a>
          <a className={`icon-link${hash.startsWith('#/about') ? ' on' : ''}`} href="#/about" title="Sobre mí" aria-label="Sobre mí">
            <Icon name="about" size={19} />
          </a>
          <a className={`icon-link${hash.startsWith('#/settings') ? ' on' : ''}`} href="#/settings" title="Ajustes" aria-label="Ajustes">
            <Icon name="settings" size={19} />
          </a>
          <SaveButton />
          <ThemeToggle />
        </div>
        <div className="topnav-wrap">
          <nav className="topnav" aria-label="Secciones">
            {TOPNAV.map((n) => (
              <a key={n.href} href={n.href} className={n.match(hash) ? 'on' : ''}>
                {n.label}
              </a>
            ))}
          </nav>
        </div>
      </header>
      <main className="main">{loaded ? route(hash) : <p className="muted center">Cargando tu progreso…</p>}</main>
      <nav className="tabbar" aria-label="Secciones">
        {TABBAR.map((n) => (
          <a key={n.href} href={n.href} className={n.match(hash) ? 'on' : ''}>
            <Icon name={n.icon} size={22} />
            <span>{n.label}</span>
          </a>
        ))}
      </nav>
    </div>
  )
}
