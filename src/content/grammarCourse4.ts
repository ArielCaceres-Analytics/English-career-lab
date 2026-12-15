// Fichas, ejemplo resuelto y prueba de dominio de los temas nuevos de Grammar A2 (etapa 5: g21–g24).
import type { GrammarCourse } from '../types'

export const grammarCourse4: GrammarCourse[] = [
  {
    id: 'g21',
    porque:
      'Comparar es parte de la vida diaria: elegir un hotel, un celular o un restaurante (*This one is cheaper. It is the best place in town.*). Con -er / more y -est / most describes diferencias y opinas.',
    antes: [
      'Formar comparativos con -er y con more.',
      'Usar than para comparar dos cosas.',
      'Formar superlativos con the -est y the most.',
      'Usar los irregulares good, bad y far, y as … as.',
    ],
    pista: '¿Una sílaba (o termina en -y)? → -er / the -est. ¿Dos sílabas o más? → more / the most. Dos cosas → than. Un grupo → the.',
    fichas: [
      {
        grupo: 'Comparativos',
        titulo: 'Más … que: -er / more + than',
        resumen: 'Adjetivo corto + -er; adjetivo largo con more. Siempre than.',
        para: 'Comparar dos personas, lugares o cosas.',
        estructura: 'cheap → **cheaper** · big → **bigger** · easy → **easier**\nexpensive → **more expensive**\nLima is **bigger than** Cusco.',
        ojo: 'No mezcles: *more tall* ✗ → *taller* ✓. Y es than, no "that".',
        ejemplos: ['My sister is taller than me.', 'A car is more expensive than a bike.'],
      },
      {
        grupo: 'Superlativos',
        titulo: 'El más …: the -est / the most',
        resumen: 'Con the, para el número uno de un grupo.',
        para: 'Decir cuál es el mejor, el más barato, el más alto.',
        estructura: 'cheap → **the cheapest** · busy → **the busiest**\ninteresting → **the most interesting**\nIt is **the best** restaurant **in** town.',
        ojo: 'Después del superlativo suele ir in + lugar o grupo: *the tallest in my family*.',
        ejemplos: ['This is the best pizza in town.', 'Who is the youngest in your family?'],
      },
      {
        grupo: 'Irregulares',
        titulo: 'good, bad, far y as … as',
        resumen: 'good → better → the best · bad → worse → the worst · far → farther → the farthest.',
        para: 'Las comparaciones más frecuentes y decir que dos cosas son iguales.',
        estructura: 'My new phone is **better** than my old phone.\nMonday is **the worst** day of the week.\nMy cat is **as small as** your cat.',
        ojo: 'Nunca *gooder* ni *badder*.',
        ejemplos: ['My cold is worse today.', 'My bag is as heavy as your bag.'],
      },
    ],
    ejemplo: {
      enunciado: 'Eliges hotel en Cusco: el hotel A cuesta 80 soles y el B, 120. El B es el más bonito de la ciudad. Dilo en inglés.',
      pasos: ['Comparar precios: cheap es corto → **cheaper than**.', 'Expensive es largo → **more expensive than**.', 'El número uno de la ciudad → **the most beautiful** … **in** the city.'],
      resultado: 'Hotel A is **cheaper than** hotel B, but hotel B is **the most beautiful** hotel **in** the city.',
      porque: 'Dos cosas → comparativo + than; el primero de un grupo → the + superlativo.',
    },
    prueba: `
C: My dog is ___ than my cat. | *bigger ~ more big ~ biggest | big → bigger.
C: This is ___ day of my life! | the better ~ *the best ~ the goodest | good → the best.
C: Spanish is ___ than English for me. | *easier ~ more easy ~ easyer | easy → easier.
F: The new mall is ___ (modern) than the old one. | more modern | Largo → more.
F: July is ___ (cold) month in Lima. | the coldest | cold → the coldest.
F: My sister is as tall ___ me. | as | as … as.
E: My house is more small than yours. | My house is smaller than yours. | Corto → -er.
E: She is the most young in the class. | She is the youngest in the class. ~ She's the youngest in the class. | Corto → the -est.
E: This movie is badder than the book. | This movie is worse than the book. | bad → worse.
T: Compara con than | My bike is fast. Your bike is slow. | My bike is faster than your bike. | fast → faster than.
T: Escribe el superlativo | It is an interesting museum. (in Lima) | It is the most interesting museum in Lima. ~ It's the most interesting museum in Lima. | Largo → the most.
C: Today is ___ than yesterday. It's raining a lot. | *worse ~ badder ~ worst | bad → worse.
`,
  },
  {
    id: 'g22',
    porque:
      'Para contar una historia necesitas el fondo de la escena: *It was raining and I was walking home when I saw an old friend.* El pasado continuo describe lo que estaba pasando; el pasado simple, lo que pasó de pronto.',
    antes: [
      'Formar was / were + -ing.',
      'Negar con wasn\'t / weren\'t y preguntar con Was / Were.',
      'Responder What were you doing at…?',
      'Combinar con el pasado simple usando when y while.',
    ],
    pista: 'I / he / she / it → was. You / we / they → were. La acción larga va en -ing; la que interrumpe, en pasado simple.',
    fichas: [
      {
        grupo: 'La forma',
        titulo: 'was / were + -ing',
        resumen: 'Una acción en progreso en un momento del pasado.',
        para: 'Decir qué estabas haciendo a cierta hora.',
        estructura: 'At 9 p.m. I **was watching** TV.\nThey **were playing** soccer.\nNegativo: **wasn\'t / weren\'t** + -ing',
        ojo: 'No olvides el -ing: *I was cook* ✗ → *I was cooking* ✓.',
        ejemplos: ['I was watching TV at 9 p.m.', "We weren't playing video games."],
      },
      {
        grupo: 'Preguntas',
        titulo: 'What were you doing?',
        resumen: 'Was / Were va antes del sujeto.',
        para: 'Preguntar qué hacía alguien en un momento.',
        estructura: '**Was** she **sleeping**?\n**What were** you **doing** last night?\n— Yes, she was. / No, she wasn\'t.',
        ojo: 'Orden: *What were you doing?* (no "What you were doing?").',
        ejemplos: ['What were you doing last night?', 'Were they studying at the library?'],
      },
      {
        grupo: 'Historias',
        titulo: 'when y while',
        resumen: 'Acción larga (was + -ing) interrumpida por una corta (pasado simple).',
        para: 'Contar lo que pasó en medio de otra cosa.',
        estructura: 'I **was taking** a shower **when** the phone **rang**.\n**While** I **was cooking**, my sister **was studying**.',
        ojo: 'Después de when casi siempre va el pasado simple; después de while, el pasado continuo.',
        ejemplos: ['She was sleeping when I arrived.', 'It was raining all morning.'],
      },
    ],
    ejemplo: {
      enunciado: 'Cuenta: "Ayer estaba caminando a casa y estaba lloviendo, cuando vi a una vieja amiga."',
      pasos: ['Fondo de la escena → **I was walking** home, **it was raining**.', 'Lo que pasó de pronto → **I saw** (pasado simple de see).', 'Únelo con **when**.'],
      resultado: 'Yesterday **I was walking** home and **it was raining** **when I saw** an old friend.',
      porque: 'Pasado continuo para la escena; pasado simple para la acción corta que la interrumpe.',
    },
    prueba: `
C: We ___ breakfast at 8 a.m. | *were having ~ was having ~ were have | We → were + -ing.
C: I was reading when you ___. | were calling ~ *called ~ call | Acción corta → pasado simple.
C: ___ it raining when you left? | *Was ~ Were ~ Did | It → Was.
F: She ___ (talk) on the phone at 5. | was talking | She → was + -ing.
F: They ___ (not / work) yesterday at noon. | weren't working ~ were not working | Negativo plural.
F: What ___ you doing when I called? | were | you → were.
E: We was walking to school. | We were walking to school. | We → were.
E: He was play the guitar. | He was playing the guitar. | was + -ing.
E: What she was doing? | What was she doing? | Orden: What + was + she.
T: Pasa a negativo | I was sleeping. | I wasn't sleeping. ~ I was not sleeping. | was → wasn't.
T: Une con when | We were eating. The lights went out. | We were eating when the lights went out. | Larga + when + corta.
C: While I ___ dinner, my phone rang. | *was cooking ~ cooked ~ were cooking | While + pasado continuo.
`,
  },
  {
    id: 'g23',
    porque:
      'En una conversación o en el examen de ubicación te preguntarán por tus experiencias: *Have you ever been to another country? Have you ever tried…?* El present perfect habla de tu vida sin decir cuándo.',
    antes: [
      'Formar have / has + participio (regulares e irregulares frecuentes).',
      'Preguntar con Have you ever…? y responder Yes, I have / No, I haven\'t.',
      'Decir que nunca hiciste algo con never.',
      'Pasar al pasado simple cuando dices cuándo.',
    ],
    pista: '¿Experiencia sin fecha? → have / has + participio. ¿Dices cuándo (yesterday, in 2020)? → pasado simple.',
    fichas: [
      {
        grupo: 'La forma',
        titulo: 'have / has + participio',
        resumen: 'Regulares: -ed. Irregulares: been, seen, eaten, done, met, flown, ridden.',
        para: 'Contar experiencias de tu vida.',
        estructura: 'I **have been** to Cusco. (I\'ve been)\nShe **has tried** ceviche. (She\'s tried)\nWe **haven\'t seen** the new museum.',
        ojo: 'He / she / it → **has**. Y el participio, no el pasado: *have gone* ✓, *have went* ✗.',
        ejemplos: ['I have been to Cusco.', 'We have visited many museums.'],
      },
      {
        grupo: 'ever y never',
        titulo: 'Have you ever…? / I\'ve never…',
        resumen: 'ever en preguntas (alguna vez); never en afirmativo (nunca).',
        para: 'Preguntar y contar experiencias.',
        estructura: '**Have** you **ever** seen snow? — Yes, I **have**. / No, I **haven\'t**.\nI**\'ve never** eaten sushi.',
        ojo: 'never ya es negativo: *I haven\'t never* ✗ → *I have never* ✓.',
        ejemplos: ['Have you ever tried ceviche?', 'She has never seen the sea.'],
      },
      {
        grupo: 'Comparar',
        titulo: 'Present perfect o pasado simple',
        resumen: 'Sin fecha → present perfect. Con fecha → pasado simple.',
        para: 'Dar detalles de una experiencia.',
        estructura: 'I**\'ve been** to Iquitos. (experiencia)\nI **went** there **in 2021**. (cuándo)\n**When did** you **go**?',
        ojo: 'Con yesterday, last year, in 2020, ago → siempre pasado simple.',
        ejemplos: ['I have never eaten sushi.', 'Has he ever met a famous singer?'],
      },
    ],
    ejemplo: {
      enunciado: 'Te preguntan "Have you ever been to Arequipa?". Responde que sí, que fuiste en 2023, y que nunca has probado el rocoto relleno.',
      pasos: ['Respuesta corta → **Yes, I have.**', 'Con fecha → pasado simple: **I went** there **in 2023**.', 'Experiencia que no tuviste → **I\'ve never tried**…'],
      resultado: "**Yes, I have.** **I went** there **in 2023**, but **I've never tried** rocoto relleno.",
      porque: 'Present perfect para la experiencia sin fecha; pasado simple en cuanto das la fecha.',
    },
    prueba: `
C: ___ you ever played golf? | *Have ~ Did ~ Are | Experiencia → Have you ever…?
C: She has ___ been to Europe. | *never ~ ever ~ not ever | has never + participio.
C: I ___ to the cinema last night. | have gone ~ *went ~ have been | Con last night → pasado simple.
F: I ___ (see) a whale. Use the short form. | 've seen | have + seen.
F: Has he ever ___ (fly) in a helicopter? | flown | fly → flown.
F: We ___ (not / try) Japanese food. | haven't tried ~ have not tried | Negativo: haven't.
E: She have been to Brazil. | She has been to Brazil. ~ She's been to Brazil. | She → has.
E: Have you ever went to a concert? | Have you ever been to a concert? | have + participio (been).
E: I have seen him yesterday. | I saw him yesterday. | Con yesterday → pasado simple.
T: Haz la pregunta con ever | You have eaten octopus. | Have you ever eaten octopus? | Have + you + ever.
T: Escribe la respuesta corta negativa | Have you ever been to Japan? | No, I haven't. ~ No, I have not. | No, I haven't.
C: My grandparents ___ never flown. | has ~ *have ~ are | plural → have.
`,
  },
  {
    id: 'g24',
    porque:
      'Con los adverbios dices cómo haces las cosas (*Please speak slowly. She sings well.*) y con too / enough explicas por qué algo no funciona: *It\'s too expensive. I\'m not old enough.* Son frases que usas en tiendas, clases y con amigos.',
    antes: [
      'Formar adverbios con -ly y usar los irregulares well, fast, hard.',
      'Colocar el adverbio después del verbo o del objeto.',
      'Usar too + adjetivo para un problema.',
      'Usar adjetivo + enough y enough + sustantivo.',
    ],
    pista: '¿Describe a una persona o cosa? → adjetivo. ¿Cómo se hace la acción? → adverbio (-ly). too va antes del adjetivo; enough va después del adjetivo y antes del sustantivo.',
    fichas: [
      {
        grupo: 'Adverbios',
        titulo: 'Adjetivo + -ly',
        resumen: 'slow → slowly · careful → carefully · easy → easily · happy → happily.',
        para: 'Decir cómo haces algo.',
        estructura: 'She speaks **slowly**.\nHe drives the car **carefully**.\nIrregulares: good → **well**, fast → **fast**, hard → **hard**',
        ojo: '*He speaks English very good* ✗ → *very well* ✓.',
        ejemplos: ['She speaks English very well.', 'Please close the door quietly.'],
      },
      {
        grupo: 'too',
        titulo: 'too + adjetivo = demasiado',
        resumen: 'Indica un problema: no puedes hacer algo.',
        para: 'Explicar por qué no compras, no comes o no haces algo.',
        estructura: 'This coffee is **too hot**. I can\'t drink it.\nThe shoes are **too small**.',
        ojo: 'too, no "too much", antes de un adjetivo: *too tired* ✓.',
        ejemplos: ['This coffee is too hot.'],
      },
      {
        grupo: 'enough',
        titulo: 'enough = suficiente',
        resumen: 'Después del adjetivo; antes del sustantivo.',
        para: 'Decir si alcanza o no alcanza.',
        estructura: "I'm not **old enough** to drive.\nWe don't have **enough chairs**.",
        ojo: '*enough hot* ✗ → *hot enough* ✓. *chairs enough* ✗ → *enough chairs* ✓.',
        ejemplos: ["I'm not old enough to drive.", "We don't have enough chairs."],
      },
    ],
    ejemplo: {
      enunciado: 'En una tienda: los zapatos son demasiado pequeños y no tienes suficiente dinero para los otros. Pide al vendedor que hable despacio.',
      pasos: ['Problema → **too small**.', 'No alcanza → **enough money** (enough antes del sustantivo).', 'Cómo habla → adverbio: **slowly**.'],
      resultado: "These shoes are **too small**, and I don't have **enough money** for the other ones. Can you speak **slowly**, please?",
      porque: 'too + adjetivo para el problema; enough + sustantivo para lo que no alcanza; -ly para cómo se hace algo.',
    },
    prueba: `
C: He plays soccer very ___. | good ~ *well ~ goodly | good → well.
C: The box is ___ heavy. I can't lift it. | *too ~ enough ~ to | Problema → too.
C: Is your English good ___ for the exam? | too ~ *enough ~ very | Adjetivo + enough.
F: Please read the instructions ___ (careful). | carefully | careful → carefully.
F: She opened the door ___ (slow). | slowly | slow → slowly.
F: We don't have ___ time. Let's take a taxi. | enough | enough + sustantivo.
E: She speaks very quiet. | She speaks very quietly. | Adverbio → quietly.
E: This room is enough big. | This room is big enough. | Adjetivo + enough.
E: He works very hardly. | He works very hard. | hard → hard.
T: Escribe con un adverbio | He is a slow walker. | He walks slowly. | slow → slowly.
T: Escribe con too | The bag is very expensive. I can't buy it. | The bag is too expensive. | Problema → too.
C: We have ___ eggs for the cake. | *enough ~ too ~ too much | enough + sustantivo.
`,
  },
]
