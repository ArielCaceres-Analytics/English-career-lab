import type { Level } from '../types'

// Prueba diagnóstica de inglés GENERAL (sin vocabulario de oficina ni de datos):
// 60 preguntas (20 gramática, 15 vocabulario, 15 escucha, 10 lectura) + 5 tareas de habla sin puntaje.
// Línea: nivel [unidad de la Ruta] | [audio o id de texto] | pregunta | *correcta ~ otra ~ otra
// Las preguntas A1, A2 y B1 llevan la unidad de la Ruta que evalúan (a1-1 … b1-5): el resultado recomienda en cuál empezar.
export const diagGrammar = `
A1 a1-1 | | She ___ my sister. | *is ~ are ~ am
A1 a1-1 | | ___ you from Peru? | *Are ~ Is ~ Do
A1 a1-2 | | He ___ in a hospital. | *works ~ work ~ working
A1 a1-2 | | I ___ like coffee. | *don't ~ doesn't ~ not
A1 a1-3 | | ___ you help me, please? | *Can ~ Do ~ Are
A1 a1-4 | | There ___ two bedrooms in my house. | *are ~ is ~ has
A1 a1-4 | | My birthday is ___ Monday. | *on ~ in ~ at
A1 a1-5 | | How ___ apples do you want? | *many ~ much ~ any
A1 a1-6 | | Look! The kids ___ in the park. | *are playing ~ play ~ plays
A2 a2-1 | | Yesterday I ___ to the beach. | *went ~ go ~ goed
A2 a2-1 | | ___ you see the game last night? | *Did ~ Do ~ Were
A2 a2-2 | | My brother is ___ than me. | *taller ~ more tall ~ tallest
A2 a2-3 | | I'm going ___ my grandmother tomorrow. | *to visit ~ visit ~ visiting
A2 a2-4 | | You look tired. You ___ rest. | *should ~ should to ~ shoulds
B1 b1-1 | | I ___ in Lima since 2020. | *have lived ~ live ~ lived
B1 b1-2 | | If I ___ more money, I would travel more. | *had ~ have ~ will have
B1 b1-4 | | This bridge ___ built in 1990. | *was ~ were ~ is being
B1 b1-1 | | I used to ___ soccer every day. | *play ~ playing ~ played
B2 | | If I had known, I ___ you. | *would have called ~ would call ~ had called
B2 | | By next year, she ___ here for ten years. | *will have lived ~ will live ~ has lived
`
export const diagVocab = `
A1 a1-1 | | "Brother" in Spanish is… | *hermano ~ hermana ~ primo
A1 a1-2 | | "Tuesday" in Spanish is… | *martes ~ jueves ~ miércoles
A1 a1-3 | | "Umbrella" means… | *paraguas ~ sombrero ~ billetera
A1 a1-4 | | "Kitchen" means… | *cocina ~ dormitorio ~ baño
A1 a1-5 | | The opposite of "cheap" is… | *expensive ~ easy ~ small
A1 a1-6 | | I ___ the guitar on weekends. | *play ~ do ~ make
A2 a2-2 | | "Suitcase" means… | *maleta ~ traje ~ asiento
A2 a2-4 | | I have a headache. I need to see a ___. | *doctor ~ waiter ~ driver
A2 a2-2 | | It's very ___ today. Take a jacket. | *cold ~ hot ~ sunny
A2 a2-5 | | Can I ___ on this jacket? | *try ~ test ~ prove
B1 b1-5 | | I'm looking ___ my keys. I can't find them. | *for ~ at ~ after
B1 b1-5 | | She ___ up smoking last year. | *gave ~ took ~ put
B1 b1-3 | | "Reliable" means… | *confiable ~ relajado ~ religioso
B2 | | The weather was awful, but we ___ to enjoy the trip. | *managed ~ succeeded ~ achieved
B2 | | He never changes his mind. He is very ___. | *stubborn ~ generous ~ curious
`
export const diagListening = `
A1 a1-1 | Hi, my name is Laura. I'm from Canada. I'm a teacher. | Where is Laura from? | *Canada ~ Colombia ~ California
A1 a1-1 | I have two brothers and one sister. | How many sisters does the speaker have? | *One ~ Two ~ Three
A1 a1-2 | The class is at ten thirty on Monday. | What time is the class? | *10:30 ~ 10:13 ~ 2:30
A1 a1-3 | Excuse me, can you repeat that, please? | What does the speaker want? | *To hear it again ~ To leave ~ To pay
A1 a1-4 | The pharmacy is next to the bank, opposite the park. | Where is the pharmacy? | *Next to the bank ~ Next to the park ~ In the park
A1 a1-5 | Two coffees and a cheese sandwich, please. How much is it? | What does the speaker order? | *Two coffees and a sandwich ~ One coffee and a cake ~ Two teas and a sandwich
A2 a2-1 | Yesterday I stayed at home because my son was sick. | Why did the speaker stay at home? | *The son was sick. ~ It was raining. ~ The speaker was sick.
A2 a2-2 | The train leaves at eight fifteen from platform two. | When does the train leave? | *8:15 ~ 8:50 ~ 2:15
A2 a2-3 | I'm going to visit my parents tomorrow morning, before nine. | When will the speaker visit the parents? | *Tomorrow before nine ~ Today at nine ~ Tomorrow afternoon
A2 a2-4 | Could you call me back? I'm at the doctor's until three. | When is the speaker free? | *After three ~ Before three ~ Now
B1 b1-1 | We've lived in this apartment for two years, and we still don't have a sofa. | How long have they lived there? | *Two years ~ Two months ~ Two weeks
B1 b1-2 | If it rains tomorrow, we'll go to the museum instead of the beach. | Where will they go if it rains? | *The museum ~ The beach ~ Home
B1 b1-3 | I'd rather not take the bus, because it's always full in the morning. | Why doesn't the speaker want the bus? | *It's always full ~ It's expensive ~ It's slow
B2 | Although the hotel was a bit noisy, the staff were so friendly that we'd definitely go back. | What does the speaker think? | *They would return. ~ They didn't like the staff. ~ The hotel was quiet.
B2 | Had we left earlier, we wouldn't have missed the flight. | What happened? | *They missed the flight because they left late. ~ They left early. ~ They took the flight.
`
export const diagReadingTexts: Record<string, { level: Level; text: string }> = {
  t1: { level: 'A1', text: "Hi, I'm Tom. I am 30 years old and I live in Chicago with my wife and two kids. I'm a nurse. I start work at 7 a.m. and finish at 3 p.m. On weekends I play soccer with my friends." },
  t2: { level: 'A2', text: 'Last summer my family and I went to Cusco. We stayed in a small hotel near the main square. The weather was cold at night, so we bought warm jackets at the market. Next year we are going to visit the north of Peru.' },
  t3: { level: 'B1', text: 'Many people in big cities have started using bicycles to get to work. Since public transport is often crowded, cycling has become a faster option for short trips. However, cities need safe bike lanes if they want more people to cycle.' },
  t4: { level: 'B2', text: 'While social media is often blamed for making people lonely, the evidence is more nuanced. Those who use it to keep in touch with friends tend to feel more connected, whereas endless passive scrolling is linked to lower well-being.' },
}
export const diagReading = `
A1 a1-1 | t1 | Where does Tom live? | *Chicago ~ Canada ~ The text doesn't say.
A1 a1-2 | t1 | What time does Tom finish work? | *3 p.m. ~ 7 a.m. ~ 7 p.m.
A1 a1-6 | t1 | What does Tom do on weekends? | *Plays soccer ~ Works ~ Studies
A2 a2-2 | t2 | Where did they stay? | *In a small hotel near the main square ~ In a big hotel ~ At a friend's house
A2 a2-1 | t2 | Why did they buy jackets? | *It was cold at night. ~ They were cheap. ~ It was raining.
A2 a2-3 | t2 | What are they going to do next year? | *Visit the north of Peru ~ Go back to Cusco ~ Buy a house
B1 b1-4 | t3 | According to the text, why do people cycle to work? | *It's faster than crowded public transport. ~ It's cheaper than a car. ~ Their companies pay for it.
B1 b1-4 | t3 | What do cities need, according to the text? | *Safe bike lanes ~ More buses ~ Cheaper bicycles
B2 | t4 | What is the author's main point? | *The effect of social media depends on how people use it. ~ Social media always makes people lonely. ~ People should stop using social media.
B2 | t4 | Who tends to feel more connected? | *People who use it to keep in touch with friends ~ People who scroll a lot ~ People who don't use it
`
export const diagSpeaking = [
  { prompt: 'Introduce yourself: your name, where you are from and what you do.', es: 'Preséntate: nombre, de dónde eres y a qué te dedicas.' },
  { prompt: 'Describe your typical day.', es: 'Describe un día típico.' },
  { prompt: 'Describe your house or your neighborhood.', es: 'Describe tu casa o tu barrio.' },
  { prompt: 'What did you do last weekend?', es: '¿Qué hiciste el fin de semana pasado?' },
  { prompt: 'What are your plans for next year?', es: '¿Cuáles son tus planes para el próximo año?' },
]
