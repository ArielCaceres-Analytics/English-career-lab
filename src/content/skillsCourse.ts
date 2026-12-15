// Módulos Listening, Speaking y Reading & Writing organizados por temas.
// Cada tema agrupa material que ya existe (diálogos, role-plays, lecturas y escrituras) por situación,
// y los ejercicios y la prueba se generan desde ese material (ver src/lib/generate.ts).
import type { MediaTopicSrc } from '../types'

const L = (s: string) => s.split(',').map((x) => x.trim())

export const listeningCourse: MediaTopicSrc[] = [
  {
    id: 'l01', level: 'A1', title: 'First contact', titleEs: 'Presentaciones y primer contacto',
    dialogues: L('d01, d02, d04, d07, d18'),
    porque: 'Los primeros minutos con un equipo nuevo son los más difíciles de entender: nombres, deletreos, correos. Si entrenas el oído con estas conversaciones, el primer día no te toma por sorpresa.',
    antes: ['Entender saludos y presentaciones a velocidad normal.', 'Escribir un nombre o un correo que te deletrean.', 'Captar de dónde es alguien y qué hace.'],
    pista: 'Escucha primero sin leer. Fíjate en las palabras con acento: el nombre, el país y la profesión.',
    fichas: [
      { grupo: 'Cómo escuchar', titulo: 'Escucha en 3 pasos', resumen: 'Primero la idea general, luego los detalles, luego la transcripción.', para: 'Entrenar el oído sin frustrarte.', estructura: '1. Escucha sin leer: ¿quiénes hablan y de qué?\n2. Escucha otra vez buscando datos: nombres, números, lugares.\n3. Abre la transcripción y repite las frases que no entendiste (shadowing).', ojo: 'No traduzcas palabra por palabra mientras escuchas: busca las palabras clave.', ejemplos: ['Nice to meet you. — Mucho gusto.', 'How do you spell that? — ¿Cómo se deletrea?'] },
      { grupo: 'Lo que vas a oír', titulo: 'Deletrear y dar el correo', resumen: 'Las letras y los símbolos del correo se dicen en inglés.', para: 'Anotar datos por teléfono o en una videollamada.', estructura: 'A (ei) · E (i) · I (ai) · J (yei) · G (yi) · R (ar) · Y (uái)\n@ = **at** · . = **dot** · _ = **underscore** · - = **dash**', ojo: 'La E inglesa suena "i" y la I suena "ai": son las letras que más se confunden.', ejemplos: ['It\'s ariel dot caceres at gmail dot com.'] },
    ],
    ejemplo: { enunciado: 'Escuchas: "Hi, I\'m Kate, from the finance team. My email is kate dot lee at brightmart dot com."', pasos: ['Idea general: alguien se presenta y da su correo.', 'Datos: nombre **Kate**, equipo **finance**.', 'Correo: dot = punto, at = @.'], resultado: 'Kate, del equipo de finanzas: **kate.lee@brightmart.com**', porque: 'Primero la idea general y después los datos concretos, traduciendo at y dot.' },
  },
  {
    id: 'l02', level: 'A1', title: 'Around the office', titleEs: 'En la oficina',
    dialogues: L('d03, d06, d08, d21, d22, d25, d28'),
    porque: 'Conversaciones cortas sobre dónde está un archivo, quién es quién o si hay un problema: es lo que más vas a escuchar en un día normal de trabajo.',
    antes: ['Entender preguntas de lugar (Where is…? Is there…?).', 'Captar nombres de personas y cargos.', 'Reconocer there is / there are al oído.'],
    pista: 'Busca la palabra de pregunta (where, who, is there) y luego el lugar o la persona.',
    fichas: [
      { grupo: 'Lo que vas a oír', titulo: 'Preguntas de la oficina', resumen: 'Pocas preguntas se repiten todo el tiempo.', para: 'Anticipar lo que te van a preguntar.', estructura: '**Where is** the file? — It\'s in the shared folder.\n**Who is** your manager? — Her name is…\n**Is there** a problem? — Yes, there is. / No, there isn\'t.', ojo: 'There\'s suena "ders": es there is contraído.', ejemplos: ['Where is the sales file?', 'Is there a printer here?'] },
      { grupo: 'Cómo escuchar', titulo: 'Las palabras pequeñas', resumen: 'In, on, at y a/an casi no se oyen.', para: 'No perder detalles de lugar.', estructura: 'in the folder → "in-de-fóulder"\non the desk → "on-de-desk"\nan email → "a-ni-meil" (se une)', ojo: 'En inglés hablado las palabras se unen: escucha frases, no palabras sueltas.', ejemplos: ['It\'s on my desk.', 'There\'s an error in the file.'] },
    ],
    ejemplo: { enunciado: 'Escuchas: "Is there a problem with the report?" — "Yes, there are two errors in the totals."', pasos: ['Pregunta: is there = ¿hay?', 'Respuesta: there are two errors = hay dos errores.', 'Lugar: in the totals.'], resultado: 'Hay **dos errores en los totales** del reporte.', porque: 'There is / there are anuncian qué hay; in indica dónde.' },
  },
  {
    id: 'l03', level: 'A1', title: 'Routines and schedules', titleEs: 'Rutina, horarios y fechas',
    dialogues: L('d11, d12, d14, d16, d19, d20, d27, d35'),
    porque: 'Horas, días y fechas aparecen en cada reunión que agendas. Si no entiendes "at ten thirty on Thursday", llegas tarde a tu propia reunión.',
    antes: ['Entender horas y días a velocidad normal.', 'Distinguir thirteen / thirty al oído.', 'Captar cada cuánto hace algo alguien.'],
    pista: 'Anota los números apenas los oigas: hora, día y fecha. Luego escucha el resto.',
    fichas: [
      { grupo: 'Lo que vas a oír', titulo: 'Horas', resumen: 'Las horas se dicen con números y a veces con half / quarter.', para: 'Agendar sin confundirte.', estructura: '9:30 → nine thirty / half past nine\n9:15 → nine fifteen / a quarter past nine\n9:45 → nine forty-five / a quarter to ten', ojo: '13 (thirTEEN) lleva el acento al final; 30 (THIRty) al inicio.', ejemplos: ['The meeting is at ten thirty.', 'See you at a quarter past nine.'] },
      { grupo: 'Lo que vas a oír', titulo: 'Fechas', resumen: 'Mes + número ordinal.', para: 'Entender plazos.', estructura: 'March 5th → March fifth\nthe 1st → the first · the 2nd → the second · the 3rd → the third', ojo: 'Las fechas se dicen con ordinales: "May twenty-first", no "May twenty-one".', ejemplos: ['The deadline is June first.'] },
    ],
    ejemplo: { enunciado: 'Escuchas: "Can we meet on Thursday at a quarter to eleven?"', pasos: ['Día: Thursday = jueves.', 'Hora: a quarter to eleven = 15 minutos para las 11.', 'Resultado: 10:45.'], resultado: 'Reunión el **jueves a las 10:45**.', porque: '"A quarter to" resta 15 minutos a la hora siguiente.' },
  },
  {
    id: 'l04', level: 'A1', title: 'Daily life', titleEs: 'Vida diaria y tiempo libre',
    dialogues: L('d13, d15, d17, d23, d24, d26, d29, d32, d34'),
    porque: 'El small talk (familia, clima, fin de semana, comida) es lo que hace que un equipo remoto te conozca. Son las conversaciones más rápidas y naturales.',
    antes: ['Entender preguntas personales simples.', 'Seguir una conversación en un restaurante o una tienda.', 'Captar opiniones (I like…, I don\'t like…).'],
    pista: 'En el small talk las preguntas son predecibles: How was your weekend? What do you do for fun? How\'s the weather?',
    fichas: [
      { grupo: 'Lo que vas a oír', titulo: 'Preguntas de small talk', resumen: 'Cinco preguntas cubren casi todo.', para: 'Responder con naturalidad antes de una reunión.', estructura: 'How was your weekend?\nWhat do you do in your free time?\nHow\'s the weather there?\nDo you have any plans?\nDo you like…?', ojo: '"How are you?" casi siempre espera una respuesta corta: Good, thanks. And you?', ejemplos: ['How was your weekend? — It was great, thanks.'] },
      { grupo: 'Cómo escuchar', titulo: 'Tiendas y restaurantes', resumen: 'Frases fijas que se dicen rápido.', para: 'Entender a un mesero o vendedor.', estructura: 'Can I help you? · Anything else? · For here or to go?\nThat\'s 12 dollars. · Here you are.', ojo: '"For here or to go?" = ¿para comer aquí o para llevar?', ejemplos: ['Anything else? — No, that\'s all, thanks.'] },
    ],
    ejemplo: { enunciado: 'Escuchas: "For here or to go?"', pasos: ['For here = para aquí.', 'To go = para llevar.', 'Responde con una de las dos.'], resultado: '"**To go, please.**" (para llevar)', porque: 'Es una pregunta fija: se responde repitiendo la opción.' },
  },
  {
    id: 'l05', level: 'A1', title: 'Asking for help and calls', titleEs: 'Pedir ayuda y llamadas',
    dialogues: L('d09, d30, d36, d37, d38'),
    porque: 'Las llamadas y videollamadas son lo más difícil de entender: no ves los labios y a veces el audio se corta. Aquí entrenas justo eso.',
    antes: ['Entender instrucciones paso a paso.', 'Seguir una llamada corta con un compañero.', 'Reconocer cuándo te piden algo (Can you…? Could you…?).'],
    pista: 'Cuando oigas Can you / Could you, viene un pedido: presta atención al verbo que sigue.',
    fichas: [
      { grupo: 'Lo que vas a oír', titulo: 'Pedidos e instrucciones', resumen: 'Can you / Could you + verbo, o imperativo directo.', para: 'Saber qué te están pidiendo.', estructura: '**Could you** send me the file?\n**Can you** share your screen?\n**Click** on Refresh. **Open** the second tab.', ojo: 'Could you suena "cúdyu": se une.', ejemplos: ['Could you check the totals, please?'] },
      { grupo: 'Llamadas', titulo: 'Frases de llamada', resumen: 'Lo que se dice al empezar y cuando falla el audio.', para: 'No perderte en una llamada.', estructura: 'Can you hear me? · You\'re on mute. · You\'re breaking up.\nLet me call you back. · Sorry, can you repeat that?', ojo: 'Si no entiendes, pide que repitan: es normal en llamadas.', ejemplos: ['Sorry, you\'re breaking up. Can you repeat that?'] },
    ],
    ejemplo: { enunciado: 'Escuchas: "Could you move the call to Friday morning?"', pasos: ['Could you = pedido.', 'move the call = cambiar la llamada.', 'to Friday morning = al viernes en la mañana.'], resultado: 'Te piden **pasar la llamada al viernes en la mañana**.', porque: 'El verbo después de could you dice qué te piden.' },
  },
  {
    id: 'l06', level: 'A1', title: 'Work in progress', titleEs: 'Trabajo en curso y habilidades',
    dialogues: L('d05, d10, d31, d33, d39, d40'),
    porque: 'En un standup o en una revisión te preguntan qué estás haciendo y qué sabes hacer. Además, vas a oír números dichos en voz alta.',
    antes: ['Entender el presente continuo (I\'m working on…).', 'Captar números grandes y porcentajes.', 'Entender qué sabe hacer alguien (can / can\'t).'],
    pista: 'La terminación -ing indica algo en curso: working on, checking, cleaning.',
    fichas: [
      { grupo: 'Lo que vas a oír', titulo: 'Qué estás haciendo', resumen: 'Am / is / are + -ing.', para: 'Seguir un standup.', estructura: 'What are you working on? — I\'m working on the sales report.\nShe\'s cleaning the data. · They\'re testing the dashboard.', ojo: 'La contracción I\'m / she\'s / they\'re se oye muy corta.', ejemplos: ['I\'m still working on it.'] },
      { grupo: 'Lo que vas a oír', titulo: 'Números y porcentajes', resumen: 'Cifras que se dicen rápido.', para: 'Anotar resultados en una reunión.', estructura: '2,500 → two thousand five hundred\n3.5% → three point five percent\n1.2M → one point two million', ojo: 'El punto decimal se dice "point".', ejemplos: ['Sales went up twelve percent.'] },
    ],
    ejemplo: { enunciado: 'Escuchas: "Revenue was one point two million, up eight percent from last month."', pasos: ['one point two million = 1.2 millones.', 'up eight percent = subió 8%.', 'from last month = respecto al mes pasado.'], resultado: 'Ingresos de **1.2 millones, 8% más** que el mes pasado.', porque: '"point" es el decimal y "up" indica que subió.' },
  },
  {
    id: 'l07', level: 'A2', title: 'Telling the past', titleEs: 'Contar el pasado',
    dialogues: L('d41, d42, d43, d44, d45, d46, d47, d48, d50, d61, d62, d64'),
    porque: 'Cuando te cuentan qué pasó (un error, un viaje, un trabajo anterior) tienes que reconocer el pasado al oído, incluida la -ed que casi no suena.',
    antes: ['Reconocer verbos en pasado al oído (-ed e irregulares).', 'Entender preguntas con did.', 'Seguir una historia corta en orden.'],
    pista: 'Busca did, was / were y verbos irregulares (went, had, sent): anuncian pasado.',
    fichas: [
      { grupo: 'Cómo escuchar', titulo: 'La -ed que casi no suena', resumen: 'Worked suena "workt"; started suena "star-tid".', para: 'No confundir presente y pasado.', estructura: '/t/: worked, checked · /d/: cleaned, called · /ɪd/: started, updated\nPalabras de tiempo ayudan: yesterday, last week, ago', ojo: 'Si no oyes la -ed, busca la palabra de tiempo: yesterday te dice que es pasado.', ejemplos: ['I checked the numbers yesterday.'] },
      { grupo: 'Lo que vas a oír', titulo: 'Preguntas con did', resumen: 'Did + sujeto + verbo base.', para: 'Responder sobre lo que hiciste.', estructura: 'Did you send it? — Yes, I did.\nWhat did you do last weekend?\nWhere did you go?', ojo: '"Did you" suena "dídyu" o "díyu".', ejemplos: ['What did you do yesterday?'] },
    ],
    ejemplo: { enunciado: 'Escuchas: "Last week we lost some data, so I restored the backup and checked every table."', pasos: ['Last week = la semana pasada.', 'lost (irregular de lose), restored y checked (-ed).', 'so = así que (consecuencia).'], resultado: 'Perdieron datos, así que **restauró el respaldo y revisó cada tabla**.', porque: 'La palabra de tiempo y los verbos en pasado ordenan la historia.' },
  },
  {
    id: 'l08', level: 'A2', title: 'Plans, meetings and advice', titleEs: 'Planes, reuniones y consejos',
    dialogues: L('d49, d51, d52, d53, d54, d55, d56, d57, d58, d59, d60, d63, d65'),
    porque: 'Las reuniones están llenas de planes (going to, will), sugerencias (Why don\'t we…?) y consejos (You should…). Entenderlos te permite participar.',
    antes: ['Reconocer going to y will al oído.', 'Entender sugerencias e invitaciones.', 'Captar un consejo y responder.'],
    pista: 'Gonna = going to. Should = consejo. Why don\'t we / Let\'s = sugerencia.',
    fichas: [
      { grupo: 'Cómo escuchar', titulo: 'Gonna, wanna, I\'ll', resumen: 'En el habla rápida, going to suena "gonna".', para: 'Entender planes dichos rápido.', estructura: 'going to → "gonna": I\'m gonna send it.\nwant to → "wanna"\nI will → I\'ll ("ail")', ojo: 'Entiende gonna al escuchar, pero al escribir usa going to.', ejemplos: ['I\'m going to present the results on Friday.'] },
      { grupo: 'Lo que vas a oír', titulo: 'Sugerencias y consejos', resumen: 'Frases que proponen algo.', para: 'Responder en una reunión.', estructura: 'Why don\'t we…? · Let\'s… · How about…?\nYou should… · You shouldn\'t…\nWould you like to join…?', ojo: 'Para aceptar: Sounds good! Para rechazar: I\'m sorry, I can\'t.', ejemplos: ['Why don\'t we meet on Monday? — Sounds good!'] },
    ],
    ejemplo: { enunciado: 'Escuchas: "We\'re gonna launch the dashboard next week, so you should test it on Monday."', pasos: ['gonna launch = van a lanzar (plan).', 'next week = la próxima semana.', 'you should test = deberías probar (consejo).'], resultado: 'Lanzan el dashboard la próxima semana; **te aconsejan probarlo el lunes**.', porque: 'Gonna anuncia el plan y should el consejo.' },
  },
  {
    id: 'l09', level: 'A2', title: 'Travel, hotels and restaurants', titleEs: 'Viajes, hoteles y restaurantes',
    dialogues: L('d66, d67, d70, d71'),
    porque: 'En un viaje escuchas a recepcionistas, mozos y vendedores que hablan rápido y dan datos: horas, precios, números de habitación. Si los entiendes a la primera, viajas tranquilo.',
    antes: ['Captar horas, precios y números en una recepción o un terminal.', 'Entender lo que te recomienda un mozo.', 'Entender un pronóstico del clima.'],
    pista: 'Antes de escuchar, lee las preguntas: te dicen qué dato buscar (una hora, un precio, un lugar).',
    fichas: [
      { grupo: 'Lo que vas a oír', titulo: 'Horas, precios y lugares', resumen: 'Los datos que más se piden en un viaje.', para: 'Anotar lo importante sin entender cada palabra.', estructura: 'Breakfast is **from 7 to 10**. · Check out is **at 12 noon**.\nIt\'s **90 soles**. · Your room is **305** (three-oh-five).\nThe elevator is **on the right**. · Platform **6**.', ojo: 'Los números de habitación se leen por partes: 305 = "three-oh-five".', ejemplos: ['What time is check out? — Check out is at 12 noon.'] },
      { grupo: 'Cómo escuchar', titulo: 'Ofrecimientos y recomendaciones', resumen: 'Frases fijas del personal de servicio.', para: 'Responder rápido a un mozo o recepcionista.', estructura: 'How can I help you? · Are you ready to order?\nThe fish is very good today. · And to drink?\nEnjoy your stay! · Here\'s your ticket.', ojo: 'And to drink? es una pregunta aunque no tenga verbo: responde con lo que quieres tomar.', ejemplos: ['Are you ready to order? — Almost. What do you recommend?'] },
    ],
    ejemplo: { enunciado: 'Escuchas en el terminal: "There\'s one at 4 p.m. and another one at 9 p.m. The night bus is cheaper."', pasos: ['Idea general: hay dos buses.', 'Datos: **4 p.m.** y **9 p.m.**', 'Comparativo: **cheaper** = más barato → el de la noche.'], resultado: 'Hay buses a las 4 p. m. y a las 9 p. m.; **el de la noche es más barato**.', porque: 'Primero la idea general y luego los datos; el comparativo te dice cuál conviene.' },
  },
  {
    id: 'l10', level: 'A2', title: 'Health, invitations and weekends', titleEs: 'Salud, invitaciones y fines de semana',
    dialogues: L('d68, d69, d72, d73'),
    porque: 'Entender a un médico o farmacéutico, una invitación o lo que te cuenta un amigo de su fin de semana son situaciones reales donde no puedes pedir que te escriban todo.',
    antes: ['Entender síntomas y consejos de un médico.', 'Captar el día, la hora y el lugar de una invitación.', 'Seguir una historia en pasado (simple y continuo).'],
    pista: 'En consejos busca should / shouldn\'t; en invitaciones, Would you like…? y la hora; en historias, el orden de los hechos.',
    fichas: [
      { grupo: 'Lo que vas a oír', titulo: 'En el médico y la farmacia', resumen: 'Preguntas y consejos de salud.', para: 'Entender qué hacer cuando estás enfermo.', estructura: 'What\'s the problem? · When did it start?\nYou should rest. · You shouldn\'t go to work.\nTake this medicine **three times a day**, **after meals**.', ojo: 'three times a day = tres veces al día; every eight hours = cada ocho horas.', ejemplos: ['You should rest and drink a lot of water.'] },
      { grupo: 'Cómo escuchar', titulo: 'Historias en pasado', resumen: 'El pasado continuo da el fondo; el pasado simple, lo que pasó.', para: 'Seguir lo que te cuenta un amigo.', estructura: 'On Saturday I **went** to the beach.\nWe **were swimming** when we **saw** some dolphins!\nI **was** sick, so I **slept** all weekend.', ojo: 'Los pasados irregulares suenan muy distintos: saw (see), went (go), slept (sleep).', ejemplos: ['How was your weekend? — It was great!'] },
    ],
    ejemplo: { enunciado: 'Escuchas: "It\'s my birthday, and I\'m having a party at my house. Would you like to come? … At eight."', pasos: ['Motivo: **birthday**.', 'Lugar: **at my house**.', 'Hora: **at eight**.'], resultado: 'Fiesta de cumpleaños en su casa, **a las 8**.', porque: 'En una invitación siempre busca motivo, lugar y hora.' },
  },
]

export const speakingCourse: MediaTopicSrc[] = [
  {
    id: 'sp01', level: 'A1', title: 'Introducing yourself', titleEs: 'Presentarte y dar tus datos',
    speaking: L('s01, s02, s03'),
    porque: 'Vas a presentarte cientos de veces: en entrevistas, en equipos nuevos y con clientes. Una presentación fluida da confianza desde el primer minuto.',
    antes: ['Presentarte en 3 frases sin leer.', 'Deletrear tu nombre y tu correo.', 'Hablar de tu equipo.'],
    pista: 'Responde corto y completo: I\'m Ariel. I\'m from Lima. I\'m a data analyst.',
    fichas: [
      { grupo: 'Cómo practicar', titulo: 'Shadowing y grabación', resumen: 'Escucha, repite al mismo ritmo y grábate.', para: 'Ganar fluidez sin profesor.', estructura: '1. Escucha la respuesta modelo.\n2. Repítela en voz alta al mismo ritmo (shadowing).\n3. Respóndela tú sin mirar y grábate.\n4. Compara con el modelo.', ojo: 'La transcripción del navegador ayuda, pero no evalúa tu pronunciación: escúchate.', ejemplos: ['Hi, I\'m Ariel. Nice to meet you.'] },
      { grupo: 'Las frases', titulo: 'Presentación y datos', resumen: 'Frases fijas de la primera conversación.', para: 'Tu primer día o una entrevista.', estructura: 'Hi, I\'m… / Nice to meet you.\nI\'m from… / I\'m a data analyst.\nIt\'s A-R-I-E-L. / It\'s … at gmail dot com.', ojo: 'Al deletrear, practica las vocales: A (ei), E (i), I (ai).', ejemplos: ['How do you spell your last name? — C-A-C-E-R-E-S.'] },
    ],
    ejemplo: { enunciado: 'Te preguntan: "What do you do?"', pasos: ['Profesión con a: I\'m **a** data analyst.', 'Agrega herramientas: I work with Excel and SQL.', 'Dilo en voz alta dos veces.'], resultado: 'I\'m a data analyst. I work with Excel and SQL.', porque: 'Una respuesta corta y completa suena más segura que una larga con errores.' },
  },
  {
    id: 'sp02', level: 'A1', title: 'Your day and your work', titleEs: 'Tu día y tu trabajo',
    speaking: L('s04, s05, s10, s11'),
    porque: 'Explicar tu rutina, qué haces en el trabajo, en qué estás trabajando y qué sabes hacer: son las preguntas de cada entrevista y cada standup.',
    antes: ['Describir tu rutina en presente simple.', 'Decir en qué estás trabajando (presente continuo).', 'Hablar de tus habilidades con can.'],
    pista: 'Rutina → presente simple. Ahora → am working. Habilidad → I can + verbo.',
    fichas: [
      { grupo: 'Las frases', titulo: 'Rutina y trabajo', resumen: 'Presente simple para lo habitual.', para: 'Responder What do you do?', estructura: 'I usually start at 8. I check the dashboard every morning.\nI write SQL queries and build reports.', ojo: 'Con he/she el verbo lleva -s: My manager checks…', ejemplos: ['Every morning I check the dashboard.'] },
      { grupo: 'Las frases', titulo: 'En qué estás trabajando y qué sabes hacer', resumen: 'Presente continuo y can.', para: 'Standups y entrevistas.', estructura: 'I\'m working on a sales report this week.\nI can write SQL queries. I can\'t use Python yet.', ojo: 'Yet al final = todavía: I can\'t use Python yet.', ejemplos: ['I\'m working on the dashboard.'] },
    ],
    ejemplo: { enunciado: 'Te preguntan: "What are you working on?"', pasos: ['Algo en curso → I\'m working on…', 'Agrega el objetivo: for the sales team.', 'Opcional: cuándo terminas.'], resultado: 'I\'m working on a dashboard for the sales team. I\'ll finish it on Friday.', porque: 'Presente continuo para lo actual y will para el compromiso.' },
  },
  {
    id: 'sp03', level: 'A1', title: 'Asking for help', titleEs: 'Pedir ayuda y aclarar',
    speaking: L('s06, s07, s08'),
    porque: 'Saber decir "no entendí" o "¿me ayudas?" es lo que más reduce el miedo a hablar: siempre tienes una salida.',
    antes: ['Pedir ayuda con cortesía.', 'Decir que no entendiste y pedir que repitan.', 'Preguntar dónde está algo.'],
    pista: 'Could you…, please? es la fórmula para pedir casi cualquier cosa.',
    fichas: [
      { grupo: 'Las frases', titulo: 'Pedir ayuda', resumen: 'Can / Could you + verbo + please.', para: 'Chat, llamadas y reuniones.', estructura: 'Can you help me with this query?\nCould you give me access to the folder?\nDo you have a minute?', ojo: 'Could suena más formal y amable que can.', ejemplos: ['Do you have a minute?'] },
      { grupo: 'Las frases', titulo: 'Cuando no entiendes', resumen: 'Frases de rescate.', para: 'No quedarte callado.', estructura: 'Sorry, could you repeat that?\nCould you speak more slowly, please?\nWhat does "churn" mean?\nDo you mean the total or the average?', ojo: 'Repetir lo que entendiste también sirve: So, you need it by Friday?', ejemplos: ['Could you repeat that, please?'] },
    ],
    ejemplo: { enunciado: 'Tu jefe habla muy rápido y no entendiste la fecha.', pasos: ['Discúlpate: Sorry,', 'Pide: could you repeat the date, please?', 'Confirma: So, it\'s Friday?'], resultado: 'Sorry, could you repeat the date, please? So, it\'s Friday?', porque: 'Pedir que repitan y confirmar evita errores.' },
  },
  {
    id: 'sp04', level: 'A1', title: 'Everyday conversations', titleEs: 'Conversaciones de la vida diaria',
    speaking: L('s09, s12, s21'),
    porque: 'Pedir comida, hablar del clima o de tu tiempo libre: el small talk crea relación con la gente y es buena práctica sin presión.',
    antes: ['Pedir comida en un restaurante.', 'Hablar de tu tiempo libre y el clima.', 'Devolver la pregunta para seguir la conversación.'],
    pista: 'Para pedir: I\'d like… (frase hecha, muy amable). Para tu tiempo libre: presente simple (I play, I watch).',
    fichas: [
      { grupo: 'Las frases', titulo: 'Pedir y ofrecer', resumen: 'I\'d like y Can I have…?', para: 'Restaurantes y tiendas.', estructura: 'I\'d like a coffee, please.\nCan I have the menu?\nFor here, please. / To go, please.', ojo: 'I\'d like es más amable que I want.', ejemplos: ['I\'d like the chicken, please.'] },
      { grupo: 'Las frases', titulo: 'Small talk', resumen: 'Respuestas cortas con un detalle.', para: 'Antes de una reunión.', estructura: 'What do you do on weekends? — I usually visit my family.\nWhat do you do in your free time? — I play soccer.\nHow\'s the weather? — It\'s sunny and warm.', ojo: 'Devuelve la pregunta: And you?', ejemplos: ['It was nice, thanks. And you?'] },
    ],
    ejemplo: { enunciado: 'Te preguntan: "What do you do in your free time?"', pasos: ['Qué haces: I play soccer.', 'Detalle: I usually play on Saturdays with my friends.', 'Devuelve: And you?'], resultado: 'I play soccer. I usually play on Saturdays with my friends. And you?', porque: 'Respuesta + un detalle + pregunta de vuelta es la fórmula del small talk.' },
  },
  {
    id: 'sp05', level: 'A2', title: 'Talking about your experience', titleEs: 'Contar tu experiencia',
    speaking: L('s13, s14, s15, s16, s20'),
    porque: 'Contar lo que hiciste ayer y en tu trabajo anterior es la base del standup y de "Tell me about your last job" en la entrevista.',
    antes: ['Contar tu fin de semana en pasado.', 'Contar lo que hiciste ayer en el trabajo.', 'Describir tu último trabajo.', 'Dar un standup completo.'],
    pista: 'Pasado para lo que hiciste (I built, I analyzed), presente para lo que haces hoy.',
    fichas: [
      { grupo: 'Las frases', titulo: 'Standup', resumen: 'Ayer, hoy y bloqueos.', para: 'La reunión diaria.', estructura: 'Yesterday I finished…\nToday I\'m going to…\nI\'m blocked by… / No blockers.', ojo: 'Usa verbos concretos: finished, fixed, updated.', ejemplos: ['Yesterday I fixed the bug in the report.'] },
      { grupo: 'Las frases', titulo: 'Tu último trabajo', resumen: 'Dónde, qué hacías y un logro.', para: 'Entrevistas.', estructura: 'I worked at… for two years.\nI was responsible for…\nI built / I improved / I reduced…', ojo: 'Da un número: I reduced the report time by 50%.', ejemplos: ['In my last project, I built a sales dashboard.'] },
    ],
    ejemplo: { enunciado: 'Te preguntan: "Tell me about your last job."', pasos: ['Dónde: I worked at a retail company for two years.', 'Qué: I was responsible for the sales reports.', 'Logro: I built a dashboard that saved 5 hours a week.'], resultado: 'I worked at a retail company for two years. I was responsible for the sales reports, and I built a dashboard that saved five hours a week.', porque: 'Lugar, responsabilidad y logro con número: así responde un candidato fuerte.' },
  },
  {
    id: 'sp06', level: 'A2', title: 'Scheduling and advice', titleEs: 'Agenda, invitaciones y consejos',
    speaking: L('s17, s18, s19'),
    porque: 'Aceptar o rechazar una reunión, cambiarla de fecha y dar un consejo con cortesía: son situaciones diarias del trabajo remoto.',
    antes: ['Aceptar y rechazar una invitación con cortesía.', 'Proponer otro horario.', 'Dar un consejo con should.'],
    pista: 'Rechazar: I\'m sorry, I can\'t… Proponer: How about…? Aconsejar: You should…',
    fichas: [
      { grupo: 'Las frases', titulo: 'Aceptar, rechazar, reprogramar', resumen: 'Siempre con una alternativa.', para: 'Coordinar agenda.', estructura: 'Sure, that works for me.\nI\'m sorry, I can\'t make it on Tuesday.\nHow about Wednesday at 10?\nCan we reschedule the call?', ojo: 'Al rechazar, ofrece otra opción: suena profesional.', ejemplos: ['Does Tuesday at 10 a.m. work for you?'] },
      { grupo: 'Las frases', titulo: 'Dar consejos', resumen: 'Should + verbo base.', para: 'Ayudar a un compañero.', estructura: 'You should check the data first.\nMaybe you could…\nI think it\'s a good idea to…', ojo: 'Maybe you could… suena más suave que You should.', ejemplos: ['You should add a filter for the year.'] },
    ],
    ejemplo: { enunciado: 'Te invitan a una reunión el martes a las 9, pero no puedes.', pasos: ['Agradece y rechaza: Thanks, but I\'m sorry, I can\'t make it.', 'Propón: How about Wednesday at 9?', 'Cierra: Let me know.'], resultado: 'Thanks for the invitation, but I\'m sorry, I can\'t make it on Tuesday. How about Wednesday at 9? Let me know.', porque: 'Rechazar con una alternativa mantiene la cortesía.' },
  },
  {
    id: 'sp07', level: 'A2', title: 'Travel and eating out', titleEs: 'Viajar y comer fuera',
    speaking: L('s22, s23, s27'),
    porque: 'Registrarte en un hotel, pedir comida y comprar un pasaje son las conversaciones que sí o sí tendrás en un viaje. Si las practicas en voz alta, el día del viaje te salen solas.',
    antes: ['Registrarte en un hotel y pedir lo que necesitas.', 'Pedir comida con I\'d like y pedir la cuenta.', 'Comprar un pasaje y preguntar horas y precios.'],
    pista: 'Para pedir con cortesía: I\'d like… / Can I have…? / Could you…? Evita I want…',
    fichas: [
      { grupo: 'Las frases', titulo: 'Pedir con cortesía', resumen: 'I\'d like, Can I have, Could you.', para: 'Hoteles, restaurantes y terminales.', estructura: 'I\'d like a ticket to Trujillo, please.\nCan I have the bill, please?\nCould you call a taxi for me?', ojo: 'I want… suena brusco al pedir un servicio; I\'d like… es lo normal.', ejemplos: ['I\'d like the chicken with rice, please.'] },
      { grupo: 'Las frases', titulo: 'Preguntar datos', resumen: 'What time…? How much…? How long…?', para: 'Conseguir la información que necesitas.', estructura: 'What time is breakfast? · What time does the bus leave?\nHow much is it? · How long is the trip?\nWhat\'s the wifi password?', ojo: 'What time **does** the bus **leave**? (does + verbo base).', ejemplos: ['How much is it? — It\'s 70 soles.'] },
    ],
    ejemplo: { enunciado: 'En la recepción: pide una toalla extra y la contraseña del wifi.', pasos: ['Pedido → **Can I have** an extra towel, please?', 'Dato → **What\'s** the wifi password?', 'Cierra con Thank you.'], resultado: 'Can I have an extra towel, please? And what\'s the wifi password? Thank you!', porque: 'Can I have…? para pedir y What\'s…? para un dato.' },
  },
  {
    id: 'sp08', level: 'A2', title: 'Health, invitations and stories', titleEs: 'Salud, invitaciones e historias',
    speaking: L('s24, s25, s26'),
    porque: 'Explicar qué te duele, aceptar o rechazar una invitación sin ser descortés y contar un viaje son conversaciones de todos los días con amigos, familia y en el examen oral.',
    antes: ['Explicar síntomas al médico.', 'Invitar, aceptar y rechazar con una excusa.', 'Contar un viaje con pasado simple y present perfect.'],
    pista: 'Rechazar con cortesía: I\'m sorry, I can\'t + excusa. Experiencia sin fecha → I have been…; con fecha → I went…',
    fichas: [
      { grupo: 'Las frases', titulo: 'Invitar, aceptar, rechazar', resumen: 'Would you like to…? / I\'d love to! / I\'m sorry, I can\'t.', para: 'Hacer planes con amigos.', estructura: 'Would you like to go to the cinema?\nI\'d love to! / Sounds great!\nI\'m sorry, I can\'t. I\'m visiting my grandmother.\nWhy don\'t we… next week?', ojo: 'Si rechazas, da una excusa y propone otro plan: suena mucho más amable.', ejemplos: ['I\'m sorry, I can\'t. I\'m busy on Sunday.'] },
      { grupo: 'Las frases', titulo: 'Contar un viaje', resumen: 'Pasado simple para los hechos; present perfect para la experiencia.', para: 'Responder Where did you go? y Have you ever…?', estructura: 'I **went** to Arequipa with my family.\nThe food **was** delicious.\nHave you ever been to Cusco? — Yes, I **have**. I **went** there in 2022.', ojo: 'Con una fecha (in 2022, last year) vuelve al pasado simple.', ejemplos: ['It was great. The weather was sunny.'] },
    ],
    ejemplo: { enunciado: 'Te preguntan "Have you ever been to Cusco?" y sí fuiste el año pasado.', pasos: ['Respuesta corta → **Yes, I have.**', 'Con fecha → **I went there last year.**', 'Agrega un detalle con comparativo.'], resultado: 'Yes, I have. I went there last year. It\'s colder than Lima, but it\'s beautiful.', porque: 'Present perfect para la experiencia y pasado simple en cuanto das la fecha.' },
  },
]

export const readWriteCourse: MediaTopicSrc[] = [
  {
    id: 'rw01', level: 'A1', title: 'About you and your routine', titleEs: 'Presentarte y tu rutina',
    readings: L('r01, r03, r09, r13'), writing: L('w01, w02, w03, w04'),
    porque: 'Leer y escribir sobre ti es el primer paso: tu perfil de LinkedIn, tu mensaje de bienvenida a un equipo y tu rutina.',
    antes: ['Entender un texto corto sobre una persona.', 'Escribir 4 o 5 oraciones sobre ti.', 'Describir una rutina con adverbios de frecuencia.'],
    pista: 'Lee la pregunta primero y luego busca la respuesta en el texto: nombres, números y lugares.',
    fichas: [
      { grupo: 'Cómo leer', titulo: 'Lee con un objetivo', resumen: 'Primero las preguntas, después el texto.', para: 'Entender rápido sin traducir todo.', estructura: '1. Lee las preguntas.\n2. Lee el texto buscando esas respuestas.\n3. Subraya las palabras que no conoces y búscalas al final.', ojo: 'No necesitas entender cada palabra para responder.', ejemplos: ['Where is Ariel from? → busca "from".'] },
      { grupo: 'Cómo escribir', titulo: 'Oraciones cortas y completas', resumen: 'Sujeto + verbo + complemento.', para: 'Escribir sin errores.', estructura: 'I\'m a data analyst. I work with Excel and SQL.\nI usually start work at eight.\nMy manager checks the reports every Monday.', ojo: 'Mejor 5 oraciones cortas correctas que 2 largas con errores.', ejemplos: ['Hi! My name is Ariel. I\'m from Lima, Peru.'] },
    ],
    ejemplo: { enunciado: 'Escribe tu mensaje de bienvenida a un equipo nuevo.', pasos: ['Saludo: Hi everyone!', 'Quién eres: I\'m Ariel, the new data analyst.', 'Frase amable: I\'m happy to join the team.'], resultado: 'Hi everyone! I\'m Ariel, the new data analyst. I\'m from Peru. I\'m happy to join the team!', porque: 'Saludo, presentación y frase amable: tres oraciones cortas bastan.' },
  },
  {
    id: 'rw02', level: 'A2', title: 'Work emails and messages', titleEs: 'Correos y mensajes de trabajo',
    readings: L('r04, r14, r25'), writing: L('w05, w07, w14, w15'),
    porque: 'En un trabajo remoto la mayor parte de la comunicación es escrita. Un correo claro y cortés dice mucho de ti.',
    antes: ['Entender un correo de tu jefe o una invitación.', 'Pedir ayuda y reportar un problema por escrito.', 'Aceptar una reunión o pedir cambiarla.'],
    pista: 'Un correo tiene saludo, motivo, pedido y cierre. Busca primero qué te piden.',
    fichas: [
      { grupo: 'Cómo escribir', titulo: 'Estructura de un correo', resumen: 'Cuatro partes cortas.', para: 'Correos de trabajo.', estructura: 'Saludo: Hi Mark,\nMotivo: There is a problem with the sales file.\nPedido / plan: Could you check it? / I\'m going to…\nCierre: Thanks! / Best regards, Ariel', ojo: 'Dear… es muy formal; en equipos de EE.UU. se usa Hi + nombre.', ejemplos: ['Please find the report attached.', 'Let me know if you have any questions.'] },
      { grupo: 'Cómo leer', titulo: 'Qué me piden y para cuándo', resumen: 'Busca el verbo del pedido y la fecha.', para: 'No pasar por alto una tarea.', estructura: 'Could you **send** the report **by Friday**?\nPlease **update** the dashboard **before the meeting**.', ojo: 'by Friday = a más tardar el viernes.', ejemplos: ['Can you send it by 5 p.m.?'] },
    ],
    ejemplo: { enunciado: 'Escribe a tu jefe: hay 200 valores faltantes y vas a revisar el respaldo hoy.', pasos: ['Saludo: Hi Mark,', 'Problema: there are 200 missing values in the region column.', 'Plan: I\'m going to check the backup file today.'], resultado: 'Hi Mark, there is a problem with the sales file. There are 200 missing values in the region column. I\'m going to check the backup file today. Thanks, Ariel', porque: 'Problema concreto con número y plan de acción: es lo que un jefe quiere leer.' },
  },
  {
    id: 'rw03', level: 'A1', title: 'The office and remote work', titleEs: 'La oficina y el trabajo remoto',
    readings: L('r05, r10, r11'), writing: L('w06, w08'),
    porque: 'Vas a trabajar en remoto con otra zona horaria. Leer sobre cómo funciona y describir tu espacio y tu semana te prepara para eso.',
    antes: ['Entender textos sobre trabajo remoto y zonas horarias.', 'Describir tu espacio de trabajo con there is / are.', 'Contar qué estás haciendo esta semana.'],
    pista: 'Para describir un lugar: there is / there are + preposición (on, next to, in).',
    fichas: [
      { grupo: 'Cómo escribir', titulo: 'Describir un lugar', resumen: 'There is / are + preposiciones.', para: 'Describir tu espacio de trabajo.', estructura: 'I work from home. There is a desk next to the window.\nThere are two monitors on my desk.', ojo: 'There is con singular, there are con plural.', ejemplos: ['There isn\'t a printer.'] },
      { grupo: 'Cómo leer', titulo: 'Zonas horarias', resumen: 'ET, CT, PT y la diferencia con Perú.', para: 'Coordinar con EE.UU.', estructura: 'ET (Eastern, Nueva York) · CT (Central, Texas) · PT (Pacific, California)\nPerú = ET en invierno de EE.UU.; 1 hora menos en verano.', ojo: '9 a.m. PT = 12 p.m. en Lima (en invierno de EE.UU.).', ejemplos: ['The meeting is at 10 a.m. Central Time.'] },
    ],
    ejemplo: { enunciado: 'Describe tu espacio de trabajo en 3 oraciones.', pasos: ['Dónde: I work from home.', 'Singular: There is a desk next to the window.', 'Plural: There are two monitors on my desk.'], resultado: 'I work from home. There is a desk next to the window. There are two monitors on my desk.', porque: 'There is / there are + preposición describen cualquier lugar.' },
  },
  {
    id: 'rw04', level: 'A2', title: 'Data and business', titleEs: 'Datos y negocio',
    readings: L('r06, r08, r15, r16, r21'), writing: L('w17'),
    porque: 'Textos sobre KPIs, clientes, encuestas y hojas de cálculo: es lo que vas a leer en documentación y reportes de tu trabajo.',
    antes: ['Entender textos cortos sobre datos y métricas.', 'Encontrar cifras en un texto.', 'Describir un gráfico por escrito.'],
    pista: 'En textos de datos, busca los números y el verbo que los acompaña (increased, dropped, is).',
    fichas: [
      { grupo: 'Cómo leer', titulo: 'Cifras en un texto', resumen: 'Número + verbo + qué mide.', para: 'Leer reportes.', estructura: 'Sales **increased by 15%** in March.\n**60% of** customers **are** under 35.\nThe survey **had 1,200 answers**.', ojo: 'Fíjate si el número es un total, un % o un cambio.', ejemplos: ['Customer satisfaction went up from 72% to 80%.'] },
      { grupo: 'Cómo escribir', titulo: 'Describir un gráfico', resumen: 'Qué muestra, tendencia y conclusión.', para: 'Escribir el resumen de un dashboard.', estructura: 'The chart shows monthly sales in 2025.\nSales increased from January to June and peaked in July.\nIn conclusion, the second half was stronger.', ojo: 'Empieza siempre por qué muestra el gráfico.', ejemplos: ['The line chart shows the number of active users.'] },
    ],
    ejemplo: { enunciado: 'Describe un gráfico de ventas mensuales por escrito.', pasos: ['Qué muestra: The chart shows monthly sales.', 'Tendencia: Sales increased by 20% and peaked in July.', 'Conclusión: In conclusion, summer was the best season.'], resultado: 'The chart shows monthly sales in 2025. Sales increased by 20% from January to June and peaked in July. In conclusion, summer was the best season.', porque: 'Qué muestra, qué pasó y qué significa: tres oraciones bastan.' },
  },
  {
    id: 'rw05', level: 'A2', title: 'Daily life', titleEs: 'Vida diaria',
    readings: L('r07, r12, r20'), writing: L('w10'),
    porque: 'Leer y escribir sobre compras, hábitos y viajes te da vocabulario para el small talk y practica el pasado de forma relajada.',
    antes: ['Entender textos sobre compras, hábitos y viajes.', 'Escribir sobre tu fin de semana en pasado.'],
    pista: 'Para el fin de semana: verbos en pasado + cuándo + con quién.',
    fichas: [
      { grupo: 'Cómo escribir', titulo: 'Tu fin de semana', resumen: 'Pasado + detalles + opinión.', para: 'Mensajes informales y small talk.', estructura: 'On Saturday I went to the beach with my family.\nWe had lunch at a restaurant.\nIt was great!', ojo: 'Los irregulares más usados: went, had, saw, ate, bought.', ejemplos: ['On Sunday I watched a movie.'] },
      { grupo: 'Cómo leer', titulo: 'Conectores', resumen: 'Palabras que ordenan un texto.', para: 'Seguir una historia.', estructura: 'First · Then · After that · Finally\nbut (pero) · so (así que) · because (porque)', ojo: 'so introduce una consecuencia; because, una causa.', ejemplos: ['It was sunny, so we went to the beach.'] },
    ],
    ejemplo: { enunciado: 'Escribe sobre tu fin de semana en 3 oraciones.', pasos: ['Qué: On Saturday I went to Paracas.', 'Detalle: We ate fish and swam in the sea.', 'Opinión: It was amazing!'], resultado: 'On Saturday I went to Paracas with my friends. We ate fish and swam in the sea. It was amazing!', porque: 'Pasado + detalle + opinión hacen un texto natural.' },
  },
  {
    id: 'rw06', level: 'A2', title: 'Experience and career', titleEs: 'Experiencia y carrera',
    readings: L('r02, r17, r18, r19, r22'), writing: L('w09, w11, w12'),
    porque: 'Ofertas de empleo, historias de trabajo y entrevistas: es justo lo que vas a leer y escribir al postular a tu primer trabajo remoto.',
    antes: ['Entender una oferta de empleo (requisitos, horario, salario).', 'Escribir sobre tus habilidades y tu experiencia.', 'Contar lo que hiciste ayer en el trabajo.'],
    pista: 'En una oferta, busca: Requirements, Hours, Salary, Remote. En tu experiencia: pasado + logro.',
    fichas: [
      { grupo: 'Cómo leer', titulo: 'Una oferta de empleo', resumen: 'Las secciones siempre se repiten.', para: 'Decidir rápido si postulas.', estructura: 'Requirements (requisitos) · Nice to have / a plus (deseable)\nResponsibilities (funciones) · Hours · Salary · Remote / Hybrid / On-site', ojo: '"A plus" no es obligatorio: igual puedes postular.', ejemplos: ['Power BI or Tableau is a plus.'] },
      { grupo: 'Cómo escribir', titulo: 'Tu experiencia', resumen: 'Pasado + responsabilidad + logro.', para: 'CV, LinkedIn y correos a reclutadores.', estructura: 'I worked as a data analyst for two years.\nI built sales dashboards in Power BI.\nI reduced the report time by 50%.', ojo: 'Empieza cada logro con un verbo fuerte: built, improved, reduced, automated.', ejemplos: ['I have two years of experience with Excel.'] },
    ],
    ejemplo: { enunciado: 'Escribe dos oraciones de experiencia para LinkedIn.', pasos: ['Rol y tiempo: I worked as a data analyst for two years.', 'Logro con número: I automated three weekly reports and saved 6 hours a week.'], resultado: 'I worked as a data analyst for two years. I automated three weekly reports and saved six hours a week.', porque: 'Rol + logro medible es lo que más llama la atención de un reclutador.' },
  },
  {
    id: 'rw07', level: 'A2', title: 'Plans and advice', titleEs: 'Planes y consejos',
    readings: L('r23, r24, r26'), writing: L('w13, w16'),
    porque: 'Planes del próximo trimestre, consejos de una analista senior y tu propio progreso: textos que mezclan futuro y consejos, como en la vida real del trabajo.',
    antes: ['Entender planes en futuro (going to, will).', 'Escribir tu plan de la próxima semana.', 'Dar un consejo por escrito con should.'],
    pista: 'Planes decididos: going to. Consejos: should + verbo base.',
    fichas: [
      { grupo: 'Cómo escribir', titulo: 'Un plan', resumen: 'Going to + cuándo.', para: 'Correos de planificación.', estructura: 'Next week I\'m going to finish the dashboard.\nOn Wednesday I\'m going to meet the sales team.\nI will send the final version on Friday.', ojo: 'will para promesas o decisiones; going to para lo ya planeado.', ejemplos: ['Next quarter we are going to launch a new report.'] },
      { grupo: 'Cómo escribir', titulo: 'Un consejo', resumen: 'Should / shouldn\'t + verbo base.', para: 'Ayudar a un compañero por chat.', estructura: 'You should check the data first.\nYou shouldn\'t share raw files with clients.\nI recommend using a template.', ojo: 'Sin "to" después de should.', ejemplos: ['You should ask questions early.'] },
    ],
    ejemplo: { enunciado: 'Escribe tu plan de la próxima semana en 3 oraciones.', pasos: ['Lunes: On Monday I\'m going to clean the data.', 'Miércoles: On Wednesday I\'m going to build the charts.', 'Viernes: I will present the results on Friday.'], resultado: 'On Monday I\'m going to clean the data. On Wednesday I\'m going to build the charts. I will present the results on Friday.', porque: 'Going to para el plan, will para el compromiso final.' },
  },
  {
    id: 'rw08', level: 'A2', title: 'Travel blogs and hotel information', titleEs: 'Blogs de viaje e información de hoteles',
    readings: L('r27, r29'), writing: L('w20, w21'),
    porque: 'Antes de viajar lees blogs, reseñas e información de hoteles; después, escribes tu propia reseña. Es lectura real y útil, y practica comparativos, superlativos y el pasado.',
    antes: ['Entender un relato de viaje en pasado.', 'Encontrar horarios y reglas en un aviso de hotel.', 'Escribir una reseña corta con comparativos y superlativos.'],
    pista: 'En un aviso, busca palabras clave (check in, breakfast, wifi) y luego el dato que está al lado.',
    fichas: [
      { grupo: 'Cómo leer', titulo: 'Avisos e información práctica', resumen: 'Se leen buscando, no de principio a fin.', para: 'Encontrar rápido el dato que necesitas.', estructura: '1. Lee la pregunta: ¿qué dato buscas?\n2. Busca la palabra clave (check out, breakfast).\n3. Lee solo esa línea con atención.', ojo: 'Should / shouldn\'t en un aviso son recomendaciones importantes.', ejemplos: ['Check out: until 11 a.m. — Salida: hasta las 11 a. m.'] },
      { grupo: 'Cómo escribir', titulo: 'Una reseña de viaje', resumen: 'Dónde fuiste, cómo fue, qué fue lo mejor.', para: 'Contar tu viaje en un blog o una red social.', estructura: 'Last year I visited Cusco.\nIt is **smaller than** Lima, but **more beautiful**.\n**The best** thing was Machu Picchu.\nI **have never seen** a more amazing place.', ojo: 'Con una fecha usa el pasado simple; para la experiencia en general, present perfect.', ejemplos: ['The food was delicious.'] },
    ],
    ejemplo: { enunciado: 'Escribe dos oraciones sobre un viaje a Paracas comparándolo con Lima.', pasos: ['Pasado con fecha → **Last summer I went** to Paracas.', 'Comparativo → **quieter than** Lima.', 'Superlativo → **the best** part.'], resultado: 'Last summer I went to Paracas. It is quieter than Lima, and the best part was the boat tour.', porque: 'Pasado para los hechos, comparativo y superlativo para opinar.' },
  },
  {
    id: 'rw09', level: 'A2', title: 'Personal emails and invitations', titleEs: 'Correos personales e invitaciones',
    readings: L('r28, r30'), writing: L('w18, w19'),
    porque: 'Escribir a amigos y familia (contar noticias, invitar, responder) es lo que más escribirás en inglés fuera del trabajo, y es una tarea típica de los exámenes A2.',
    antes: ['Entender un correo personal con noticias e invitación.', 'Entender un texto de consejos.', 'Escribir un correo informal contando tu fin de semana.', 'Escribir una invitación y su respuesta.'],
    pista: 'Correo informal: Hi + nombre → pregunta amable → noticias → pregunta o invitación → despedida (See you soon, Love).',
    fichas: [
      { grupo: 'Cómo escribir', titulo: 'Correo informal', resumen: 'Saludo, noticias y despedida.', para: 'Escribir a amigos y familia.', estructura: 'Hi Carla,\nHow are you? Sorry I didn\'t reply…\nI have some news: …\nLet me know if you can come.\nLove, / See you soon,', ojo: 'En un correo informal puedes usar contracciones (I\'m, didn\'t) y frases cortas.', ejemplos: ['Sorry I didn\'t reply to your message. — Perdón por no responder tu mensaje.'] },
      { grupo: 'Cómo escribir', titulo: 'Invitar y responder', resumen: 'Qué, cuándo, dónde y la respuesta.', para: 'Invitar a un cumpleaños o una boda.', estructura: 'It\'s my birthday **on Saturday**. I\'m having a party **at my house at 8 p.m.**\nWould you like to come?\n→ Thanks for the invitation! I\'d love to come.\n→ I\'m sorry, I can\'t. I\'m traveling that weekend.', ojo: 'Día con on, hora con at, lugar con at / in.', ejemplos: ['Would you like to come? — ¿Te gustaría venir?'] },
    ],
    ejemplo: { enunciado: 'Responde a la invitación de boda de Lucía (r28): aceptas y preguntas qué regalo les gustaría.', pasos: ['Agradece → **Thanks for the invitation!**', 'Acepta → **I\'d love to come.**', 'Pregunta → **What gift would they like?**'], resultado: 'Hi Lucía! Thanks for the invitation! I\'d love to come. What gift would Pedro and Ana like? Love, Carla', porque: 'Agradecer, responder y preguntar: tres oraciones cortas bastan.' },
  },
]
