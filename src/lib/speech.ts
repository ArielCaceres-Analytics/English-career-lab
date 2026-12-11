/** Audio gratuito del navegador: Speech Synthesis (voz), Speech Recognition (transcripción) y MediaRecorder (grabarte). */

export const ttsSupported = typeof window !== 'undefined' && 'speechSynthesis' in window

export function englishVoices(): SpeechSynthesisVoice[] {
  if (!ttsSupported) return []
  return speechSynthesis.getVoices().filter((v) => v.lang.toLowerCase().startsWith('en'))
}

/** Las voces cargan de forma asíncrona en Chrome. */
export function onVoicesReady(cb: () => void) {
  if (!ttsSupported) return () => {}
  cb()
  speechSynthesis.addEventListener('voiceschanged', cb)
  return () => speechSynthesis.removeEventListener('voiceschanged', cb)
}

/** Velocidad «normal» por defecto. Las velocidades fijas de cada botón se escalan respecto a ella. */
export const DEFAULT_RATE = 0.8
const BASE_RATE = 0.9

let prefs: { voiceURI?: string; rate: number } = { rate: DEFAULT_RATE }
export function setSpeechPrefs(p: { voiceURI?: string; rate: number }) {
  prefs = p
}

/** Puntaje de calidad: las voces neuronales («Natural», «Online», Google) suenan mucho más claras que las de escritorio. */
export function voiceScore(v: Pick<SpeechSynthesisVoice, 'name' | 'lang'>): number {
  const name = v.name.toLowerCase()
  const lang = v.lang.replace('_', '-').toLowerCase()
  let s = 0
  if (/natural|neural|online|premium|enhanced/.test(name)) s += 100
  if (/aria|jenny|ava|andrew|emma|brian|guy|michelle|samantha|sonia|libby|ryan/.test(name)) s += 30
  if (name.includes('google')) s += 60
  if (lang === 'en-us') s += 20
  else if (lang === 'en-gb') s += 10
  if (/david|zira|mark|hazel|george|espeak/.test(name) && !/natural|online/.test(name)) s -= 20
  return s
}

/** Voces en inglés de mejor a peor. */
export function rankedVoices(): SpeechSynthesisVoice[] {
  return englishVoices()
    .map((v, i) => ({ v, i, s: voiceScore(v) }))
    .sort((a, b) => b.s - a.s || a.i - b.i)
    .map((x) => x.v)
}

function pickVoice(alt = false): SpeechSynthesisVoice | undefined {
  const pool = rankedVoices()
  if (!pool.length) return undefined
  const chosen = pool.find((v) => v.voiceURI === prefs.voiceURI) ?? pool[0]
  if (!alt) return chosen
  // Segunda voz para diálogos: la mejor que no sea la elegida (de preferencia del mismo acento).
  return pool.find((v) => v !== chosen && v.lang === chosen.lang) ?? pool.find((v) => v !== chosen) ?? chosen
}

/** Divide en oraciones para leer con pausas cortas (y evitar que Chrome corte audios largos). */
export function splitSentences(text: string): string[] {
  const parts = text.match(/[^.!?…]+(?:[.!?…]+["')\]]*|$)/g) ?? [text]
  return parts.map((p) => p.trim()).filter(Boolean)
}

const pause = (ms: number) => new Promise((r) => setTimeout(r, ms))
let session = 0

function sayOne(text: string, rate: number, v?: SpeechSynthesisVoice): Promise<void> {
  return new Promise((resolve) => {
    const u = new SpeechSynthesisUtterance(text)
    if (v) u.voice = v
    u.lang = v?.lang ?? 'en-US'
    u.rate = rate
    u.onend = () => resolve()
    u.onerror = () => resolve()
    speechSynthesis.speak(u)
  })
}

/**
 * Lee el texto. `rate` es una velocidad fija pensada para la velocidad base 0.9;
 * se ajusta a la velocidad elegida en Ajustes (así «Lento» siempre es más lento que «Normal»).
 */
export async function speak(text: string, opts: { rate?: number; alt?: boolean } = {}): Promise<void> {
  if (!ttsSupported) return
  const id = ++session
  const scale = prefs.rate / BASE_RATE
  const rate = Math.max(0.5, Math.min(1.3, opts.rate !== undefined ? opts.rate * scale : prefs.rate))
  const v = pickVoice(opts.alt)
  const parts = splitSentences(text)
  const gap = rate < 0.75 ? 450 : 250
  for (let i = 0; i < parts.length; i++) {
    if (id !== session) return
    await sayOne(parts[i], rate, v)
    if (i < parts.length - 1 && id === session) await pause(gap)
  }
}

export function stopSpeaking() {
  session++
  if (ttsSupported) speechSynthesis.cancel()
}

type SR = {
  lang: string
  interimResults: boolean
  maxAlternatives: number
  continuous: boolean
  start(): void
  stop(): void
  abort(): void
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }> & { isFinal: boolean }> }) => void) | null
  onerror: ((e: { error: string }) => void) | null
  onend: (() => void) | null
}

function srCtor(): (new () => SR) | undefined {
  const w = window as unknown as { SpeechRecognition?: new () => SR; webkitSpeechRecognition?: new () => SR }
  return w.SpeechRecognition ?? w.webkitSpeechRecognition
}

export const srSupported = typeof window !== 'undefined' && !!srCtor()

/** Transcribe lo que dices. Es reconocimiento de texto, no una evaluación fonética. */
export function listen(onText: (text: string, final: boolean) => void): { stop: () => void; done: Promise<string> } {
  const Ctor = srCtor()
  if (!Ctor) return { stop: () => {}, done: Promise.reject(new Error('unsupported')) }
  const rec = new Ctor()
  rec.lang = 'en-US'
  rec.interimResults = true
  rec.maxAlternatives = 1
  rec.continuous = true
  let finalText = ''
  const done = new Promise<string>((resolve, reject) => {
    rec.onresult = (e) => {
      let interim = ''
      finalText = ''
      for (let i = 0; i < e.results.length; i++) {
        const r = e.results[i]
        if (r.isFinal) finalText += r[0].transcript + ' '
        else interim += r[0].transcript
      }
      onText((finalText + interim).trim(), !interim)
    }
    rec.onerror = (e) => (e.error === 'no-speech' || e.error === 'aborted' ? resolve(finalText.trim()) : reject(new Error(e.error)))
    rec.onend = () => resolve(finalText.trim())
  })
  rec.start()
  return { stop: () => rec.stop(), done }
}

export const recorderSupported = typeof window !== 'undefined' && 'MediaRecorder' in window && !!navigator.mediaDevices?.getUserMedia

export async function startRecording(): Promise<{ stop: () => Promise<string> }> {
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
  const rec = new MediaRecorder(stream)
  const chunks: Blob[] = []
  rec.ondataavailable = (e) => e.data.size && chunks.push(e.data)
  rec.start()
  return {
    stop: () =>
      new Promise((resolve) => {
        rec.onstop = () => {
          stream.getTracks().forEach((t) => t.stop())
          resolve(URL.createObjectURL(new Blob(chunks, { type: rec.mimeType })))
        }
        rec.stop()
      }),
  }
}
