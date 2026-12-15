// Fichas, ejemplo resuelto y prueba de dominio de los temas nuevos de Grammar B1 (etapa 6: g25–g33).
import type { GrammarCourse } from '../types'

export const grammarCourse5: GrammarCourse[] = [
  {
    id: 'g25',
    porque:
      'Para hablar de tu vida hasta hoy necesitas decir desde cuándo y cuánto tiempo (*I have lived in Lima for ten years*) y qué ya hiciste o no (*I haven\'t finished yet*). Es una de las preguntas más comunes en una conversación o un examen oral: *How long have you studied English?*',
    antes: [
      'Usar for (duración) y since (punto de inicio).',
      'Preguntar y responder How long have you…?',
      'Usar just, already y yet en su lugar.',
      'Elegir entre present perfect y pasado simple.',
    ],
    pista: '¿Sigue hasta hoy? → have + participio con for / since. ¿Dices cuándo terminó (yesterday, in 2019)? → pasado simple. yet va al final; just y already, antes del participio.',
    fichas: [
      {
        grupo: 'for y since',
        titulo: 'Desde cuándo y cuánto tiempo',
        resumen: 'for + duración; since + momento de inicio.',
        para: 'Hablar de algo que empezó en el pasado y sigue.',
        estructura: 'I **have lived** here **for** ten years.\nShe **has worked** here **since** 2020.\n**How long have** you **known** her?',
        ojo: 'En español dices "vivo aquí desde 2015", en presente; en inglés es *I have lived here since 2015* (no "I live here since").',
        ejemplos: ['I have lived in Lima for ten years.', 'How long have you known her?'],
      },
      {
        grupo: 'just, already, yet',
        titulo: 'Recién, ya y todavía',
        resumen: 'just y already antes del participio; yet al final.',
        para: 'Decir qué ya hiciste y qué no.',
        estructura: "I**'ve just** finished. (hace un momento)\nWe**'ve already** bought the tickets. (ya)\nHave you called her **yet**? · I haven't called her **yet**.",
        ojo: 'yet solo en preguntas y negativos; already normalmente en afirmativos.',
        ejemplos: ['I have just arrived home.', 'Have you finished your homework yet?'],
      },
      {
        grupo: 'Comparar',
        titulo: 'Present perfect o pasado simple',
        resumen: 'Sin momento terminado → present perfect; con momento terminado → pasado.',
        para: 'No equivocarte al contar tu vida.',
        estructura: "I**'ve lived** in Lima since 2015. (sigo aquí)\nI **lived** in Cusco from 2010 to 2015. (ya no)\nI **moved** here in 2015.",
        ojo: 'Con yesterday, last year, in 2019, ago → siempre pasado simple.',
        ejemplos: ['We have already seen this movie.'],
      },
    ],
    ejemplo: {
      enunciado: 'Te preguntan "How long have you studied English?". Responde: empezaste hace dos años, y todavía no has dado el examen del Británico.',
      pasos: ['Sigue hasta hoy + duración → **I have studied** English **for** two years.', 'Algo que aún no hiciste → **haven\'t taken**… **yet**.', 'yet al final.'],
      resultado: "I**'ve studied** English **for two years**, but I **haven't taken** the Británico exam **yet**.",
      porque: 'for con la duración; yet al final del negativo.',
    },
    prueba: `
C: I've known Lucía ___ we were children. | for ~ *since ~ ago | Punto de inicio → since.
C: We have lived here ___ six months. | *for ~ since ~ during | Duración → for.
C: Have you done your homework ___? | already ~ *yet ~ since | Pregunta → yet.
F: She ___ (just / call) me. Use the short form. | 's just called | has + just + participio.
F: How long ___ you lived in Lima? | have | How long + have.
F: I ___ (start) this job in 2022. | started | Con fecha → pasado simple.
E: I work here since 2020. | I have worked here since 2020. ~ I've worked here since 2020. | Sigue hasta hoy → present perfect.
E: I haven't eaten yet lunch. | I haven't eaten lunch yet. | yet al final.
E: She has finished it last week. | She finished it last week. | Con last week → pasado simple.
T: Escribe con for | I met him five years ago. We are still friends. (know) | I have known him for five years. ~ I've known him for five years. | have known + for.
T: Escribe con already | I ate before you arrived. (already) | I have already eaten. ~ I've already eaten. | have + already + participio.
C: I ___ him since Monday. | didn't see ~ *haven't seen ~ don't see | since → present perfect.
`,
  },
  {
    id: 'g26',
    porque:
      'Para contar cómo era tu vida antes (*I used to live in Cusco*) y para narrar historias con orden (*When I arrived, the movie had started*). Son dos herramientas clave de B1 para contar experiencias y cambios.',
    antes: [
      'Usar used to para costumbres y estados del pasado.',
      'Negar y preguntar con didn\'t use to / Did you use to…?',
      'Formar el pasado perfecto: had + participio.',
      'Narrar qué pasó antes de otro momento del pasado.',
    ],
    pista: '¿Algo que hacías antes y ya no? → used to + verbo base (con did → use to). ¿Algo que pasó antes de otro pasado? → had + participio.',
    fichas: [
      {
        grupo: 'used to',
        titulo: 'Lo que hacías antes',
        resumen: 'used to + verbo base: costumbre o estado que ya terminó.',
        para: 'Comparar tu vida de antes y de ahora.',
        estructura: 'I **used to** play soccer every day.\nI **didn\'t use to** like coffee.\n**Did** you **use to** live here?\nThere **used to** be a cinema here.',
        ojo: 'Con did se escribe *use to* (sin -d): *Did you use to…?*',
        ejemplos: ['I used to play soccer every day.', 'There used to be a market here.'],
      },
      {
        grupo: 'Pasado perfecto',
        titulo: 'had + participio',
        resumen: 'Lo que pasó antes de otro momento del pasado.',
        para: 'Contar historias con orden.',
        estructura: 'When I arrived, the class **had** already **started**.\nI was tired because I **hadn\'t slept** well.\nShe **had** never **seen** the sea before.',
        ojo: 'Si cuentas los hechos en orden con then, no hace falta: *I finished and then I left.*',
        ejemplos: ['When I arrived, the class had already started.', "I was tired because I hadn't slept well."],
      },
    ],
    ejemplo: {
      enunciado: 'Cuenta: "De niño vivía en Puno. Cuando llegué a Lima, nunca había visto el mar."',
      pasos: ['Costumbre o estado de antes → **I used to live** in Puno.', 'Antes de llegar → **had never seen**.', 'Acción principal en pasado simple → **arrived**.'],
      resultado: 'When I was a child, I **used to live** in Puno. When I **arrived** in Lima, I **had never seen** the sea.',
      porque: 'used to para lo que ya no pasa; had + participio para lo anterior a otro pasado.',
    },
    prueba: `
C: I ___ have a dog when I was a child. | use to ~ *used to ~ am used to | Costumbre pasada → used to.
C: Did she ___ work here? | used to ~ *use to ~ uses to | Pregunta → use to.
C: When we got to the cinema, the movie ___. | *had started ~ has started ~ starts | Antes de got → had started.
F: My grandfather ___ (use to / fish) every Sunday. | used to fish | used to + verbo base.
F: I didn't know her because we ___ (never / meet) before. | had never met | had + never + participio.
F: There ___ to be a park here. | used | There used to be.
E: I use to live in Puno when I was young. | I used to live in Puno when I was young. | Pasado → used to.
E: Did you used to play tennis? | Did you use to play tennis? | Después de did → use to.
E: When I arrived, she has gone. | When I arrived, she had gone. | Antes de arrived → had gone.
T: Escribe con used to | I lived in Cusco before. Now I live in Lima. | I used to live in Cusco. | used to + verbo base.
T: Une con pasado perfecto | The bus left. Then I got to the stop. (When I got to the stop, …) | When I got to the stop, the bus had left. ~ When I got to the stop, the bus had already left. | Lo primero → had + participio.
C: She ___ eat meat, but now she's vegetarian. | *used to ~ uses to ~ is used to | Ya no → used to.
`,
  },
  {
    id: 'g27',
    porque:
      'Con los condicionales planeas (*If it rains, we\'ll stay home*), explicas reglas (*If you heat ice, it melts*), das consejos (*If I were you, I would rest*) e imaginas (*What would you do if you won the lottery?*). Son preguntas típicas de un examen oral B1.',
    antes: [
      'Usar el condicional 0 para cosas que siempre pasan.',
      'Usar el condicional 1 para planes y consecuencias posibles.',
      'Usar el condicional 2 para situaciones imaginarias y consejos (If I were you).',
      'Usar unless = if … not.',
    ],
    pista: 'Después de if nunca va will ni would. ¿Real o posible? → if + presente, will. ¿Imaginario? → if + pasado, would.',
    fichas: [
      {
        grupo: 'Condicional 0 y 1',
        titulo: 'Real y posible',
        resumen: 'If + presente → presente (siempre) o will (futuro posible).',
        para: 'Explicar reglas, planear y advertir.',
        estructura: 'If you heat ice, it **melts**. (siempre)\nIf it **rains** tomorrow, we**\'ll stay** home. (posible)\nYou won\'t pass **unless** you study.',
        ojo: '*If it will rain* ✗ → *If it rains* ✓.',
        ejemplos: ['If it rains, we will stay home.', "I won't go unless you come with me."],
      },
      {
        grupo: 'Condicional 2',
        titulo: 'Imaginario: if + pasado, would',
        resumen: 'Situaciones que no son reales o son poco probables.',
        para: 'Imaginar y dar consejos.',
        estructura: 'If I **had** more money, I **would travel**.\nIf I **were** you, I**\'d rest**.\nWhat **would** you **do** if you **won** the lottery?',
        ojo: 'Con if se usa *were* para todos: *If I were you, If she were here*.',
        ejemplos: ['If I had more time, I would travel.', 'What would you do if you won the lottery?'],
      },
    ],
    ejemplo: {
      enunciado: 'Responde: "What would you do if you had a year off?" y agrega un plan real para este verano.',
      pasos: ['Imaginario → **If I had** a year off, **I would travel** around South America.', 'Plan posible → **If I save** enough money, **I\'ll go** to Cusco.', 'Sin will ni would después de if.'],
      resultado: "If I **had** a year off, I **would travel** around South America. This summer, if I **save** enough money, I**'ll go** to Cusco.",
      porque: 'Condicional 2 para lo imaginario y condicional 1 para el plan posible.',
    },
    prueba: `
C: If you ___ late again, the teacher will be angry. | will be ~ *are ~ were | Condicional 1 → if + presente.
C: If I had a garden, I ___ grow tomatoes. | will ~ *would ~ am | Condicional 2 → would.
C: If you mix blue and yellow, you ___ green. | *get ~ would got ~ will got | Condicional 0 → presente.
F: If I ___ (be) you, I would call her. | were | If I were you.
F: If it ___ (not / rain), we'll have a picnic. | doesn't rain ~ does not rain | Condicional 1 → if + presente.
F: What ___ you do if you saw a ghost? | would | Condicional 2 → would.
E: If I will see him, I will tell him. | If I see him, I will tell him. ~ If I see him, I'll tell him. | Sin will después de if.
E: If I had a car, I will drive you. | If I had a car, I would drive you. ~ If I had a car, I'd drive you. | Condicional 2 → would.
E: If I was you, I would study. | If I were you, I would study. ~ If I were you, I'd study. | If I were you.
T: Escribe con el condicional 2 | I don't speak French, so I can't work in Paris. (could) | If I spoke French, I could work in Paris. | if + pasado, could.
T: Escribe con unless | If you don't hurry, we'll be late. | Unless you hurry, we'll be late. ~ Unless you hurry, we will be late. ~ We'll be late unless you hurry. ~ We will be late unless you hurry. | unless = if … not.
C: I'll call you if I ___ time. | *have ~ will have ~ had | Condicional 1 → presente.
`,
  },
  {
    id: 'g28',
    porque:
      'Las oraciones relativas te permiten describir y definir sin hacer frases cortas sueltas: *The woman who lives next door is a doctor. That\'s the restaurant where we met.* También te sirven cuando no sabes una palabra: *It\'s a thing which you use to open cans.*',
    antes: [
      'Usar who para personas y which para cosas.',
      'Usar that en lugar de who o which.',
      'Usar where para lugares y whose para posesión.',
      'Definir palabras con a person who / a thing which.',
    ],
    pista: 'Persona → who. Cosa → which / that. Lugar → where. De quien → whose. No repitas el pronombre (the man who he…).',
    fichas: [
      {
        grupo: 'who, which, that',
        titulo: 'Personas y cosas',
        resumen: 'who = personas; which = cosas; that = las dos.',
        para: 'Describir y definir.',
        estructura: 'The woman **who** lives next door is a nurse.\nThe phone **which** I bought is great.\nThe bus **that** goes to the airport leaves at 6.',
        ojo: 'Si el relativo es objeto, se puede omitir: *The phone (that) I bought*.',
        ejemplos: ['The woman who lives next door is a doctor.', 'The phone that I lost was new.'],
      },
      {
        grupo: 'where y whose',
        titulo: 'Lugares y posesión',
        resumen: 'where = donde; whose = cuyo, de quien.',
        para: 'Hablar de lugares importantes y de personas.',
        estructura: 'This is the restaurant **where** we met.\nThat\'s the boy **whose** dog bit me.\nA teacher is **someone who** helps people learn.',
        ojo: 'Con where no repitas there ni in it: *the house where I live* (no "where I live in it").',
        ejemplos: ['That is the restaurant where we met.', 'I have a friend whose father is a pilot.'],
      },
    ],
    ejemplo: {
      enunciado: 'No recuerdas la palabra "abrelatas". Descríbela, y luego presenta a tu vecina, que es enfermera.',
      pasos: ['Cosa → **It\'s a thing which** you use to open cans.', 'Persona → **my neighbor, who** is a nurse.', 'Sin repetir el pronombre.'],
      resultado: "It's **a thing which** you use to open cans. And this is the woman **who** lives next door. She's a nurse.",
      porque: 'which para cosas, who para personas: te salvan cuando te falta una palabra.',
    },
    prueba: `
C: The man ___ sold me the car was very friendly. | which ~ *who ~ where | Persona → who.
C: I like songs ___ make me dance. | who ~ *that ~ where | Cosa → that.
C: This is the café ___ I study every afternoon. | which ~ *where ~ who | Lugar → where.
F: She's the woman ___ son is my best friend. | whose | De quien → whose.
F: A chef is a person ___ cooks in a restaurant. | who ~ that | Persona → who.
F: The movie ___ we saw was too long. | which ~ that | Cosa → which / that.
E: The girl which won the race is my cousin. | The girl who won the race is my cousin. ~ The girl that won the race is my cousin. | Persona → who.
E: That's the park which we play soccer. | That's the park where we play soccer. ~ That is the park where we play soccer. | Lugar → where.
E: The teacher who she helped me is great. | The teacher who helped me is great. | No repitas el pronombre.
T: Une con who | I have a cousin. She lives in Spain. | I have a cousin who lives in Spain. ~ I have a cousin that lives in Spain. | Persona → who.
T: Une con where | This is the hospital. I was born there. | This is the hospital where I was born. | Lugar → where.
C: The jacket ___ I bought was on sale. | who ~ *which ~ whose | Cosa → which.
`,
  },
  {
    id: 'g29',
    porque:
      'La pasiva aparece en avisos, noticias y explicaciones: *Breakfast is served from 7. The bridge was built in 1990. English is spoken here.* La usas cuando importa lo que pasó, no quién lo hizo.',
    antes: [
      'Formar la pasiva en presente: am / is / are + participio.',
      'Formar la pasiva en pasado: was / were + participio.',
      'Agregar by cuando importa quién lo hizo.',
      'Preguntar y negar en pasiva.',
    ],
    pista: 'be (en el tiempo que corresponda) + participio. Presente → is / are; pasado → was / were. Quién lo hizo → by.',
    fichas: [
      {
        grupo: 'Presente',
        titulo: 'is / are + participio',
        resumen: 'Hechos generales y avisos.',
        para: 'Entender carteles, avisos y descripciones.',
        estructura: 'English **is spoken** here.\nThese phones **are made** in China.\nBreakfast **is served** from 7 to 10.\nCredit cards **are accepted**.',
        ojo: 'El participio de los irregulares: speak → spoken, make → made, build → built, steal → stolen.',
        ejemplos: ['English is spoken all over the world.', 'These cars are made in Japan.'],
      },
      {
        grupo: 'Pasado',
        titulo: 'was / were + participio',
        resumen: 'Lo que pasó, sin importar quién lo hizo.',
        para: 'Contar noticias e historia.',
        estructura: 'The bridge **was built** in 1990.\nMy bike **was stolen** last night.\nThe book **was written by** Vargas Llosa.\n**When was** it **built**?',
        ojo: 'by solo si importa quién: *My bike was stolen* (no sabes quién).',
        ejemplos: ['The bridge was built in 1990.', 'The book was written by a Peruvian author.'],
      },
    ],
    ejemplo: {
      enunciado: 'Explica a un turista: "El ceviche se prepara con pescado crudo. Machu Picchu fue construido en el siglo XV."',
      pasos: ['Hecho general → **is made** with raw fish.', 'Pasado → **was built** in the 15th century.', 'No importa quién → sin by.'],
      resultado: 'Ceviche **is made** with raw fish. Machu Picchu **was built** in the 15th century.',
      porque: 'Pasiva en presente para lo general y en pasado para la historia.',
    },
    prueba: `
C: Rice ___ in many parts of Asia. | grows it ~ *is grown ~ is grow | Pasiva → is grown.
C: The pictures ___ by a famous artist. | was painted ~ *were painted ~ painted | Plural pasado → were.
C: My wallet ___ on the bus. | stole ~ *was stolen ~ is stealing | Pasiva pasado.
F: Portuguese ___ (speak) in Brazil. | is spoken | Pasiva presente.
F: The house ___ (sell) last month. | was sold | Pasado → was sold.
F: These T-shirts ___ (make) in Peru. | are made | Plural presente.
E: The museum was build in 1920. | The museum was built in 1920. | Participio: built.
E: The windows is cleaned every day. | The windows are cleaned every day. | Plural → are.
E: This song was sung from a famous singer. | This song was sung by a famous singer. | Quién → by.
T: Escribe en pasiva | Someone broke the window. | The window was broken. | was + participio.
T: Haz la pregunta en pasiva | The castle was built in 1500. (When…?) | When was the castle built? | When + was + sujeto + participio.
C: In this hotel, dinner ___ at 8 p.m. | *is served ~ serves ~ is serve | Pasiva presente.
`,
  },
  {
    id: 'g30',
    porque:
      'Muchos errores de nivel intermedio vienen de esto: *I enjoy to read* ✗, *I want going* ✗. Saber qué verbos llevan -ing y cuáles to te hace sonar mucho más natural al hablar de gustos, planes y decisiones.',
    antes: [
      'Usar -ing después de enjoy, finish, mind, avoid, stop, keep, suggest.',
      'Usar to después de want, need, decide, hope, plan, promise, learn, would like.',
      'Usar -ing después de preposiciones (in, at, for, of).',
      'Saber que like, love y start aceptan las dos formas.',
    ],
    pista: 'Gustos y acciones en curso (enjoy, finish, mind) → -ing. Intenciones y decisiones (want, decide, plan) → to. Después de preposición → siempre -ing.',
    fichas: [
      {
        grupo: '-ing',
        titulo: 'enjoy doing',
        resumen: 'enjoy, finish, mind, avoid, stop, keep, suggest, miss + -ing.',
        para: 'Hablar de gustos y hábitos.',
        estructura: 'I **enjoy cooking**.\nDo you **mind waiting**?\nShe **stopped smoking**.\nThanks **for helping** me. · I\'m good **at drawing**.',
        ojo: 'Después de una preposición nunca va el verbo base: *interested in learning* ✓.',
        ejemplos: ['I enjoy cooking for my friends.', 'Thanks for helping me with my homework.'],
      },
      {
        grupo: 'to',
        titulo: 'want to do',
        resumen: 'want, need, decide, hope, plan, promise, learn, would like + to.',
        para: 'Hablar de planes, deseos y decisiones.',
        estructura: 'I **want to travel**.\nWe **decided to stay**.\nI\'m **learning to drive**.\nI**\'d like to** visit Japan.',
        ojo: 'like / love / hate / start aceptan las dos: *I like swimming* = *I like to swim*.',
        ejemplos: ['We decided to stay at home.', 'I want to learn to drive.'],
      },
    ],
    ejemplo: {
      enunciado: 'Cuenta: "Me gusta mucho cocinar y quiero aprender a hacer pan. Gracias por invitarme."',
      pasos: ['enjoy → **cooking**.', 'want / learn → **to learn to make**.', 'for (preposición) → **inviting**.'],
      resultado: 'I really **enjoy cooking**, and I **want to learn to make** bread. Thanks **for inviting** me!',
      porque: 'enjoy y las preposiciones llevan -ing; want y learn llevan to.',
    },
    prueba: `
C: I can't stand ___ in long lines. | to waiting ~ *waiting ~ wait | stand + -ing.
C: She promised ___ me with my project. | helping ~ *to help ~ help | promise + to.
C: I'm thinking about ___ a new phone. | buy ~ *buying ~ to buy | about + -ing.
F: Do you enjoy ___ (dance)? | dancing | enjoy + -ing.
F: We hope ___ (visit) you next year. | to visit | hope + to.
F: He's afraid of ___ (fly). | flying | of + -ing.
E: I want learning French. | I want to learn French. | want + to.
E: She finished to cook at eight. | She finished cooking at eight. | finish + -ing.
E: I'm good at play chess. | I'm good at playing chess. ~ I am good at playing chess. | at + -ing.
T: Escribe con avoid | I don't eat fried food because it's unhealthy. (try to avoid) | I try to avoid eating fried food. | avoid + -ing.
T: Escribe con need | It's necessary for me to study tonight. | I need to study tonight. | need + to.
C: Would you like ___ to the cinema? | going ~ *to go ~ go | would like + to.
`,
  },
  {
    id: 'g31',
    porque:
      'En la vida real hablamos mucho de lo que *quizás* pasa o *seguro* pasa: *It might rain. She must be tired. That can\'t be true!* Con estos modales opinas y sacas conclusiones como un hablante natural.',
    antes: [
      'Expresar posibilidad con might, may y could.',
      'Sacar conclusiones seguras con must.',
      'Decir que algo es imposible con can\'t.',
      'Usar might not / may not para "quizás no".',
    ],
    pista: '¿Quizás? → might / may / could. ¿Seguro que sí (tienes pruebas)? → must. ¿Seguro que no? → can\'t. Siempre + verbo base, sin to.',
    fichas: [
      {
        grupo: 'Posibilidad',
        titulo: 'might, may, could',
        resumen: 'Quizás, tal vez.',
        para: 'Hablar de lo que no es seguro.',
        estructura: 'It **might** rain later.\nI **may not** go to the party.\nShe **could** be at the gym.',
        ojo: 'Para "quizás no" usa *might not / may not*, no *couldn\'t*.',
        ejemplos: ['It might rain this afternoon.', 'I may not go to the party.'],
      },
      {
        grupo: 'Deducción',
        titulo: 'must y can\'t',
        resumen: 'must = seguro que sí; can\'t = seguro que no.',
        para: 'Sacar conclusiones con lo que ves.',
        estructura: 'The lights are on. They **must be** at home.\nHe just ate. He **can\'t be** hungry.\nYou **must be** tired after that trip.',
        ojo: 'Aquí *must* no es obligación: es una conclusión.',
        ejemplos: ['She must be at home now.', "He can't be hungry. He just ate."],
      },
    ],
    ejemplo: {
      enunciado: 'Tu amigo no contesta el teléfono. Di que quizás está durmiendo, que no puede estar en el trabajo (es domingo) y que seguro está cansado.',
      pasos: ['Quizás → **He might be** asleep.', 'Imposible → **He can\'t be** at work.', 'Conclusión segura → **He must be** tired.'],
      resultado: "He **might be** asleep. He **can't be** at work because it's Sunday. He **must be** tired.",
      porque: 'might para lo posible, can\'t para lo imposible y must para la conclusión.',
    },
    prueba: `
C: Take a jacket. It ___ get cold tonight. | *might ~ must ~ can't | Posibilidad → might.
C: You've just come back from holiday. You ___ feel relaxed. | can't ~ *must ~ mightn't | Deducción → must.
C: That ___ be your bag. Yours is blue. | must ~ *can't ~ may | Seguro que no → can't.
F: I'm not sure, but she ___ be at the library. | might ~ may ~ could | Posibilidad.
F: They've been running for an hour. They ___ be thirsty. | must | Deducción → must.
F: He ___ be the teacher. He's too young! | can't ~ cannot | Seguro que no.
E: She might to come later. | She might come later. | Sin to.
E: He musts be at home. | He must be at home. | must no cambia.
E: I don't may go. | I may not go. | Negativo → may not.
T: Escribe con might | Maybe we will go to the beach. | We might go to the beach. | Quizás → might.
T: Escribe con can't | I'm sure it isn't true. | It can't be true. ~ It cannot be true. | Seguro que no → can't.
C: Ana ___ be at work. Her car is in the parking lot. | can't ~ *must ~ mustn't | Deducción → must.
`,
  },
  {
    id: 'g32',
    porque:
      'Todo el tiempo contamos lo que otros dijeron: *She told me she was tired. The doctor said I should rest. He asked me where I lived.* En el examen oral te pueden pedir que cuentes una conversación.',
    antes: [
      'Contar lo que alguien dijo con said y told.',
      'Pasar los verbos un paso al pasado (am → was, will → would, can → could).',
      'Contar preguntas con asked + if / wh-word.',
      'Contar órdenes y pedidos con told / asked + persona + to.',
    ],
    pista: 'say + lo dicho; tell + persona. El verbo va un paso al pasado. En preguntas indirectas no hay do / did y el orden es de afirmación.',
    fichas: [
      {
        grupo: 'Afirmaciones',
        titulo: 'said / told',
        resumen: 'El verbo da un paso atrás en el tiempo.',
        para: 'Contar lo que dijo alguien.',
        estructura: '"I am tired." → She **said** (that) she **was** tired.\n"I will call you." → He **told me** he **would** call.\n"I can help." → She said she **could** help.',
        ojo: '*She said me* ✗ → *She told me* ✓ o *She said* ✓.',
        ejemplos: ['She said that she was tired.', 'He told me he would call later.'],
      },
      {
        grupo: 'Preguntas y órdenes',
        titulo: 'asked if / where…; told me to',
        resumen: 'Preguntas sin do; órdenes con to.',
        para: 'Contar preguntas, pedidos e instrucciones.',
        estructura: '"Where do you live?" → He asked me **where I lived**.\n"Are you OK?" → She asked **if I was** OK.\n"Sit down." → The doctor told me **to sit** down.\n"Don\'t be late." → She told us **not to be** late.',
        ojo: 'En la pregunta indirecta el sujeto va antes del verbo: *where I lived* (no "where did I live").',
        ejemplos: ['She asked me where I lived.', 'My mom told me to clean my room.'],
      },
    ],
    ejemplo: {
      enunciado: 'Cuenta tu visita al médico: te preguntó si tenías fiebre, te dijo que descansaras y dijo que te sentirías mejor pronto.',
      pasos: ['Pregunta sí/no → **asked me if I had** a fever.', 'Orden → **told me to rest**.', 'will → **would** feel better.'],
      resultado: 'The doctor **asked me if I had** a fever. She **told me to rest** and **said** I **would** feel better soon.',
      porque: 'asked if para preguntas, told + to para órdenes y said + pasado para afirmaciones.',
    },
    prueba: `
C: "I'm cold." → She said she ___ cold. | is ~ *was ~ be | am → was.
C: "I will be there." → He said he ___ be there. | will ~ *would ~ was | will → would.
C: She ___ us the story. | said ~ *told ~ asked | told + persona.
F: "I work in a bank." → He said he ___ in a bank. | worked | work → worked.
F: "Can you help me?" → She asked me ___ I could help her. | if ~ whether | Sí/no → if.
F: "Turn off your phones." → The teacher told us ___ turn off our phones. | to | told + persona + to.
E: He said me that he was sick. | He told me that he was sick. ~ He told me he was sick. ~ He said that he was sick. | said no lleva persona.
E: She asked me what was my name. | She asked me what my name was. | Orden de afirmación.
E: They told us don't run. | They told us not to run. | Orden negativa → not to.
T: Pasa a estilo indirecto (She said…) | "I don't like horror movies." | She said she didn't like horror movies. ~ She said that she didn't like horror movies. | don't → didn't.
T: Pasa a estilo indirecto (He asked me…) | "How old are you?" | He asked me how old I was. | Orden de afirmación + pasado.
C: "Do you speak English?" → He asked me ___ I spoke English. | that ~ *if ~ do | Sí/no → if.
`,
  },
  {
    id: 'g33',
    porque:
      'En B1 se espera que hables y escribas textos conectados, no oraciones sueltas. Los conectores (because, so, although, however) muestran causa, resultado y contraste, y son lo primero que se nota en una buena respuesta oral o escrita.',
    antes: [
      'Dar causas con because y because of.',
      'Dar resultados con so.',
      'Contrastar con but, although y however.',
      'Ordenar pasos con first, then, after that, finally.',
    ],
    pista: 'Causa → because (+ oración) / because of (+ sustantivo). Resultado → so. Contraste: but en medio, although al inicio o en medio, However al inicio de una oración nueva con coma.',
    fichas: [
      {
        grupo: 'Causa y resultado',
        titulo: 'because, because of, so',
        resumen: 'Por qué pasó y qué pasó después.',
        para: 'Explicar decisiones y problemas.',
        estructura: 'I stayed home **because** it was raining.\nThe game was canceled **because of** the rain.\nIt was raining, **so** I stayed home.',
        ojo: 'No uses because y so en la misma oración.',
        ejemplos: ['I stayed home because it was raining.', 'It was raining, so I stayed home.'],
      },
      {
        grupo: 'Contraste',
        titulo: 'but, although, however',
        resumen: 'Tres formas de decir "pero / aunque / sin embargo".',
        para: 'Dar opiniones equilibradas.',
        estructura: 'It was cold, **but** we went out.\n**Although** it was cold, we went out.\nIt was cold. **However**, we went out.',
        ojo: '*Although … but* ✗: usa solo uno.',
        ejemplos: ['Although it was cold, we went to the beach.', 'The hotel was old. However, it was clean.'],
      },
      {
        grupo: 'Secuencia',
        titulo: 'first, then, after that, finally',
        resumen: 'Para ordenar pasos o una historia.',
        para: 'Dar instrucciones o contar una historia en orden.',
        estructura: '**First**, wash the rice. **Then**, put it in the pot.\n**After that**, add water. **Finally**, cook it for 20 minutes.\n**While** I was cooking, my brother set the table.',
        ojo: 'Pon coma después de first, then, after that y finally al inicio.',
        ejemplos: ["I won't go unless you come with me."],
      },
    ],
    ejemplo: {
      enunciado: 'Da tu opinión: "Lima es grande y cara; sin embargo, tiene la mejor comida, así que me encanta vivir aquí."',
      pasos: ['Contraste en oración nueva → **However,**', 'Resultado → **so**.', 'Opción con although: **Although** it\'s big and expensive, …'],
      resultado: "Lima is big and expensive. **However**, it has the best food, **so** I love living here.",
      porque: 'However contrasta con lo anterior y so introduce la conclusión.',
    },
    prueba: `
C: I couldn't sleep ___ the noise. | because ~ *because of ~ so | Sustantivo → because of.
C: She was tired, ___ she went to bed early. | because ~ *so ~ although | Resultado → so.
C: ___ he is very young, he speaks three languages. | However ~ *Although ~ So | Contraste → Although.
F: We missed the bus, ___ we took a taxi. | so | Resultado → so.
F: The test was hard. ___, I passed. | however | Contraste en oración nueva.
F: You can't come in ___ you have a ticket. | unless | A menos que → unless.
E: Although it was sunny, but it was cold. | Although it was sunny, it was cold. ~ It was sunny, but it was cold. | Solo un conector de contraste.
E: I was late because the traffic. | I was late because of the traffic. | Sustantivo → because of.
E: Because it was late so we left. | Because it was late, we left. ~ It was late, so we left. | No uses because y so juntos.
T: Une con although | He was sick. He went to school. | Although he was sick, he went to school. ~ He went to school although he was sick. | although + contraste.
T: Une con so | I was thirsty. I drank some water. | I was thirsty, so I drank some water. | so + resultado.
C: I like the city. ___, I prefer the country. | So ~ *However ~ Because | Contraste → However.
`,
  },
]
