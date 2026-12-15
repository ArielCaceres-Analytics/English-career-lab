// Módulo Grammar · contenido de estudio de cada tema (temas 8 a 14). Formato: ver grammarCourse1.ts
import type { GrammarCourse } from '../types'

export const grammarCourse2: GrammarCourse[] = [
  {
    id: 'g08',
    porque:
      'In, on y at aparecen cada vez que dices cuándo o dónde: *The party is on Saturday at 8, the keys are in my bag*. Si los confundes, la otra persona puede ir al lugar o a la hora equivocada.',
    antes: [
      'Usar at con horas, on con días y fechas, in con meses, años y partes del día.',
      'Usar in (dentro), on (superficie, página, pantalla) y at (punto o lugar de actividad).',
      'Usar next to, between, under e in front of.',
    ],
    pista: 'Piensa de lo más exacto a lo más amplio: at (hora / punto) → on (día / superficie) → in (mes, año / dentro de algo).',
    fichas: [
      {
        grupo: 'Tiempo',
        titulo: 'At, on, in con el tiempo',
        resumen: 'Van de lo más preciso a lo más amplio.',
        para: 'Decir fechas y horas: citas, clases, fiestas.',
        estructura: '**at** + hora: at 9 a.m., at noon, at night\n**on** + día o fecha: on Monday, on March 5th\n**in** + mes, año, estación, parte del día: in May, in 2026, in the morning',
        ojo: '*in the morning* pero *at night*. Y *on Monday morning* (día + parte del día → on).',
        ejemplos: ['My birthday is on Friday.', 'The class starts at 8:30.', 'I moved to Lima in 2024.'],
      },
      {
        grupo: 'Lugar',
        titulo: 'At, on, in con lugares',
        resumen: 'Dentro, sobre una superficie o en un punto.',
        para: 'Decir dónde está una cosa o una persona.',
        estructura: '**in** = dentro: in the fridge, in my bag, in Lima, in the kitchen\n**on** = sobre / en una página o pantalla: on the table, on page 2, on the wall, on the screen\n**at** = punto o lugar de actividad: at work, at home, at school, at the bus stop',
        ojo: 'Una ciudad o un país va con *in* (in Peru); un piso de un edificio con *on* (on the second floor).',
        ejemplos: ['The photo is on the wall.', 'She is at work.', 'The milk is in the fridge.'],
      },
      {
        grupo: 'Lugar',
        titulo: 'Otras preposiciones de lugar',
        resumen: 'Para ubicar algo respecto a otra cosa.',
        para: 'Explicar dónde está algo en tu casa o en la calle.',
        estructura: '**next to** = al lado de · **between** = entre · **under** = debajo de · **in front of** = delante de',
        ojo: '*in front of* es delante de, no "enfrente" del otro lado de la calle (eso es *across from*).',
        ejemplos: ['The bank is next to the park.', 'The cat is under the table.'],
      },
    ],
    ejemplo: {
      enunciado: 'Completa: "The party is ___ Thursday ___ 8 p.m. ___ the living room."',
      pasos: ['Thursday es un día → **on**.', '3 p.m. es una hora exacta → **at**.', 'La sala es un espacio cerrado → **in**.'],
      resultado: 'The party is **on** Thursday **at** 8 p.m. **in** the living room.',
      porque: 'Día → on, hora → at, dentro de un lugar → in.',
    },
    prueba: `
C: The call is ___ 4 p.m. | *at ~ on ~ in | Hora exacta → at.
C: My birthday is ___ June. | at ~ on ~ *in | Mes → in.
C: The answer is ___ page 3. | at ~ *on ~ in | Página → on.
C: I am ___ home on Sundays. | *at ~ on ~ in | at home.
F: We have a test ___ Monday. | on | Día → on.
F: The milk is ___ the fridge. | in | Dentro de algo → in.
F: I usually study ___ night. | at | Expresión fija: at night.
E: The party is in Friday. | The party is on Friday | Día → on.
E: I was born on 1995. | I was born in 1995 | Año → in.
E: She is in work now. | She is at work now | Expresión fija: at work.
T: Traduce con la preposición correcta | El banco está al lado del parque. | The bank is next to the park | al lado de = next to.
C: The pharmacy is ___ the bank and the café. | *between ~ under ~ on | Entre dos cosas → between.
`,
  },
  {
    id: 'g09',
    porque:
      'Para hacer compras, cocinar o preguntar precios necesitas some, any, much y many. Además, palabras como information, advice, bread o money son incontables en inglés, y los hispanohablantes suelen decir *informations* o *advices*.',
    antes: [
      'Distinguir contables e incontables (information, advice, money, bread).',
      'Usar some en afirmativo y any en negativo y preguntas.',
      'Usar many con contables y much con incontables.',
      'Preguntar How many…? / How much…?',
    ],
    pista: '¿Se puede contar con números (1 egg, 2 eggs)? Contable → many. ¿No lleva plural (data, time, money)? Incontable → much.',
    fichas: [
      {
        grupo: 'Los dos tipos',
        titulo: 'Contables e incontables',
        resumen: 'Los incontables no llevan plural ni a/an.',
        para: 'Evitar errores como "informations" o "a feedback".',
        estructura: 'Contables: an egg, two eggs · a friend, many friends\nIncontables: **information, advice, money, bread, milk, water, time, coffee, data, feedback**',
        ojo: 'Para contar un incontable usa una medida: *a piece of advice*, *a cup of coffee*.',
        ejemplos: ['I need some information.', 'Thanks for the feedback.'],
      },
      {
        grupo: 'Cantidades',
        titulo: 'Some y any',
        resumen: 'Some en afirmativo; any en negativo y preguntas.',
        para: 'Hablar de una cantidad sin decir el número.',
        estructura: '**some** → I have some questions.\n**any** → I don\'t have any questions. Do you have any feedback?\nOfrecer o pedir → Would you like some coffee? Can I have some help?',
        ojo: 'Al ofrecer o pedir algo se usa *some* aunque sea pregunta.',
        ejemplos: ['There are some eggs.', 'Is there any milk?'],
      },
      {
        grupo: 'Cantidades',
        titulo: 'Much, many y a lot of',
        resumen: 'Many con contables, much con incontables, a lot of con ambos.',
        para: 'Preguntar y decir cuánto hay.',
        estructura: '**How many** eggs? (contable)\n**How much** money? (incontable)\n**a lot of** water / a lot of people (ambos)',
        ojo: '*much* se usa sobre todo en negativo y pregunta. En afirmativo suena mejor *a lot of*.',
        ejemplos: ['We don\'t have much time.', 'How many people are there?'],
      },
    ],
    ejemplo: {
      enunciado: 'Pregunta cuánta leche y cuántos huevos hay, y responde que no hay huevos.',
      pasos: ['"milk" es incontable → **How much**.', '"eggs" es contable → **How many**.', 'Negativo → **any**: There aren\'t any eggs.'],
      resultado: '**How much** milk is there and **how many** eggs? — There aren\'t **any** eggs.',
      porque: 'Much/many depende de si se puede contar; any va en el negativo.',
    },
    prueba: `
C: How ___ rooms does the hotel have? | *many ~ much ~ lot | Rooms se cuentan → many.
C: How ___ time do we have? | many ~ *much ~ lot | Time es incontable → much.
C: I don't have ___ questions. | some ~ *any ~ many of | Negativo → any.
C: Can I give you some ___? | advices ~ *advice ~ an advice | Advice es incontable.
F: There is ___ bread on the table. (algo de) | some | Afirmativo → some.
F: Are there ___ duplicates? | any | Pregunta → any.
F: We have a ___ of homework this week. | lot | a lot of = mucho.
E: I need more informations. | I need more information | Information es incontable: sin s.
E: How many money do you need? | How much money do you need? ~ How much money do you need | Money es incontable → much.
E: Thanks for the feedbacks. | Thanks for the feedback | Feedback es incontable.
T: Pasa a negativo | There are some errors. | There aren't any errors ~ There are not any errors ~ There are no errors | some → any en negativo.
C: Would you like ___ coffee? | any ~ *some ~ many | Al ofrecer se usa some.
`,
  },
  {
    id: 'g10',
    porque:
      'Con el presente continuo cuentas lo que estás haciendo ahora o en estos días (*I\'m cooking, she\'s studying for a test this week*) y lo distingues de tu rutina (presente simple). Es lo que respondes a *What are you doing?*',
    antes: [
      'Formar am/is/are + verbo-ing.',
      'Escribir bien el -ing (making, running, lying).',
      'Elegir entre presente continuo (ahora) y presente simple (rutina).',
      'No usar -ing con know, like, want, need, understand.',
    ],
    pista: 'Busca palabras clave: now, right now, at the moment, this week → continuo. Every day, usually, always → simple.',
    fichas: [
      {
        grupo: 'La forma',
        titulo: 'Am / is / are + -ing',
        resumen: 'To be + verbo con -ing.',
        para: 'Hablar de lo que pasa ahora o en estos días.',
        estructura: 'I **am cooking** dinner.\nShe **is cleaning** the kitchen.\nThey **aren\'t watching** TV. · **Are** you **working** today?',
        ojo: 'No olvides el to be: *I working* es incorrecto.',
        ejemplos: ['I\'m reading a good book.', 'Is it raining?'],
      },
      {
        grupo: 'La forma',
        titulo: 'Ortografía del -ing',
        resumen: 'Tres reglas cubren casi todo.',
        para: 'Escribir bien los verbos en -ing.',
        estructura: 'work → working\nmake → mak**ing** (quita la e)\nrun → run**ning**, stop → stop**ping** (dobla la consonante)\nlie → l**ying**',
        ojo: 'Solo se dobla en verbos cortos que terminan en consonante-vocal-consonante.',
        ejemplos: ['She\'s writing a message.', 'We\'re planning a trip.'],
      },
      {
        grupo: 'Elegir el tiempo',
        titulo: 'Continuo vs. simple',
        resumen: 'Ahora o temporal → continuo; rutina o hecho → simple.',
        para: 'Diferenciar lo que haces ahora de lo que haces siempre.',
        estructura: 'I **walk** to school every day. (rutina)\nThis week I**\'m taking** the bus because it\'s raining. (temporal)\nVerbos de estado sin -ing: **know, like, want, need, understand, believe**',
        ojo: '*I need help* (no "I\'m needing help").',
        ejemplos: ['She usually works from home, but today she\'s working at the office.'],
      },
    ],
    ejemplo: {
      enunciado: 'Cuenta que normalmente cocinas en casa, pero esta semana comes en restaurantes.',
      pasos: ['Rutina ("normalmente") → presente simple: I **usually cook**.', 'Temporal ("esta semana") → continuo: I**\'m eating**.', 'Une las dos ideas con but.'],
      resultado: 'I usually **cook** at home, but this week I**\'m eating** at restaurants.',
      porque: 'La palabra clave (usually / this week) decide el tiempo.',
    },
    prueba: `
C: Look! The bus ___. | *is coming ~ comes ~ come | "Look!" = ahora → continuo.
C: I ___ coffee every morning. | *drink ~ am drinking ~ drinking | Every morning = rutina → simple.
C: She ___ the answer. | is knowing ~ *knows ~ know | Know no va en -ing.
F: They ___ (stay) at a hotel this week. | are staying ~ 're staying | This week → continuo.
F: Write the -ing form: run → ___ | running | Se dobla la n.
F: Write the -ing form: make → ___ | making | Se quita la e.
E: I watching TV now. | I am watching TV now ~ I'm watching TV now | Falta am.
E: I'm needing more time. | I need more time | Need no va en -ing.
E: He is study English right now. | He is studying English right now ~ He's studying English right now | Después de is, verbo + ing.
T: Haz la pregunta | You are using the new version. | Are you using the new version? ~ Are you using the new version | Are va antes del sujeto.
T: Cambia a "right now" | She writes messages. | She is writing messages right now ~ She's writing messages right now | Ahora → is + writing.
C: What ___ at the moment? | *are you doing ~ do you do ~ you are doing | At the moment → continuo, pregunta con are.
`,
  },
  {
    id: 'g11',
    porque:
      'Con can dices qué sabes hacer (*I can swim*), pides ayuda (*Can you help me?*), pides permiso (*Can I sit here?*) y pides que te repitan (*Could you repeat that, please?*). Son las frases que más te salvan cuando empiezas a hablar.',
    antes: [
      'Usar can / can\'t + verbo base con cualquier sujeto.',
      'Decir lo que sabes y no sabes hacer.',
      'Pedir ayuda y permiso con Can you…? / Can I…?',
      'Pedir con más cortesía con Could you…?',
    ],
    pista: 'Después de can y could el verbo va en forma base: sin -s, sin to, sin -ing.',
    fichas: [
      {
        grupo: 'La forma',
        titulo: 'Habilidad: can y can\'t',
        resumen: 'Can no cambia con el sujeto y va seguido del verbo base.',
        para: 'Decir lo que sabes y no sabes hacer.',
        estructura: 'I / she / they **can** swim.\nNegativo: **can\'t** (cannot) · Pregunta: **Can** you cook? — Yes, I can. / No, I can\'t.',
        ojo: 'No digas *she cans* ni *can to speak*.',
        ejemplos: ['I can speak a little English.', 'She can\'t come today.'],
      },
      {
        grupo: 'Pedir',
        titulo: 'Can you…? / Can I…? / Could you…?',
        resumen: 'Can you para pedir ayuda, Can I para pedir permiso; could es más cortés.',
        para: 'Pedir ayuda, permiso o que te repitan.',
        estructura: '**Can you** help me? · **Can I** pay by card?\n**Could you** repeat that, please? · **Could you** speak more slowly?',
        ojo: 'Agrega *please* para sonar amable.',
        ejemplos: ['Could you spell that, please?', 'Can I sit here?'],
      },
      {
        grupo: 'Frases útiles',
        titulo: 'Para sobrevivir en inglés',
        resumen: 'Frases fijas para cuando no entiendes.',
        para: 'Seguir una conversación aunque no entiendas todo.',
        estructura: 'Sorry, I can\'t hear you.\nCould you repeat that, please?\nHow do you say … in English? · Can you spell it?',
        ojo: '*How do you say…?* es una frase hecha: apréndela completa.',
        ejemplos: ['How do you say this word in English?'],
      },
    ],
    ejemplo: {
      enunciado: 'Dile a alguien que no entiendes bien inglés y pídele con cortesía que hable más despacio.',
      pasos: ['No puedo → **can\'t** + verbo base: understand.', 'Pedido cortés → **Could you** + verbo base: speak.', 'Agrega please.'],
      resultado: 'Sorry, I **can\'t understand** very well. **Could you speak** more slowly, please?',
      porque: 'Can\'t y could you van seguidos del verbo en forma base.',
    },
    prueba: `
C: She ___ speak three languages. | *can ~ cans ~ can to | Can no cambia con she.
C: ___ you repeat that, please? | *Could ~ Do ~ Are | Pedido cortés → Could you…?
C: ___ I open the window? It's hot. | *Can ~ Do ~ Am | Pedir permiso → Can I…?
F: ___ you speak more slowly, please? (más cortés) | Could | Pedido cortés → Could you…?
F: I ___ (no puedo) find the bus stop. Use the short form. | can't | No puedo = can't.
F: Can you ___ (deletrear) your name, please? | spell | Después de can: verbo base.
E: He cans play the piano. | He can play the piano | Can no lleva -s.
E: I can to speak English. | I can speak English | Después de can no va to.
E: Do you can help me? | Can you help me? ~ Could you help me? | La pregunta empieza con Can.
T: Haz la pregunta | You can help me. | Can you help me? ~ Can you help me | Can va antes del sujeto.
T: Pasa a negativo | We can finish today. | We can't finish today ~ We cannot finish today | can → can't.
C: Can she ___ English? | *speak ~ speaks ~ to speak | Después de can, verbo base.
`,
  },
  {
    id: 'g12',
    porque:
      'En un standup o una entrevista hablas de lo que hiciste: *Yesterday I updated the dashboard. The data was wrong.* Was/were y los verbos regulares en -ed son el primer paso para contar experiencias.',
    antes: [
      'Usar was con I/he/she/it y were con you/we/they.',
      'Hacer negativo y pregunta con was/were.',
      'Formar el pasado regular con -ed (updated, studied, stopped).',
      'Pronunciar -ed como /t/, /d/ o /ɪd/.',
    ],
    pista: 'Para to be: singular → was, plural o you → were. Para otros verbos regulares: verbo + -ed.',
    fichas: [
      {
        grupo: 'El pasado de to be',
        titulo: 'Was / were',
        resumen: 'Pasado de am/is/are.',
        para: 'Decir cómo estaba algo o dónde estabas.',
        estructura: 'I / he / she / it **was**\nyou / we / they **were**\nNegativo: wasn\'t, weren\'t · Pregunta: **Was** it hard? **Were** you there?',
        ojo: '*You* siempre va con were, aunque sea una persona.',
        ejemplos: ['The meeting was long.', 'The numbers weren\'t correct.'],
      },
      {
        grupo: 'Verbos regulares',
        titulo: 'Verbo + -ed',
        resumen: 'Igual para todas las personas.',
        para: 'Contar lo que hiciste ayer o en un trabajo anterior.',
        estructura: 'work → work**ed**\ntermina en e → + d: update → update**d**\nconsonante + y → **ied**: study → stud**ied**\nuna sílaba corta → dobla: stop → stop**ped**, plan → plan**ned**',
        ojo: 'Palabras clave: yesterday, last week, two days ago, in 2023.',
        ejemplos: ['I cleaned the data yesterday.', 'We started the project last month.'],
      },
      {
        grupo: 'Pronunciación',
        titulo: 'Cómo suena el -ed',
        resumen: 'Tres sonidos; solo uno agrega una sílaba.',
        para: 'Que te entiendan al hablar del pasado.',
        estructura: '/t/ después de sonidos sordos: worked, checked, fixed\n/d/ después de sonidos sonoros: cleaned, called, analyzed\n/ɪd/ solo después de t o d: updated, added, started',
        ojo: '*worked* se dice "workt", en una sílaba, no "work-ed".',
        ejemplos: ['I checked the file.', 'She added two columns.'],
      },
    ],
    ejemplo: {
      enunciado: 'Tu standup: "Ayer estuve en una capacitación y actualicé el dashboard; los datos no estaban listos."',
      pasos: ['"Estuve" con I → **was**.', 'update es regular y termina en e → **updated**.', '"Los datos no estaban" → plural negativo: **weren\'t**.'],
      resultado: 'Yesterday I **was** in a training and I **updated** the dashboard; the data **weren\'t** ready.',
      porque: 'Was/were según el sujeto; los regulares agregan -ed. (En inglés de negocios *data* se usa también en singular: *the data wasn\'t ready*.)',
    },
    prueba: `
C: We ___ in the office yesterday. | was ~ *were ~ are | We → were.
C: ___ the meeting long? | *Was ~ Were ~ Did | "The meeting" = it → Was.
C: In "updated", the -ed sounds like… | *ɪd (extra syllable) ~ t ~ d | Después de t o d suena /ɪd/.
F: I ___ (study) Excel last year. | studied | Consonante + y → ied.
F: The process ___ (stop) at 3 a.m. | stopped | Una sílaba corta → dobla la p.
F: You ___ (no estabas) at the meeting. Use the short form. | weren't | You → were; negativo weren't.
E: They was very helpful. | They were very helpful | They → were.
E: I workd from home yesterday. | I worked from home yesterday | work + ed.
E: She studyed statistics. | She studied statistics | study → studied.
T: Pasa a pasado | The file is ready. | The file was ready | is → was.
T: Haz la pregunta | They were late. | Were they late? ~ Were they late | Were va antes del sujeto.
C: I ___ the client two days ago. | *called ~ call ~ calling | Two days ago → pasado.
`,
  },
  {
    id: 'g13',
    porque:
      'Los verbos más usados (go, have, do, make, send, find) son irregulares. Para decir *I found an error, I sent the report, Did you see the email?* necesitas sus formas y el auxiliar did.',
    antes: [
      'Usar las 20 formas irregulares más frecuentes (went, had, did, made, sent, found…).',
      'Negar con didn\'t + verbo base.',
      'Preguntar con Did + sujeto + verbo base.',
      'Contar qué hiciste ayer en 3 o 4 oraciones.',
    ],
    pista: 'En afirmativo usa la forma de pasado (went, sent). Si hay did o didn\'t, el verbo vuelve a la forma base (go, send).',
    fichas: [
      {
        grupo: 'Las formas',
        titulo: 'Los 20 irregulares que más usarás',
        resumen: 'No siguen la regla del -ed: hay que memorizarlos.',
        para: 'Contar lo que hiciste en el trabajo.',
        estructura: 'go → **went** · have → **had** · do → **did** · make → **made** · get → **got**\nsee → **saw** · say → **said** · find → **found** · send → **sent** · take → **took**\nwrite → **wrote** · come → **came** · give → **gave** · know → **knew** · think → **thought**\nbuy → **bought** · run → **ran** · meet → **met** · build → **built** · lose → **lost**',
        ojo: 'Aprende 5 por día y repítelos en voz alta en una oración.',
        ejemplos: ['I found two errors.', 'She sent the file at noon.'],
      },
      {
        grupo: 'El auxiliar did',
        titulo: 'Negativo y pregunta',
        resumen: 'Did / didn\'t para todas las personas, con el verbo en base.',
        para: 'Preguntar si algo se hizo y negar.',
        estructura: 'I **didn\'t find** the error. (no "didn\'t found")\n**Did** you **send** the file? — Yes, I **did**. / No, I **didn\'t**.\nWhat **did** you **do** yesterday?',
        ojo: 'El pasado ya está en *did*: el verbo principal vuelve a la base.',
        ejemplos: ['Did they meet the client?', 'We didn\'t have time.'],
      },
    ],
    ejemplo: {
      enunciado: 'Pregunta a tu colega si envió el reporte; él responde que no, que no tuvo tiempo.',
      pasos: ['Pregunta en pasado → **Did** you + **send** (base).', 'Respuesta corta → No, I **didn\'t**.', '"No tuve tiempo" → didn\'t + **have** (base).'],
      resultado: '**Did** you **send** the report? — No, I **didn\'t**. I **didn\'t have** time.',
      porque: 'Con did o didn\'t el verbo queda en forma base.',
    },
    prueba: `
C: Yesterday I ___ to the office early. | *went ~ go ~ goed | go → went.
C: Did you ___ my email? | *see ~ saw ~ seen | Después de did, verbo base.
C: She ___ a new dashboard last week. | *built ~ builded ~ build | build → built.
F: We ___ (find) a bug in the code. | found | find → found.
F: I ___ (write) the summary this morning. | wrote | write → wrote.
F: "Did they call you?" — "No, they ___." | didn't | Respuesta corta negativa.
E: I didn't found the file. | I didn't find the file ~ I did not find the file | didn't + verbo base.
E: Did she sent the data? | Did she send the data? ~ Did she send the data | Did + verbo base.
E: He buyed a new laptop. | He bought a new laptop | buy → bought.
T: Pasa a negativo | They made a mistake. | They didn't make a mistake ~ They did not make a mistake | didn't + make.
T: Haz la pregunta | You met the client. | Did you meet the client? ~ Did you meet the client | Did + you + meet.
C: What ___ you do last weekend? | *did ~ do ~ were | Pasado → did.
`,
  },
  {
    id: 'g14',
    porque:
      'Con going to cuentas tus planes: *I\'m going to visit my family this weekend, We\'re going to travel in July*. Es una de las preguntas más comunes en una conversación: *What are you going to do this weekend?*',
    antes: [
      'Formar going to con am / is / are + verbo base.',
      'Contar planes ya decididos.',
      'Predecir algo que ya ves venir (It\'s going to rain).',
      'Hacer preguntas y negativos con going to.',
    ],
    pista: '¿Quién es el sujeto? I → am, he/she/it → is, you/we/they → are. Después de going to, el verbo va en forma base.',
    fichas: [
      {
        grupo: 'La forma',
        titulo: 'Going to: planes',
        resumen: 'am / is / are + going to + verbo base.',
        para: 'Contar lo que ya decidiste hacer.',
        estructura: 'I**\'m going to** visit my grandmother.\nShe**\'s going to** start a new job.\nThey**\'re going to** travel in July.',
        ojo: 'No olvides am / is / are: *I going to* es incorrecto.',
        ejemplos: ['We\'re going to have a party on Saturday.'],
      },
      {
        grupo: 'La forma',
        titulo: 'Negativo y preguntas',
        resumen: 'Not después de am / is / are; en la pregunta, am / is / are va primero.',
        para: 'Decir lo que no vas a hacer y preguntar planes.',
        estructura: 'I**\'m not going to** watch TV.\nWe **aren\'t going to** eat out.\n**Are** you **going to** cook? — Yes, I am. / No, I\'m not.\n**What are** you **going to** do?',
        ojo: 'En la pregunta no uses do: *Are you going to…?* (no "Do you going to").',
        ejemplos: ['What are you going to do this weekend?'],
      },
      {
        grupo: 'Usos',
        titulo: 'Predicción con evidencia',
        resumen: 'Si ya ves que algo va a pasar, usa going to.',
        para: 'Avisar de algo que está a punto de pasar.',
        estructura: 'Look at the clouds! It**\'s going to** rain.\nBe careful! You**\'re going to** fall.',
        ojo: 'Para promesas o decisiones del momento se usa will (tema siguiente).',
        ejemplos: ['Look at the sky. It\'s going to rain.'],
      },
    ],
    ejemplo: {
      enunciado: 'Cuenta tu plan: "Este sábado voy a visitar a mis abuelos; no voy a ir al cine."',
      pasos: ['Plan decidido → **I\'m going to visit**.', 'Negativo → **I\'m not going to go**.', 'El verbo después de going to va en forma base.'],
      resultado: 'This Saturday I**\'m going to visit** my grandparents. I**\'m not going to go** to the cinema.',
      porque: 'Am + going to para planes; not después de am para el negativo.',
    },
    prueba: `
C: We ___ travel to Cusco next month. It's planned. | *are going to ~ will to ~ going | Plan decidido → going to.
C: Look at the sky! It ___ rain. | *is going to ~ are going to ~ going to | Lo ves venir → going to.
C: ___ she going to come to the party? | Does ~ *Is ~ Are | She → Is.
F: I'm going ___ cook tonight. | to | going to + verbo.
F: They ___ (no van a) play today. Use the short form. | aren't going to ~ 're not going to | Negativo.
F: What are you going to ___ (wear) tonight? | wear | going to + verbo base.
E: I going to call my friend. | I am going to call my friend ~ I'm going to call my friend | Falta am.
E: He is going to plays soccer. | He is going to play soccer ~ He's going to play soccer | going to + verbo base.
E: We going to eat pizza. | We are going to eat pizza ~ We're going to eat pizza | Falta are.
T: Haz la pregunta | You are going to study tonight. | Are you going to study tonight? ~ Are you going to study tonight | Are va antes del sujeto.
T: Pasa a negativo | I am going to buy it. | I'm not going to buy it ~ I am not going to buy it | am not going to.
C: Are you going to stay home? — No, I ___. | *'m not ~ don't ~ amn't | Respuesta corta: No, I'm not.
`,
  },
]
