// Módulo Grammar · contenido de estudio de cada tema (temas 1 a 7).
// fichas: teoría ordenada por grupos · antes: lo que debes poder hacer antes de la prueba
// ejemplo: ejemplo resuelto paso a paso · pista: primera pista general del tema
// prueba: banco de la prueba de dominio y la confirmación (formato compacto de src/lib/parse.ts)
import type { GrammarCourse } from '../types'

export const grammarCourse1: GrammarCourse[] = [
  {
    id: 'g01',
    porque:
      'Es el verbo que más vas a usar: para presentarte, decir dónde estás, cómo está un reporte o si algo está listo. En una entrevista de analista lo primero que dices es *I am a data analyst*.',
    antes: [
      'Elegir am, is o are según el sujeto.',
      'Hacer el negativo con not y sus contracciones (isn\'t, aren\'t).',
      'Hacer preguntas cambiando el orden: Are you…? Is it…?',
      'Decir tu edad y tu profesión con to be.',
    ],
    pista: 'Mira el sujeto: I → am · he/she/it (o una cosa en singular) → is · you/we/they (o algo en plural) → are.',
    fichas: [
      {
        grupo: 'La forma',
        titulo: 'Am, is, are',
        resumen: '"To be" es ser o estar, y tiene tres formas en presente.',
        para: 'Decir quién eres, cómo estás, dónde estás o cómo está algo.',
        estructura: 'I **am** (I\'m)\nhe / she / it **is** (he\'s, she\'s, it\'s)\nyou / we / they **are** (you\'re, we\'re, they\'re)',
        ojo: 'Una cosa en singular cuenta como **it** (The report **is**…); varias cosas como **they** (The files **are**…).',
        ejemplos: ['I\'m a data analyst. — Soy analista de datos.', 'The dashboard is ready. — El dashboard está listo.', 'We are in a meeting. — Estamos en una reunión.'],
      },
      {
        grupo: 'La forma',
        titulo: 'Negativo y pregunta',
        resumen: 'Negativo: agrega not. Pregunta: el verbo va antes del sujeto.',
        para: 'Decir que algo no es o no está, y preguntar.',
        estructura: 'Negativo: I\'m **not** · she **isn\'t** · they **aren\'t**\nPregunta: **Are** you ready? · **Is** it correct?\nRespuesta corta: Yes, I am. / No, it isn\'t.',
        ojo: 'En la respuesta corta afirmativa no se contrae: *Yes, I am* (no "Yes, I\'m").',
        ejemplos: ['The data isn\'t clean. — Los datos no están limpios.', 'Is the file in the folder? — ¿Está el archivo en la carpeta?'],
      },
      {
        grupo: 'Usos que cambian respecto al español',
        titulo: 'Edad, profesión y estados',
        resumen: 'En inglés la edad y algunos estados usan to be, no "tener".',
        para: 'Evitar los errores más típicos del hispanohablante.',
        estructura: 'I **am** 28 (years old). — Tengo 28 años.\nI **am** hungry / cold / right. — Tengo hambre / frío / razón.\nShe **is a** data analyst. — Es analista (con a).',
        ojo: 'No digas *I have 28 years*. Y la profesión lleva **a/an**: *I\'m an engineer*.',
        ejemplos: ['I\'m 30 years old.', 'You\'re right, the total is wrong.'],
      },
    ],
    ejemplo: {
      enunciado: 'Completa: "My manager ___ in Lima, but my coworkers ___ in Bogotá."',
      pasos: ['Busca el sujeto de cada parte: "my manager" y "my coworkers".', '"My manager" es una persona = he/she → **is**.', '"My coworkers" es plural = they → **are**.'],
      resultado: 'My manager **is** in Lima, but my coworkers **are** in Bogotá.',
      porque: 'El verbo no depende del significado sino del sujeto: singular → is, plural → are.',
    },
    prueba: `
C: My boss ___ very busy today. | *is ~ are ~ am | "My boss" = he/she → is.
C: The numbers ___ correct. | is ~ *are ~ am | "The numbers" es plural → are.
C: ___ you from Peru? | *Are ~ Is ~ Am | Con "you" la pregunta empieza con Are.
F: I ___ not sure about this result. | am ~ 'm | Con "I" se usa am.
F: ___ the report ready? | Is | "The report" = it → Is.
F: They ___ (not) in the office. Use the short form. | aren't | They are not = they aren't.
E: I have 29 years old. | I am 29 years old ~ I'm 29 years old ~ I am 29 ~ I'm 29 | La edad se dice con to be.
E: She is data analyst. | She is a data analyst ~ She's a data analyst | La profesión lleva "a".
E: The files is in the folder. | The files are in the folder | "The files" es plural → are.
T: Haz la pregunta | It is a big dataset. | Is it a big dataset? | En la pregunta, is va antes del sujeto.
T: Pasa a negativo | We are late. | We are not late ~ We aren't late ~ We're not late | Negativo: are + not.
C: "Are you ready?" — "Yes, ___." | *I am ~ I'm ~ I is | En la respuesta corta afirmativa no se contrae.
`,
  },
  {
    id: 'g02',
    porque:
      'Con pronombres y posesivos dices de quién es cada cosa: *my report*, *her dashboard*, *their data*. En el trabajo hablas todo el tiempo de lo que hizo cada persona y de quién es cada archivo.',
    antes: [
      'Usar el pronombre sujeto correcto (I, you, he, she, it, we, they).',
      'Elegir el posesivo según el dueño (my, your, his, her, its, our, their).',
      'Traducir "su" como his, her, its o their según el caso.',
      'Distinguir its (posesivo) de it\'s (it is).',
    ],
    pista: 'Pregúntate quién es el dueño: un hombre → his · una mujer → her · una cosa → its · varias personas → their.',
    fichas: [
      {
        grupo: 'Las dos listas',
        titulo: 'Pronombres sujeto',
        resumen: 'Dicen quién hace la acción y en inglés casi nunca se omiten.',
        para: 'Empezar cada oración: en inglés el sujeto es obligatorio.',
        estructura: 'I · you · he · she · it · we · they',
        ojo: 'En español dices "Es importante"; en inglés necesitas sujeto: *It is important*.',
        ejemplos: ['She works in finance.', 'It is a big table.', 'They send the report on Mondays.'],
      },
      {
        grupo: 'Las dos listas',
        titulo: 'Posesivos',
        resumen: 'Van antes del sustantivo y dicen de quién es.',
        para: 'Decir de quién es un archivo, un proyecto o un equipo.',
        estructura: '| Sujeto | Posesivo |\n|---|---|\n| I | my |\n| you | your |\n| he | his |\n| she | her |\n| it | its |\n| we | our |\n| they | their |',
        ojo: 'El posesivo no tiene plural: *my files* (no "mys files").',
        ejemplos: ['This is my laptop.', 'Our team is small.', 'Their data is in Excel.'],
      },
      {
        grupo: 'La trampa del español',
        titulo: 'El "su" y el its / it\'s',
        resumen: '"Su" puede ser his, her, its, their o your: depende del dueño.',
        para: 'No confundir de quién es algo.',
        estructura: 'Ana y su jefe → Ana and **her** boss\nCarlos y su equipo → Carlos and **his** team\nLa tabla y sus columnas → the table and **its** columns\n**its** = su (de una cosa) · **it\'s** = it is',
        ojo: '*its* nunca lleva apóstrofo. Si puedes decir "it is", es *it\'s*.',
        ejemplos: ['Maria sent her report.', 'The company changed its logo.', 'It\'s my first day.'],
      },
    ],
    ejemplo: {
      enunciado: 'Traduce: "Lucía presentó su dashboard a sus clientes" (los clientes son de Lucía).',
      pasos: ['El dueño del dashboard es Lucía, una mujer → **her**.', 'El dueño de los clientes también es Lucía → **her** (no their: el dueño es una persona).', 'El posesivo no cambia aunque "clients" sea plural.'],
      resultado: 'Lucía presented **her** dashboard to **her** clients.',
      porque: 'En inglés el posesivo concuerda con el dueño, no con la cosa poseída.',
    },
    prueba: `
C: Pedro is my coworker. ___ desk is next to mine. | *His ~ Her ~ Their | El dueño es Pedro (un hombre) → his.
C: Ana and Luis are analysts. ___ team is in Lima. | His ~ *Their ~ Our | Varios dueños → their.
C: The app is great. ___ interface is simple. | *Its ~ It's ~ His | De una cosa → its (sin apóstrofo).
C: ___ is my new laptop. | It ~ *This ~ Its | Para presentar algo cercano: This is…
F: I love ___ job. (mi) | my | "Mi" = my.
F: We finished ___ project yesterday. (nuestro) | our | "Nuestro" = our.
F: Carla can't find ___ password. | her | Carla es mujer → her.
E: Is important to check the data. | It is important to check the data ~ It's important to check the data | En inglés hace falta el sujeto "it".
E: The company and it's clients. | The company and its clients | Posesivo de una cosa: its, sin apóstrofo.
E: Mario sent her report. (el reporte es de Mario) | Mario sent his report | El dueño es un hombre → his.
T: Cambia a posesivo | the laptop of John | John's laptop ~ his laptop | De quién es: John's / his.
C: You and I = ___ | *we ~ they ~ us | Tú y yo = nosotros → we.
`,
  },
  {
    id: 'g03',
    porque:
      'Sin a/an, plurales y this/that tus oraciones suenan incompletas: *I\'m a data analyst*, *two reports*, *this table*. Son palabras pequeñas que aparecen en casi todas las frases de trabajo.',
    antes: [
      'Elegir a o an según el sonido de la palabra siguiente.',
      'Poner a/an antes de una profesión.',
      'Formar plurales regulares (s, es, ies) y los irregulares frecuentes.',
      'Usar this, that, these y those según distancia y número.',
    ],
    pista: 'Escucha el primer sonido de la palabra siguiente: sonido de vocal → an; de consonante → a. Para this/that: ¿cerca o lejos? ¿uno o varios?',
    fichas: [
      {
        grupo: 'Artículos',
        titulo: 'A / an',
        resumen: 'Significan un, una. Depende del sonido, no de la letra.',
        para: 'Hablar de una cosa cualquiera o decir tu profesión.',
        estructura: '**a** + sonido de consonante: a report, a table, a **u**niversity ("yu")\n**an** + sonido de vocal: an analyst, an email, an **h**our (la h no suena)',
        ojo: 'La profesión siempre lleva artículo: *She\'s an engineer*.',
        ejemplos: ['I have a question.', 'It takes an hour.', 'He is a manager.'],
      },
      {
        grupo: 'Sustantivos',
        titulo: 'Plurales',
        resumen: 'Casi siempre + s, con algunas reglas y algunos irregulares.',
        para: 'Hablar de varias filas, archivos, clientes o personas.',
        estructura: 'file → file**s**\ns, sh, ch, x → **es**: box → boxes, batch → batches\nconsonante + y → **ies**: company → companies (pero key → keys)\nIrregulares: person → **people**, man → men, woman → women, child → children',
        ojo: '*people* ya es plural: *people are* (no "peoples").',
        ejemplos: ['We have three new clients.', 'Two companies use this tool.'],
      },
      {
        grupo: 'Demostrativos',
        titulo: 'This, that, these, those',
        resumen: 'Señalan algo cerca o lejos, singular o plural.',
        para: 'Señalar datos, columnas o gráficos en una presentación.',
        estructura: '| | Cerca | Lejos |\n|---|---|---|\n| Uno | this | that |\n| Varios | these | those |',
        ojo: 'El demostrativo concuerda con el número: *these files*, *that file*.',
        ejemplos: ['This chart shows sales.', 'Those numbers are old.'],
      },
    ],
    ejemplo: {
      enunciado: 'Completa: "I work at ___ university and I need ___ hour to finish ___ (estos) reports."',
      pasos: ['"university" empieza con sonido "yu" (consonante) → **a**.', '"hour" empieza con sonido de vocal (la h no suena) → **an**.', '"reports" es plural y cerca → **these**.'],
      resultado: 'I work at **a** university and I need **an** hour to finish **these** reports.',
      porque: 'A/an depende del sonido; this/these del número y la distancia.',
    },
    prueba: `
C: She is ___ engineer. | a ~ *an ~ — | "engineer" empieza con sonido de vocal → an.
C: I need ___ USB cable. | *a ~ an ~ — | "USB" suena "yu" → a.
C: Look at ___ numbers here on my screen. | this ~ *these ~ that | Plural y cerca → these.
C: Many ___ use Power BI. | *people ~ peoples ~ persons | El plural de person es people.
F: I have two ___ today. (meeting) | meetings | Plural regular: + s.
F: Three ___ sent their data. (company) | companies | Consonante + y → ies.
F: Can you open ___ (esas) files on the server? | those | Plural y lejos → those.
E: He is data scientist. | He is a data scientist ~ He's a data scientist | La profesión lleva a/an.
E: I have three boxs. | I have three boxes | Termina en x → es.
E: This files are new. | These files are new | Plural → these.
T: Pasa a plural | This is a child. | These are children | this → these, child → children.
C: It's ___ honest answer. | a ~ *an ~ — | La h de honest no suena → an.
`,
  },
  {
    id: 'g04',
    porque:
      'El presente simple describe tu rutina y tu trabajo: *I clean data, I build dashboards, my manager reviews them*. Es lo que te preguntan en una entrevista: *What do you do?*',
    antes: [
      'Usar el presente simple para rutinas y hechos.',
      'Agregar -s / -es / -ies con he, she, it.',
      'Usar has en lugar de have con he, she, it.',
      'Describir tu trabajo diario en 3 o 4 oraciones.',
    ],
    pista: '¿El sujeto es he, she, it o una persona/cosa en singular? Entonces el verbo lleva -s.',
    fichas: [
      {
        grupo: 'Cuándo se usa',
        titulo: 'Rutinas y hechos',
        resumen: 'Para lo que haces normalmente o lo que siempre es verdad.',
        para: 'Describir tu trabajo, tus hábitos y cómo funciona algo.',
        estructura: 'I **work** with data.\nThe company **sells** software.\nWe **meet** every Monday.',
        ojo: 'No es para lo que pasa ahora mismo (eso es el presente continuo, tema 10).',
        ejemplos: ['I analyze sales data.', 'Excel saves the file automatically.'],
      },
      {
        grupo: 'La regla de oro',
        titulo: 'He, she, it + -s',
        resumen: 'Con tercera persona singular el verbo lleva -s.',
        para: 'Hablar de tu jefe, de un cliente o de una herramienta.',
        estructura: 'work → work**s** · use → use**s**\nwatch, fix, go, do → watch**es**, fix**es**, go**es**, do**es**\nstudy → stud**ies** (consonante + y) · play → play**s**\nhave → **has**',
        ojo: 'Con I, you, we, they el verbo no cambia: *They analyze*, no "They analyzes".',
        ejemplos: ['She works in marketing.', 'The script fixes the dates.', 'My boss has two teams.'],
      },
    ],
    ejemplo: {
      enunciado: 'Describe la rutina de tu jefa: "(ella) revisar los dashboards y (ella) tener una reunión cada mañana".',
      pasos: ['El sujeto es "she" → tercera persona singular.', 'review → review**s**.', 'have → **has** (irregular).'],
      resultado: 'She **reviews** the dashboards and she **has** a meeting every morning.',
      porque: 'Con she el verbo lleva -s, y have cambia a has.',
    },
    prueba: `
C: My manager ___ the reports on Fridays. | *checks ~ check ~ checking | My manager = he/she → -s.
C: We ___ SQL every day. | *use ~ uses ~ using | Con "we" el verbo no cambia.
C: The tool ___ a lot of features. | have ~ *has ~ haves | Con it, have → has.
F: Luis ___ (study) English at night. | studies | Consonante + y → ies.
F: She ___ (watch) the sales every hour. | watches | Termina en ch → es.
F: The app ___ (fix) the format automatically. | fixes | Termina en x → es.
F: They ___ (work) in the finance team. | work | Con they no hay -s.
E: He work in a bank. | He works in a bank | Con he el verbo lleva -s.
E: My coworkers sends the data. | My coworkers send the data | "My coworkers" es plural: sin -s.
E: She haves a meeting. | She has a meeting | have → has con she.
T: Cambia el sujeto a "Ana" | I go to the office by bus. | Ana goes to the office by bus | go → goes.
C: Which sentence is correct? | *It saves the file. ~ It save the file. ~ It saving the file. | Con it el verbo lleva -s.
`,
  },
  {
    id: 'g05',
    porque:
      'Para preguntar y negar necesitas do y does: *Do you use Python? I don\'t work with Tableau. What does your team do?* Sin esto no puedes tener una conversación de trabajo.',
    antes: [
      'Negar con don\'t / doesn\'t + verbo base.',
      'Preguntar con Do / Does + sujeto + verbo base.',
      'Dar respuestas cortas (Yes, I do. / No, she doesn\'t.).',
      'Hacer preguntas abiertas: Where do you…? What does she…?',
    ],
    pista: 'Con he/she/it usa does y quita la -s del verbo. Con I/you/we/they usa do.',
    fichas: [
      {
        grupo: 'La forma',
        titulo: 'Negativo con don\'t / doesn\'t',
        resumen: 'Auxiliar + not + verbo en forma base.',
        para: 'Decir lo que no haces o no usas.',
        estructura: 'I / you / we / they **don\'t** work\nhe / she / it **doesn\'t** work (sin -s)',
        ojo: 'La -s ya está en *does*: *She doesn\'t work* (no "doesn\'t works").',
        ejemplos: ['I don\'t use Tableau.', 'The file doesn\'t open.'],
      },
      {
        grupo: 'La forma',
        titulo: 'Preguntas de sí o no',
        resumen: 'Do / Does va al inicio, el verbo queda en base.',
        para: 'Confirmar algo en una reunión o una entrevista.',
        estructura: '**Do** you work with SQL? — Yes, I **do**. / No, I **don\'t**.\n**Does** she know Python? — Yes, she **does**. / No, she **doesn\'t**.',
        ojo: 'No uses do con to be: *Are you ready?* (no "Do you are ready?").',
        ejemplos: ['Do they have the data?', 'Does it work?'],
      },
      {
        grupo: 'Más allá del sí o no',
        titulo: 'Preguntas abiertas',
        resumen: 'Palabra de pregunta + do/does + sujeto + verbo.',
        para: 'Pedir información: qué, dónde, cuándo, cómo.',
        estructura: '**What do** you do? — ¿A qué te dedicas?\n**Where does** she work?\n**How do** you clean the data?',
        ojo: 'El orden no cambia: palabra de pregunta, auxiliar, sujeto, verbo.',
        ejemplos: ['What tools do you use?', 'When does the meeting start?'],
      },
    ],
    ejemplo: {
      enunciado: 'Pregunta a un colega si su jefe usa Power BI, y responde que no.',
      pasos: ['"Su jefe" = he → auxiliar **Does**.', 'El verbo vuelve a la forma base: use (no uses).', 'Respuesta corta negativa con he: No, he **doesn\'t**.'],
      resultado: '**Does** your boss **use** Power BI? — No, he **doesn\'t**.',
      porque: 'Con does el verbo pierde la -s; en la respuesta corta se repite el auxiliar.',
    },
    prueba: `
C: ___ your team use Excel? | Do ~ *Does ~ Is | "Your team" = it → Does.
C: I ___ like long meetings. | *don't ~ doesn't ~ not | Con I → don't.
C: She doesn't ___ Python. | *know ~ knows ~ knowing | Después de doesn't, verbo base.
F: ___ they work on Saturdays? | Do | Con they → Do.
F: Where ___ your sister live? | does | Your sister = she → does.
F: "Do you use SQL?" — "Yes, I ___." | do | Respuesta corta: Yes, I do.
E: He don't work here. | He doesn't work here ~ He does not work here | Con he → doesn't.
E: Does she works in sales? | Does she work in sales? ~ Does she work in sales | Después de does, verbo base.
E: Do you are a data analyst? | Are you a data analyst? ~ Are you a data analyst | Con to be no se usa do.
T: Pasa a negativo | The report shows the profit. | The report doesn't show the profit ~ The report does not show the profit | doesn't + verbo base.
T: Haz la pregunta | They need help. | Do they need help? ~ Do they need help | Do + they + verbo base.
C: What ___ you do? — I'm a data analyst. | *do ~ does ~ are | Con you → do.
`,
  },
  {
    id: 'g06',
    porque:
      'Con los adverbios de frecuencia explicas cada cuánto haces algo: *I usually update the dashboard on Mondays*. Es clave para describir procesos y responder *How often…?* en una entrevista.',
    antes: [
      'Ordenar always, usually, often, sometimes, rarely, never.',
      'Poner el adverbio antes del verbo normal y después de to be.',
      'Usar expresiones como every day, once a week, on Mondays.',
      'Preguntar y responder How often…?',
    ],
    pista: '¿Hay to be en la oración? El adverbio va después de am/is/are. Si no, va antes del verbo principal.',
    fichas: [
      {
        grupo: 'Las palabras',
        titulo: 'De always a never',
        resumen: 'Dicen cada cuánto pasa algo, de 100 % a 0 %.',
        para: 'Describir hábitos y procesos de trabajo.',
        estructura: '**always** (100 %) → **usually** → **often** → **sometimes** → **rarely** → **never** (0 %)',
        ojo: '*never* ya es negativo: *I never work late* (no "I don\'t never").',
        ejemplos: ['I always check the totals.', 'We rarely use Access.'],
      },
      {
        grupo: 'El orden',
        titulo: 'Dónde va el adverbio',
        resumen: 'Antes del verbo normal, después de to be.',
        para: 'Que tus oraciones suenen naturales.',
        estructura: 'I **usually** start at 9. (antes del verbo)\nShe **is always** on time. (después de to be)\nI **don\'t usually** work late. · **Do** you **often** use SQL?',
        ojo: 'No lo pongas al final: *I check always the data* es incorrecto.',
        ejemplos: ['He is often busy.', 'They sometimes send the file late.'],
      },
      {
        grupo: 'Expresiones',
        titulo: 'Every day, once a week, How often…?',
        resumen: 'Expresiones de tiempo que van al final de la frase.',
        para: 'Ser exacto con la frecuencia.',
        estructura: 'every day / every week · once a week · twice a month · three times a year\non Mondays · in the morning · at night\n**How often** do you…? — Once a week.',
        ojo: 'Se dice *every day* (dos palabras) para "cada día".',
        ejemplos: ['I update the report twice a week.', 'How often do you meet your manager?'],
      },
    ],
    ejemplo: {
      enunciado: 'Ordena: "late / is / never / the data".',
      pasos: ['Sujeto: The data.', 'Hay to be (is), así que el adverbio va **después** de is.', 'Al final, el complemento: late.'],
      resultado: 'The data **is never** late.',
      porque: 'Con to be el adverbio de frecuencia va después del verbo.',
    },
    prueba: `
C: I ___ coffee in the morning. | *usually drink ~ drink usually ~ usually drinks | El adverbio va antes del verbo normal.
C: She ___ late. | *is never ~ never is ~ is not never | Con to be el adverbio va después.
C: ___ do you update the dashboard? — Once a week. | *How often ~ How much ~ When often | Para frecuencia: How often.
C: "Rarely" means… | *almost never ~ always ~ every day | Rarely = casi nunca.
F: We meet ___ Mondays. | on | Días: on Mondays.
F: I check my email three ___ a day. | times | three times a day.
F: Do you ___ use SQL at work? (a menudo) | often | En preguntas el adverbio va antes del verbo principal.
E: I check always the numbers. | I always check the numbers | El adverbio va antes del verbo.
E: He doesn't never use Excel. | He never uses Excel ~ He doesn't ever use Excel | never ya es negativo.
E: They are late sometimes usually. | They are usually late ~ They are sometimes late | Un solo adverbio, después de to be.
T: Agrega "usually" | I work from home on Fridays. | I usually work from home on Fridays | Antes del verbo work.
C: I go to the gym ___. | *twice a week ~ two a week ~ twice week | twice a week = dos veces por semana.
`,
  },
  {
    id: 'g07',
    porque:
      'Con *there is / there are* dices qué hay en tus datos: *There are 200 missing values. There is a problem with the file.* Es una de las frases que más usa un analista al explicar resultados.',
    antes: [
      'Usar there is con singular y there are con plural.',
      'Hacer el negativo (there isn\'t / there aren\'t any).',
      'Preguntar Is there…? / Are there any…? y responder corto.',
      'No usar "it has" para decir "hay".',
    ],
    pista: 'Mira lo que viene después: una cosa (o algo incontable) → there is; varias → there are.',
    fichas: [
      {
        grupo: 'La forma',
        titulo: 'There is / there are',
        resumen: 'Es el "hay" del inglés y depende del número.',
        para: 'Decir qué hay en una tabla, un archivo o una oficina.',
        estructura: '**There is** (there\'s) + singular o incontable: There is a problem. There is some data.\n**There are** + plural: There are 200 rows.',
        ojo: 'No digas *It has a problem* para decir "hay un problema".',
        ejemplos: ['There is an error in row 5.', 'There are three new clients.'],
      },
      {
        grupo: 'La forma',
        titulo: 'Negativo y pregunta',
        resumen: 'Como to be: not para negar y el verbo adelante para preguntar.',
        para: 'Confirmar si hay errores, datos o reuniones.',
        estructura: 'There **isn\'t** a meeting today. · There **aren\'t any** errors.\n**Is there** a printer? — Yes, there is. / No, there isn\'t.\n**Are there any** questions? — Yes, there are. / No, there aren\'t.',
        ojo: 'En negativo y pregunta con plural se usa *any*.',
        ejemplos: ['Are there any duplicates?', 'There isn\'t enough time.'],
      },
    ],
    ejemplo: {
      enunciado: 'Explica a tu jefe: "Hay 15 duplicados y hay un valor nulo en la columna Fecha".',
      pasos: ['"15 duplicados" es plural → **There are**.', '"un valor nulo" es singular → **There is**.', 'Lugar: in the Date column.'],
      resultado: '**There are** 15 duplicates and **there is** a null value in the Date column.',
      porque: 'Cada "hay" concuerda con lo que viene después.',
    },
    prueba: `
C: ___ a mistake in this formula. | *There is ~ There are ~ It has | Un error (singular) → There is.
C: ___ many people in the meeting. | There is ~ *There are ~ They are | Plural → There are.
C: ___ any questions? | Is there ~ *Are there ~ There are | Pregunta con plural → Are there.
F: There ___ (not) any errors. Use the short form. | aren't | Plural negativo → there aren't.
F: Is there a problem? — No, there ___. | isn't | Respuesta corta negativa.
F: There ___ some new data in the folder. | is | "Data" es incontable → there is.
E: It has a problem with the file. | There is a problem with the file ~ There's a problem with the file | "Hay" = there is.
E: There is 50 rows. | There are 50 rows | Plural → there are.
E: Are there a meeting today? | Is there a meeting today? ~ Is there a meeting today | Singular → Is there.
T: Haz la pregunta | There are new reports. | Are there new reports? ~ Are there any new reports? | Are + there + resto.
T: Pasa a negativo | There is a backup. | There isn't a backup ~ There is not a backup ~ There's no backup | there + isn't.
C: Choose the correct one. | *There are two tables in the model. ~ There is two tables in the model. ~ It has two tables in the model. | Dos tablas → there are.
`,
  },
]
