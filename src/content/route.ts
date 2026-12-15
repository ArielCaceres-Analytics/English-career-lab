// Ruta de aprendizaje: unidades que enlazan temas que ya existen en los módulos.
// Es una recomendación encima de los módulos: no bloquea nada y no tiene progreso propio
// (el avance de una unidad es el de sus temas). Ver la auditoría de diciembre de 2026, etapas 4 (A1), 5 (A2) y 6 (B1).
import type { Level } from '../types'

export interface RouteUnit {
  id: string
  level: Level
  title: string
  titleEs: string
  /** Lo que podrás hacer al terminar la unidad. */
  goal: string
  /** Temas de General English de la unidad, en el orden sugerido (alterna gramática, palabras y habilidades). */
  topics: string[]
  /** Temas de Professional English que encajan con la unidad (opcionales, no cuentan para terminarla). */
  extra?: string[]
  /** Temas de gramática que conviene dominar antes de empezar la unidad (solo un aviso). */
  requires?: string[]
}

export const ROUTE: RouteUnit[] = [
  {
    id: 'a1-1',
    level: 'A1',
    title: "Hello, I'm…",
    titleEs: 'Presentarte y dar tus datos',
    goal: 'Saludar, decir tu nombre, edad, país, profesión y hablar de tu familia.',
    topics: ['v13', 'g01', 'v14', 'g02', 'v01', 'g03', 'v15', 'v04', 'l01', 'sp01', 'rw01'],
    extra: ['d01'],
  },
  {
    id: 'a1-2',
    level: 'A1',
    title: 'My day',
    titleEs: 'Tu rutina y tus horarios',
    goal: 'Contar tu día, decir a qué hora haces cada cosa y con qué frecuencia.',
    topics: ['v16', 'g04', 'v03', 'g05', 'v02', 'g06', 'l03', 'sp02'],
    extra: ['v05', 'v06'],
    requires: ['g01'],
  },
  {
    id: 'a1-3',
    level: 'A1',
    title: 'Can you help me?',
    titleEs: 'Pedir ayuda y hacer preguntas',
    goal: 'Pedir ayuda y permiso, decir lo que sabes hacer, hacer preguntas y pedir que te repitan.',
    topics: ['g11', 'v19', 'g17', 'v08', 'l05', 'sp03'],
    requires: ['g04', 'g05'],
  },
  {
    id: 'a1-4',
    level: 'A1',
    title: 'Home and city',
    titleEs: 'Tu casa y tu ciudad',
    goal: 'Describir tu casa y tu barrio, decir dónde están las cosas y qué ropa llevas.',
    topics: ['v18', 'g07', 'v10', 'g08', 'v17'],
    extra: ['l02', 'rw03'],
    requires: ['g01', 'g03'],
  },
  {
    id: 'a1-5',
    level: 'A1',
    title: 'Food and shopping',
    titleEs: 'Comida y compras',
    goal: 'Pedir comida, comprar, preguntar precios y decir qué te gusta.',
    topics: ['v11', 'g09', 'v20', 'g18', 'sp04'],
    requires: ['g04', 'g05', 'g07'],
  },
  {
    id: 'a1-6',
    level: 'A1',
    title: 'Free time, right now',
    titleEs: 'Tiempo libre y lo que pasa ahora',
    goal: 'Hablar de tus pasatiempos y sentimientos, de lo que está pasando ahora, y dar instrucciones.',
    topics: ['v21', 'g10', 'v09', 'g19', 'g20', 'l04'],
    extra: ['l06'],
    requires: ['g04', 'g05'],
  },
  {
    id: 'a2-1',
    level: 'A2',
    title: 'Last weekend',
    titleEs: 'Contar lo que hiciste',
    goal: 'Contar tu fin de semana o un día especial: qué hiciste, qué estabas haciendo y qué pasó.',
    topics: ['g12', 'v07', 'g13', 'g22', 'rw05'],
    extra: ['l07', 'sp05'],
    requires: ['g04', 'g05'],
  },
  {
    id: 'a2-2',
    level: 'A2',
    title: 'Travel',
    titleEs: 'Viajes, hoteles y clima',
    goal: 'Viajar por tu cuenta: comprar pasajes, registrarte en un hotel, hablar del clima y comparar lugares.',
    topics: ['v22', 'v24', 'g21', 'v27', 'l09', 'sp07', 'rw08'],
    requires: ['g12'],
  },
  {
    id: 'a2-3',
    level: 'A2',
    title: 'Plans and invitations',
    titleEs: 'Planes e invitaciones',
    goal: 'Hacer planes, invitar, aceptar o rechazar, y escribir mensajes a amigos.',
    topics: ['g14', 'v30', 'g15', 'v29', 'rw09'],
    extra: ['l08', 'sp06', 'rw07'],
    requires: ['g10'],
  },
  {
    id: 'a2-4',
    level: 'A2',
    title: 'Health and advice',
    titleEs: 'Salud, comida y consejos',
    goal: 'Explicar qué te duele, entender al médico, pedir en un restaurante y dar consejos.',
    topics: ['v26', 'g16', 'v25', 'g24', 'l10'],
    requires: ['g11'],
  },
  {
    id: 'a2-5',
    level: 'A2',
    title: 'Life stories',
    titleEs: 'Tu vida, estudios y experiencias',
    goal: 'Hablar de tus estudios y experiencias de vida (Have you ever…?), con números grandes y fechas.',
    topics: ['v28', 'g23', 'v23', 'sp08'],
    extra: ['rw02', 'rw04', 'rw06'],
    requires: ['g12', 'g13'],
  },
  {
    id: 'b1-1',
    level: 'B1',
    title: 'Life experiences',
    titleEs: 'Experiencias de vida',
    goal: 'Contar cómo cambió tu vida: lo que hacías antes (used to), lo que ya has hecho y desde cuándo.',
    topics: ['v32', 'g25', 'g26', 'sp10'],
    extra: ['d15'],
    requires: ['g13', 'g23'],
  },
  {
    id: 'b1-2',
    level: 'B1',
    title: 'Problems and solutions',
    titleEs: 'Problemas y soluciones',
    goal: 'Explicar un problema, reclamar con cortesía y proponer soluciones (If…, I will / I would…).',
    topics: ['v33', 'g27', 'l11', 'sp09'],
    extra: ['d13', 'd14'],
    requires: ['g25'],
  },
  {
    id: 'b1-3',
    level: 'B1',
    title: 'Opinions',
    titleEs: 'Dar tu opinión',
    goal: 'Dar y justificar tu opinión, comparar ventajas y desventajas, y escribir un texto bien conectado.',
    topics: ['v31', 'g33', 'g30', 'rw10'],
    extra: ['d08'],
    requires: ['g27'],
  },
  {
    id: 'b1-4',
    level: 'B1',
    title: 'News and the world',
    titleEs: 'Noticias y el mundo',
    goal: 'Entender y comentar noticias sencillas sobre la sociedad y el medio ambiente (pasiva y relativas).',
    topics: ['v34', 'g29', 'v35', 'g28', 'l12', 'rw11'],
    extra: ['d06'],
    requires: ['g25', 'g33'],
  },
  {
    id: 'b1-5',
    level: 'B1',
    title: 'Conversations',
    titleEs: 'Conversaciones del día a día',
    goal: 'Contar lo que otros dijeron, hacer suposiciones (might, must) y hablar de dinero y cifras.',
    topics: ['v37', 'g32', 'v36', 'g31', 'v38'],
    extra: ['d07'],
    requires: ['g29', 'g28'],
  },
]

export const unitById = (id: string) => ROUTE.find((u) => u.id === id)
/** Unidad de General English a la que pertenece un tema (cada tema está en una sola unidad). */
export const unitOfTopic = (topicId: string) => ROUTE.find((u) => u.topics.includes(topicId))
