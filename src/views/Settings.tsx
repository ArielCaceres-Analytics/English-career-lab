import { useEffect, useState } from 'react'
import { Card, Header } from '../components/ui'
import * as db from '../lib/db'
import { enviarAJarvis } from '../lib/jarvis'
import { onVoicesReady, rankedVoices, voiceScore, recorderSupported, speak, stopSpeaking, srSupported, ttsSupported } from '../lib/speech'
import { useStore } from '../store'

const SPEEDS = [
  { label: '🐢 Lenta', rate: 0.65 },
  { label: 'Normal', rate: 0.8 },
  { label: 'Natural', rate: 0.95 },
]

export function Settings() {
  const { profile, updateProfile, reload } = useStore()
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([])
  const [msg, setMsg] = useState('')
  const [jarvis, setJarvis] = useState<{ ok: boolean; mensaje: string } | null>(null)
  const [enviando, setEnviando] = useState(false)
  useEffect(() => onVoicesReady(() => setVoices(rankedVoices())), [])

  const exportData = async () => {
    const json = await db.exportJson()
    const blob = new Blob([json], { type: 'application/json' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = `english-career-lab-respaldo-${new Date().toISOString().slice(0, 10)}.json`
    a.click()
    URL.revokeObjectURL(a.href)
    setMsg('Respaldo descargado. Guárdalo en Google Drive, iCloud o tu correo.')
  }

  const enviarJarvis = async () => {
    setEnviando(true)
    setJarvis(await enviarAJarvis())
    setEnviando(false)
  }

  const importData = async (file: File) => {
    try {
      await db.importJson(await file.text())
      await reload()
      setMsg('Progreso importado correctamente.')
    } catch (e) {
      setMsg(`No se pudo importar: ${(e as Error).message}`)
    }
  }

  return (
    <div>
      <Header title="Settings" es="Ajustes" subtitle="Voz, palabras nuevas por lección y respaldo de tu progreso" />
      <Card>
        <h3>Voz en inglés</h3>
        {ttsSupported ? (
          <>
            <select value={profile.voiceURI ?? ''} onChange={(e) => updateProfile((p) => ({ ...p, voiceURI: e.target.value || undefined }))}>
              <option value="">Automática (la voz más clara disponible{voices[0] ? `: ${voices[0].name}` : ''})</option>
              {voices.map((v) => (
                <option key={v.voiceURI} value={v.voiceURI}>
                  {voiceScore(v) >= 60 ? '★ ' : ''}
                  {v.name} ({v.lang})
                </option>
              ))}
            </select>
            <p className="small muted">
              ★ = voz de alta calidad. En Windows, las voces más claras son las «Natural» de Microsoft (Aria, Jenny), que aparecen en <b>Microsoft Edge</b>; en Chrome, «Google US English».
            </p>
            <div className="row">
              {SPEEDS.map((s) => (
                <button key={s.rate} type="button" className={`btn${Math.abs(profile.rate - s.rate) < 0.01 ? ' primary' : ''}`} onClick={() => updateProfile((p) => ({ ...p, rate: s.rate }))}>
                  {s.label}
                </button>
              ))}
            </div>
            <label className="field">
              Velocidad: {profile.rate.toFixed(2)}
              <input type="range" min={0.5} max={1.2} step={0.05} value={profile.rate} onChange={(e) => updateProfile((p) => ({ ...p, rate: Number(e.target.value) }))} />
            </label>
            <p className="small muted">Esta es tu velocidad «normal». Los botones «Lento» de cada ejercicio van siempre más despacio que ella.</p>
            <button className="btn" onClick={() => { stopSpeaking(); void speak('Hi! I am a data analyst. I work with Excel, SQL and Power BI.') }}>
              🔊 Probar voz
            </button>
          </>
        ) : (
          <p className="warn-box">Tu navegador no tiene síntesis de voz.</p>
        )}
        <p className="small muted">
          Compatibilidad de este navegador: voz {ttsSupported ? '✓' : '✗'} · reconocimiento de voz {srSupported ? '✓' : '✗ (usa Chrome o Safari)'} · grabación {recorderSupported ? '✓' : '✗'}
        </p>
      </Card>

      <Card>
        <h3>Palabras nuevas por lección</h3>
        <select value={profile.newWordsPerDay} onChange={(e) => updateProfile((p) => ({ ...p, newWordsPerDay: Number(e.target.value) }))}>
          {[8, 10, 12, 15, 18, 20].map((n) => (
            <option key={n} value={n}>
              {n} palabras
            </option>
          ))}
        </select>
        <p className="small muted">Con 15 por lección llegas a ~1,000 palabras al terminar la fase 1 (65 lecciones).</p>
      </Card>

      <Card>
        <h3>Respaldo de tu progreso</h3>
        <p className="small muted">Tu progreso se guarda solo en este dispositivo (IndexedDB). Exporta un respaldo cada semana y úsalo para pasar tu avance de la laptop al iPhone.</p>
        <div className="row wrap">
          <button className="btn primary" onClick={exportData}>
            ⬇ Exportar progreso
          </button>
          <label className="btn">
            ⬆ Importar progreso
            <input type="file" accept="application/json,.json" hidden onChange={(e) => e.target.files?.[0] && importData(e.target.files[0])} />
          </label>
        </div>
        <p className="small muted">Importar reemplaza el progreso actual de este dispositivo.</p>
        {msg && <p className="feedback ok">{msg}</p>}
      </Card>

      <Card>
        <h3>Practicar con Jarvis</h3>
        <p className="small muted">
          Si Jarvis está abierto en esta PC, envíale tu avance: así sabe tu nivel, qué role-plays ya hiciste y qué frases te costaron, y
          practica speaking contigo por voz. Después de enviarlo una vez, se actualiza solo cada vez que practicas speaking.
        </p>
        <button className="btn primary" onClick={enviarJarvis} disabled={enviando}>
          {enviando ? 'Enviando…' : '🤖 Enviar avance a Jarvis'}
        </button>
        {jarvis && <p className={`feedback ${jarvis.ok ? 'ok' : 'bad'}`}>{jarvis.mensaje}</p>}
      </Card>

      <Card>
        <h3>Instalar la app</h3>
        <p className="small">
          <b>iPhone (Safari):</b> botón Compartir → “Agregar a pantalla de inicio”.
          <br />
          <b>Laptop (Chrome o Edge):</b> icono de instalar en la barra de direcciones → “Instalar”.
        </p>
      </Card>

      <Card>
        <h3>Borrar todo</h3>
        <button
          className="btn danger"
          onClick={async () => {
            if (prompt('Esto borra todo tu progreso de este dispositivo. Escribe BORRAR para confirmar.') === 'BORRAR') {
              await db.resetAll()
              await reload()
              setMsg('Progreso borrado.')
            }
          }}
        >
          Borrar mi progreso
        </button>
      </Card>
      <p className="center small muted">English Career Lab · sin cuentas, sin suscripciones · tus datos no salen de tu dispositivo</p>
    </div>
  )
}
