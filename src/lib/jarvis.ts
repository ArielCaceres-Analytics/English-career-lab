/**
 * Puente con Jarvis (el asistente de escritorio de Ariel en su PC con Windows).
 * Jarvis escucha solo en esta computadora (127.0.0.1) y recibe el avance para elegir qué practicar en su modo inglés.
 * Nada sale a internet: el envío va directo a la PC donde está abierta la página.
 */
import { exportJson } from './db'

const URL_JARVIS = 'http://127.0.0.1:47321/ingles/avance'
const CLAVE = 'ecl-jarvis'

/** true si alguna vez se envió bien desde este dispositivo (así el envío automático no da errores en el celular). */
export function jarvisActivo(): boolean {
  try {
    return localStorage.getItem(CLAVE) === '1'
  } catch {
    return false
  }
}

function recordar(activo: boolean) {
  try {
    if (activo) localStorage.setItem(CLAVE, '1')
    else localStorage.removeItem(CLAVE)
  } catch {
    /* sin almacenamiento: no pasa nada */
  }
}

/** Envía todo el progreso a Jarvis. Devuelve el mensaje para mostrar. */
export async function enviarAJarvis(): Promise<{ ok: boolean; mensaje: string }> {
  try {
    const r = await fetch(URL_JARVIS, {
      method: 'POST',
      // text/plain evita la verificación previa de CORS; Jarvis igual revisa el origen
      headers: { 'Content-Type': 'text/plain' },
      body: await exportJson(),
      targetAddressSpace: 'local',
    } as RequestInit)
    const datos = (await r.json().catch(() => ({}))) as { mensaje?: string }
    if (!r.ok) return { ok: false, mensaje: datos.mensaje || `Jarvis respondió con error ${r.status}.` }
    recordar(true)
    return { ok: true, mensaje: datos.mensaje || 'Avance enviado a Jarvis.' }
  } catch {
    return {
      ok: false,
      mensaje:
        'No encontré a Jarvis. Ábrelo en esta PC y vuelve a intentar. Si Chrome pregunta por acceso a la red local, pulsa «Permitir».',
    }
  }
}

let pendiente: ReturnType<typeof setTimeout> | undefined
/** Después de practicar speaking, manda el avance solo (si Jarvis ya se usó en este dispositivo). Silencioso si falla. */
export function enviarAJarvisLuego(): void {
  if (!jarvisActivo()) return
  clearTimeout(pendiente)
  pendiente = setTimeout(() => void enviarAJarvis(), 4000)
}
