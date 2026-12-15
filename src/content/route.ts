// Ruta de aprendizaje: unidades que enlazan temas que ya existen en los módulos.
// Es una recomendación encima de los módulos: no bloquea nada y no tiene progreso propio
// (el avance de una unidad es el de sus temas). Ver la auditoría de diciembre de 2026, etapa 4.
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
]

export const unitById = (id: string) => ROUTE.find((u) => u.id === id)
/** Unidad de General English a la que pertenece un tema (cada tema está en una sola unidad). */
export const unitOfTopic = (topicId: string) => ROUTE.find((u) => u.topics.includes(topicId))
