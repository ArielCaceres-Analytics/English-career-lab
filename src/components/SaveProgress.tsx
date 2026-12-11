import { useRef, useState } from 'react'
import * as db from '../lib/db'
import { enviarAJarvis, jarvisActivo } from '../lib/jarvis'
import { useStore } from '../store'

/** Guarda el progreso: descarga el respaldo y, si Jarvis ya se usó en esta PC, se lo envía. */
export async function saveProgress(): Promise<string> {
  await db.persistStorage()
  await db.downloadBackup()
  let text = 'Progreso guardado. Se descargó tu respaldo (.json): guárdalo en Google Drive o en tu correo para no perderlo.'
  if (jarvisActivo()) {
    const j = await enviarAJarvis()
    if (j.ok) text += ' También se envió a Jarvis.'
  }
  return text
}

/** Botón compacto para la barra superior (visible en todas las pantallas). */
export function SaveButton() {
  const [toast, setToast] = useState('')
  const [busy, setBusy] = useState(false)
  return (
    <>
      <button
        type="button"
        className="btn-save"
        title="Guardar progreso"
        disabled={busy}
        onClick={async () => {
          setBusy(true)
          setToast(await saveProgress())
          setBusy(false)
          setTimeout(() => setToast(''), 6000)
        }}
      >
        💾 <span>Guardar</span>
      </button>
      {toast && (
        <p className="toast" role="status">
          {toast}
        </p>
      )}
    </>
  )
}

const fmt = (d: Date) => d.toLocaleDateString('es-PE', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' })

/** Botón visible en Inicio para guardar (descargar) y recuperar el progreso. */
export function SaveProgress() {
  const { reload } = useStore()
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null)
  const [last, setLast] = useState(db.lastBackup())
  const [busy, setBusy] = useState(false)
  const file = useRef<HTMLInputElement>(null)

  const save = async () => {
    setBusy(true)
    const text = await saveProgress()
    setLast(db.lastBackup())
    setMsg({ ok: true, text })
    setBusy(false)
  }

  const restore = async (f: File) => {
    try {
      await db.importJson(await f.text())
      await reload()
      setMsg({ ok: true, text: 'Progreso recuperado correctamente.' })
    } catch (e) {
      setMsg({ ok: false, text: `No se pudo recuperar: ${(e as Error).message}` })
    }
  }

  return (
    <section className="card">
      <div className="cta-row">
        <div>
          <h3>💾 Guardar progreso</h3>
          <p className="muted small">
            Tu avance se guarda solo en este navegador. Descarga un respaldo de vez en cuando para no perderlo y para pasarlo a otro equipo.
            {last ? ` Último respaldo: ${fmt(last)}` : ' Aún no has guardado un respaldo.'}
          </p>
        </div>
        <div className="row wrap">
          <button type="button" className="btn" onClick={() => file.current?.click()}>
            Recuperar
          </button>
          <button type="button" className="btn primary" onClick={save} disabled={busy}>
            💾 Guardar progreso
          </button>
          <input
            ref={file}
            type="file"
            accept="application/json,.json"
            hidden
            onChange={(e) => {
              const f = e.target.files?.[0]
              if (f) void restore(f)
              e.target.value = ''
            }}
          />
        </div>
      </div>
      {msg && (
        <p className={msg.ok ? 'ok-box small' : 'warn-box'} role="status">
          {msg.text}
        </p>
      )}
    </section>
  )
}
