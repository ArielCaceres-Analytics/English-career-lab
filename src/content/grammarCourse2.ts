// Módulo Grammar · contenido de estudio de cada tema (temas 8 a 14). Formato: ver grammarCourse1.ts
import type { GrammarCourse } from '../types'

export const grammarCourse2: GrammarCourse[] = [
  {
    id: 'g08',
    porque:
      'In, on y at aparecen en cada reunión y cada correo: *The meeting is on Monday at 10, the file is in the shared folder*. Si los confundes, la otra persona puede ir al lugar o a la hora equivocada.',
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
        para: 'Poner fechas y horas en reuniones y entregas.',
        estructura: '**at** + hora: at 9 a.m., at noon, at night\n**on** + día o fecha: on Monday, on March 5th\n**in** + mes, año, estación, parte del día: in May, in 2026, in the morning',
        ojo: '*in the morning* pero *at night*. Y *on Monday morning* (día + parte del día → on).',
        ejemplos: ['The deadline is on Friday.', 'We start at 8:30.', 'I joined the company in 2024.'],
      },
      {
        grupo: 'Lugar',
        titulo: 'At, on, in con lugares',
        resumen: 'Dentro, sobre una superficie o en un punto.',
        para: 'Decir dónde está un archivo, un dato o una persona.',
        estructura: '**in** = dentro: in the file, in the folder, in Lima, in the meeting room\n**on** = sobre / en una página o pantalla: on the desk, on page 2, on the screen, on the website\n**at** = punto o lugar de actividad: at work, at home, at the office',
        ojo: 'Los datos están *in* una tabla o columna, pero *on* una página o diapositiva.',
        ejemplos: ['The number is on slide 4.', 'She is at work.', 'The data is in column B.'],
      },
      {
        grupo: 'Lugar',
        titulo: 'Otras preposiciones de lugar',
        resumen: 'Para ubicar algo respecto a otra cosa.',
        para: 'Explicar dónde está un botón o un gráfico.',
        estructura: '**next to** = al lado de · **between** = entre · **under** = debajo de · **in front of** = delante de',
        ojo: '*in front of* es delante de, no "enfrente" del otro lado de la calle (eso es *across from*).',
        ejemplos: ['The filter is next to the chart.', 'The total is between the two tables.'],
      },
    ],
    ejemplo: {
      enunciado: 'Completa: "The demo is ___ Thursday ___ 3 p.m. ___ the meeting room."',
      pasos: ['Thursday es un día → **on**.', '3 p.m. es una hora exacta → **at**.', 'La sala es un espacio cerrado → **in**.'],
      resultado: 'The demo is **on** Thursday **at** 3 p.m. **in** the meeting room.',
      porque: 'Día → on, hora → at, dentro de un lugar → in.',
    },
    prueba: `
C: The call is ___ 4 p.m. | *at ~ on ~ in | Hora exacta → at.
C: My birthday is ___ June. | at ~ on ~ *in | Mes → in.
C: The chart is ___ page 3. | at ~ *on ~ in | Página → on.
C: I work ___ home on Fridays. | *at ~ on ~ in | at home.
F: We have a meeting ___ Monday. | on | Día → on.
F: The file is ___ the shared folder. | in | Dentro de una carpeta → in.
F: I usually study ___ night. | at | Expresión fija: at night.
E: The report is due in Friday. | The report is due on Friday | Día → on.
E: I was born on 1995. | I was born in 1995 | Año → in.
E: She is in work now. | She is at work now | Expresión fija: at work.
T: Traduce con la preposición correcta | El botón está al lado del gráfico. | The button is next to the chart | al lado de = next to.
C: The total is ___ the two columns. | *between ~ under ~ on | Entre dos cosas → between.
`,
  },
  {
    id: 'g09',
    porque:
      'Data, information y feedback son incontables en inglés, y los hispanohablantes suelen decir *informations* o *advices*. Para hablar de datos con naturalidad necesitas some, any, much y many.',
    antes: [
      'Distinguir contables e incontables (data, information, advice, software, feedback).',
      'Usar some en afirmativo y any en negativo y preguntas.',
      'Usar many con contables y much con incontables.',
      'Preguntar How many…? / How much…?',
    ],
    pista: '¿Se puede contar con números (1 file, 2 files)? Contable → many. ¿No lleva plural (data, time, money)? Incontable → much.',
    fichas: [
      {
        grupo: 'Los dos tipos',
        titulo: 'Contables e incontables',
        resumen: 'Los incontables no llevan plural ni a/an.',
        para: 'Evitar errores como "informations" o "a feedback".',
        estructura: 'Contables: a file, two files · a client, many clients\nIncontables: **information, data, advice, money, software, feedback, work, time, coffee**',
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
        ejemplos: ['There are some errors.', 'Are there any nulls?'],
      },
      {
        grupo: 'Cantidades',
        titulo: 'Much, many y a lot of',
        resumen: 'Many con contables, much con incontables, a lot of con ambos.',
        para: 'Preguntar y decir cuánto hay.',
        estructura: '**How many** files? (contable)\n**How much** time? (incontable)\n**a lot of** data / a lot of errors (ambos)',
        ojo: '*much* se usa sobre todo en negativo y pregunta. En afirmativo suena mejor *a lot of*.',
        ejemplos: ['We don\'t have much time.', 'How many rows are there?'],
      },
    ],
    ejemplo: {
      enunciado: 'Pregunta cuánta información y cuántos archivos hay, y responde que no hay archivos.',
      pasos: ['"information" es incontable → **How much**.', '"files" es contable → **How many**.', 'Negativo → **any**: There aren\'t any files.'],
      resultado: '**How much** information is there and **how many** files? — There aren\'t **any** files.',
      porque: 'Much/many depende de si se puede contar; any va en el negativo.',
    },
    prueba: `
C: How ___ rows does the table have? | *many ~ much ~ lot | Rows se cuentan → many.
C: How ___ time do we have? | many ~ *much ~ lot | Time es incontable → much.
C: I don't have ___ questions. | some ~ *any ~ many of | Negativo → any.
C: Can I give you some ___? | advices ~ *advice ~ an advice | Advice es incontable.
F: There is ___ new data in the system. (algo de) | some | Afirmativo → some.
F: Are there ___ duplicates? | any | Pregunta → any.
F: We have a ___ of work this week. | lot | a lot of = mucho.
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
      'En el trabajo siempre te preguntan *What are you working on?* Con el presente continuo explicas lo que haces ahora o esta semana, y lo distingues de tu rutina (presente simple).',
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
        estructura: 'I **am working** on a report.\nShe **is cleaning** the data.\nThey **aren\'t using** Excel. · **Are** you **working** today?',
        ojo: 'No olvides el to be: *I working* es incorrecto.',
        ejemplos: ['I\'m analyzing the survey.', 'Is the script running?'],
      },
      {
        grupo: 'La forma',
        titulo: 'Ortografía del -ing',
        resumen: 'Tres reglas cubren casi todo.',
        para: 'Escribir bien los verbos en -ing.',
        estructura: 'work → working\nmake → mak**ing** (quita la e)\nrun → run**ning**, stop → stop**ping** (dobla la consonante)\nlie → l**ying**',
        ojo: 'Solo se dobla en verbos cortos que terminan en consonante-vocal-consonante.',
        ejemplos: ['She\'s writing the summary.', 'We\'re planning the next sprint.'],
      },
      {
        grupo: 'Elegir el tiempo',
        titulo: 'Continuo vs. simple',
        resumen: 'Ahora o temporal → continuo; rutina o hecho → simple.',
        para: 'Diferenciar tu proyecto actual de tu trabajo habitual.',
        estructura: 'I **work** with sales data every day. (rutina)\nThis week I**\'m working** on a churn model. (temporal)\nVerbos de estado sin -ing: **know, like, want, need, understand, believe**',
        ojo: '*I need help* (no "I\'m needing help").',
        ejemplos: ['She usually works from home, but today she\'s working at the office.'],
      },
    ],
    ejemplo: {
      enunciado: 'Responde a "What are you working on?": normalmente haces reportes de ventas, pero esta semana limpias datos de clientes.',
      pasos: ['Rutina ("normalmente") → presente simple: I **usually make**.', 'Temporal ("esta semana") → continuo: I**\'m cleaning**.', 'Une las dos ideas con but.'],
      resultado: 'I usually **make** sales reports, but this week I**\'m cleaning** customer data.',
      porque: 'La palabra clave (usually / this week) decide el tiempo.',
    },
    prueba: `
C: Look! The server ___. | *is restarting ~ restarts ~ restart | "Look!" = ahora → continuo.
C: I ___ SQL every day. | *use ~ am using ~ using | Every day = rutina → simple.
C: She ___ the answer. | is knowing ~ *knows ~ know | Know no va en -ing.
F: They ___ (work) on a new dashboard this week. | are working ~ 're working | This week → continuo.
F: Write the -ing form: run → ___ | running | Se dobla la n.
F: Write the -ing form: make → ___ | making | Se quita la e.
E: I working on the report now. | I am working on the report now ~ I'm working on the report now | Falta am.
E: I'm needing more time. | I need more time | Need no va en -ing.
E: He is study English right now. | He is studying English right now ~ He's studying English right now | Después de is, verbo + ing.
T: Haz la pregunta | You are using the new version. | Are you using the new version? ~ Are you using the new version | Are va antes del sujeto.
T: Cambia a "right now" | She writes emails. | She is writing emails right now ~ She's writing emails right now | Ahora → is + writing.
C: What ___ at the moment? | *are you doing ~ do you do ~ you are doing | At the moment → continuo, pregunta con are.
`,
  },
  {
    id: 'g11',
    porque:
      'Con can dices qué sabes hacer (*I can write SQL queries*), pides ayuda con cortesía (*Could you share your screen?*) y das instrucciones (*Open the file, don\'t delete the column*). Es básico para entrevistas y reuniones.',
    antes: [
      'Usar can / can\'t + verbo base con cualquier sujeto.',
      'Pedir con cortesía con Can you…? / Could you…?',
      'Dar instrucciones con imperativo (Open…, Don\'t…).',
      'Proponer con Let\'s + verbo.',
    ],
    pista: 'Después de can, could, don\'t y let\'s el verbo va en forma base: sin -s, sin to, sin -ing.',
    fichas: [
      {
        grupo: 'Can',
        titulo: 'Habilidad y posibilidad',
        resumen: 'Can no cambia con el sujeto y va seguido del verbo base.',
        para: 'Decir lo que sabes hacer.',
        estructura: 'I / she / they **can** write SQL.\nNegativo: **can\'t** (cannot) · Pregunta: **Can** you use Python?',
        ojo: 'No digas *she cans* ni *can to speak*.',
        ejemplos: ['I can build dashboards in Power BI.', 'She can\'t come today.'],
      },
      {
        grupo: 'Pedir',
        titulo: 'Can you…? / Could you…?',
        resumen: 'Para pedir algo; could es más formal.',
        para: 'Pedir ayuda en una reunión o un correo.',
        estructura: '**Can you** help me? · **Could you** repeat that, please?\n**Can I** ask a question?',
        ojo: 'Agrega *please* para sonar amable.',
        ejemplos: ['Could you send me the file?', 'Can I share my screen?'],
      },
      {
        grupo: 'Instrucciones',
        titulo: 'Imperativo y Let\'s',
        resumen: 'Verbo base sin sujeto. Don\'t para prohibir, Let\'s para proponer.',
        para: 'Explicar pasos de un proceso.',
        estructura: '**Open** the file. **Check** the totals.\n**Don\'t** delete the column.\n**Let\'s** start the meeting.',
        ojo: 'No se usa "you" en el imperativo: *Open the file* (no "You open the file").',
        ejemplos: ['Click on Refresh.', 'Let\'s review the numbers.'],
      },
    ],
    ejemplo: {
      enunciado: 'Pide con cortesía a un colega que comparta su pantalla y dile que no cierre el reporte.',
      pasos: ['Pedido formal → **Could you** + verbo base: share.', 'Instrucción negativa → **Don\'t** + verbo base: close.', 'Agrega please.'],
      resultado: '**Could you share** your screen, please? **Don\'t close** the report.',
      porque: 'Could you y don\'t van seguidos del verbo en forma base.',
    },
    prueba: `
C: She ___ speak three languages. | *can ~ cans ~ can to | Can no cambia con she.
C: ___ you repeat that, please? | *Could ~ Do ~ Are | Pedido cortés → Could you…?
C: ___ delete the original file. | *Don't ~ Not ~ No | Imperativo negativo → Don't.
F: ___ start the meeting. (Propongamos) | Let's | Proponer → Let's.
F: I ___ (no puedo) open this file. Use the short form. | can't | No puedo = can't.
F: ___ the totals before sending. (revisa) | Check | Imperativo: verbo base.
E: He cans use Python. | He can use Python | Can no lleva -s.
E: I can to write SQL. | I can write SQL | Después de can no va to.
E: You open the file, please. | Open the file, please ~ Open the file please | El imperativo no lleva sujeto.
T: Haz la pregunta | You can help me. | Can you help me? ~ Can you help me | Can va antes del sujeto.
T: Pasa a negativo | We can finish today. | We can't finish today ~ We cannot finish today | can → can't.
C: Let's ___ the data. | *review ~ reviewing ~ to review | Después de let's, verbo base.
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
      'Para hablar de planes y dar consejos en el trabajo: *I\'m going to present the results on Friday, I\'ll send it now, You should check the data first, I\'d like to ask a question.* Es lo que usas para cerrar una reunión.',
    antes: [
      'Usar going to para planes ya decididos.',
      'Usar will para decisiones del momento, promesas y predicciones.',
      'Pedir y ofrecer con would like (to).',
      'Aconsejar con should / shouldn\'t + verbo base.',
    ],
    pista: '¿Ya estaba decidido? → going to. ¿Lo decides ahora o prometes? → will. ¿Es un consejo? → should.',
    fichas: [
      {
        grupo: 'El futuro',
        titulo: 'Going to: planes',
        resumen: 'am/is/are + going to + verbo base.',
        para: 'Contar lo que ya planeaste.',
        estructura: 'I**\'m going to** present the results on Friday.\nThey **aren\'t going to** use Excel.\n**Are** you **going to** join the call?',
        ojo: 'No olvides el to be: *I going to* es incorrecto.',
        ejemplos: ['We\'re going to launch the dashboard next month.'],
      },
      {
        grupo: 'El futuro',
        titulo: 'Will: decisiones, promesas, predicciones',
        resumen: 'Will + verbo base, igual para todos.',
        para: 'Responder en el momento u ofrecer ayuda.',
        estructura: 'I**\'ll** send it now. (decisión ahora)\nI **will** help you. (promesa)\nI think sales **will** grow. (predicción)\nNegativo: **won\'t**',
        ojo: 'Después de will no va to: *I will send* (no "will to send").',
        ejemplos: ['Don\'t worry, I\'ll fix it.', 'It won\'t take long.'],
      },
      {
        grupo: 'Cortesía y consejo',
        titulo: 'Would like y should',
        resumen: 'Would like = quisiera. Should = deberías.',
        para: 'Pedir con educación y recomendar.',
        estructura: 'I**\'d like** a coffee. · I**\'d like to** ask a question. · **Would you like to** join?\nYou **should** check the data first. · We **shouldn\'t** use this file.',
        ojo: '*would like* + **to** + verbo; *should* + verbo sin to.',
        ejemplos: ['You should add a filter.', 'Would you like some help?'],
      },
    ],
    ejemplo: {
      enunciado: 'Cierra una reunión: "Voy a presentar los resultados el viernes (ya está planeado). Te envío el archivo ahora. Deberías revisar la columna Fecha."',
      pasos: ['Plan decidido → **I\'m going to present**.', 'Decisión en el momento → **I\'ll send**.', 'Consejo → **You should check** (sin to).'],
      resultado: '**I\'m going to present** the results on Friday. **I\'ll send** you the file now. You **should check** the Date column.',
      porque: 'Going to para lo planeado, will para lo que decides ahora, should para aconsejar.',
    },
    prueba: `
C: The phone is ringing. — I ___ answer it. | *'ll ~ 'm going to ~ should to | Decisión en el momento → will.
C: We ___ launch the new report next week. It's planned. | *are going to ~ will to ~ should | Plan decidido → going to.
C: You ___ back up your files. | *should ~ should to ~ would | Consejo → should + verbo base.
F: I'd like ___ ask a question. | to | would like + to + verbo.
F: I think it ___ rain tomorrow. | will | Predicción → will.
F: She ___ come to the meeting. (no va a) | isn't going to ~ is not going to ~ 's not going to | Negativo de going to: isn't going to.
E: I will to send the file. | I will send the file ~ I'll send the file | Después de will no va to.
E: You should to check the data. | You should check the data | Después de should no va to.
E: I going to call the client. | I am going to call the client ~ I'm going to call the client | Falta am.
T: Haz la pregunta | You would like some coffee. | Would you like some coffee? ~ Would you like some coffee | Would va antes del sujeto.
T: Pasa a negativo | We will finish today. | We won't finish today ~ We will not finish today | will → won't.
C: ___ you like to join the call? | *Would ~ Will ~ Should | Invitación cortés → Would you like…?
`,
  },
]
