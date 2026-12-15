// Módulo Grammar · contenido de estudio de cada tema (temas 1 a 7).
// fichas: teoría ordenada por grupos · antes: lo que debes poder hacer antes de la prueba
// ejemplo: ejemplo resuelto paso a paso · pista: primera pista general del tema
// prueba: banco de la prueba de dominio y la confirmación (formato compacto de src/lib/parse.ts)
import type { GrammarCourse } from '../types'

export const grammarCourse1: GrammarCourse[] = [
  {
    id: 'g01',
    porque:
      'Es el verbo que más vas a usar: para presentarte, decir de dónde eres, cuántos años tienes, cómo estás y dónde está algo. Lo primero que dices al conocer a alguien es *I am Ariel, I\'m from Peru*.',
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
        ojo: 'Una cosa en singular cuenta como **it** (The house **is**…); varias cosas como **they** (The keys **are**…).',
        ejemplos: ['I\'m from Peru. — Soy de Perú.', 'The coffee is hot. — El café está caliente.', 'We are at home. — Estamos en casa.'],
      },
      {
        grupo: 'La forma',
        titulo: 'Negativo y pregunta',
        resumen: 'Negativo: agrega not. Pregunta: el verbo va antes del sujeto.',
        para: 'Decir que algo no es o no está, y preguntar.',
        estructura: 'Negativo: I\'m **not** · she **isn\'t** · they **aren\'t**\nPregunta: **Are** you ready? · **Is** it correct?\nRespuesta corta: Yes, I am. / No, it isn\'t.',
        ojo: 'En la respuesta corta afirmativa no se contrae: *Yes, I am* (no "Yes, I\'m").',
        ejemplos: ['The shop isn\'t open. — La tienda no está abierta.', 'Are you hungry? — ¿Tienes hambre?'],
      },
      {
        grupo: 'Usos que cambian respecto al español',
        titulo: 'Edad, profesión y estados',
        resumen: 'En inglés la edad y algunos estados usan to be, no "tener".',
        para: 'Evitar los errores más típicos del hispanohablante.',
        estructura: 'I **am** 28 (years old). — Tengo 28 años.\nI **am** hungry / cold / right. — Tengo hambre / frío / razón.\nShe **is a** nurse. — Es enfermera (con a).',
        ojo: 'No digas *I have 28 years*. Y la profesión lleva **a/an**: *I\'m an engineer*.',
        ejemplos: ['I\'m 30 years old.', 'You\'re right, the answer is wrong.'],
      },
    ],
    ejemplo: {
      enunciado: 'Completa: "My brother ___ in Lima, but my parents ___ in Cusco."',
      pasos: ['Busca el sujeto de cada parte: "my brother" y "my parents".', '"My brother" es una persona = he → **is**.', '"My parents" es plural = they → **are**.'],
      resultado: 'My brother **is** in Lima, but my parents **are** in Cusco.',
      porque: 'El verbo no depende del significado sino del sujeto: singular → is, plural → are.',
    },
    prueba: `
C: My mother ___ very busy today. | *is ~ are ~ am | "My mother" = she → is.
C: The prices ___ high. | is ~ *are ~ am | "The prices" es plural → are.
C: ___ you from Peru? | *Are ~ Is ~ Am | Con "you" la pregunta empieza con Are.
F: I ___ not sure about the answer. | am ~ 'm | Con "I" se usa am.
F: ___ the soup ready? | Is | "The soup" = it → Is.
F: They ___ (not) at school. Use the short form. | aren't | They are not = they aren't.
E: I have 29 years old. | I am 29 years old ~ I'm 29 years old ~ I am 29 ~ I'm 29 | La edad se dice con to be.
E: She is nurse. | She is a nurse ~ She's a nurse | La profesión lleva "a".
E: The keys is in my bag. | The keys are in my bag | "The keys" es plural → are.
T: Haz la pregunta | It is a big house. | Is it a big house? | En la pregunta, is va antes del sujeto.
T: Pasa a negativo | We are late. | We are not late ~ We aren't late ~ We're not late | Negativo: are + not.
C: "Are you ready?" — "Yes, ___." | *I am ~ I'm ~ I is | En la respuesta corta afirmativa no se contrae.
`,
  },
  {
    id: 'g02',
    porque:
      'Con pronombres y posesivos dices quién es quién y de quién es cada cosa: *my family*, *her name*, *their house*. Los usas desde la primera conversación para presentar a tu familia y a tus amigos.',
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
        ejemplos: ['She is my sister.', 'It is a big table.', 'They are from Chile.'],
      },
      {
        grupo: 'Las dos listas',
        titulo: 'Posesivos',
        resumen: 'Van antes del sustantivo y dicen de quién es.',
        para: 'Decir de quién es una casa, un libro o un perro.',
        estructura: '| Sujeto | Posesivo |\n|---|---|\n| I | my |\n| you | your |\n| he | his |\n| she | her |\n| it | its |\n| we | our |\n| they | their |',
        ojo: 'El posesivo no tiene plural: *my books* (no "mys books").',
        ejemplos: ['This is my phone.', 'Our house is small.', 'Their dog is friendly.'],
      },
      {
        grupo: 'La trampa del español',
        titulo: 'El "su" y el its / it\'s',
        resumen: '"Su" puede ser his, her, its, their o your: depende del dueño.',
        para: 'No confundir de quién es algo.',
        estructura: 'Ana y su hermano → Ana and **her** brother\nCarlos y su perro → Carlos and **his** dog\nLa ciudad y sus calles → the city and **its** streets\n**its** = su (de una cosa) · **it\'s** = it is',
        ojo: '*its* nunca lleva apóstrofo. Si puedes decir "it is", es *it\'s*.',
        ejemplos: ['Maria is with her mother.', 'The hotel and its pool.', 'It\'s my first day.'],
      },
    ],
    ejemplo: {
      enunciado: 'Traduce: "Lucía está con su hermano y sus hijos" (los hijos son de Lucía).',
      pasos: ['La dueña del hermano es Lucía, una mujer → **her**.', 'Los hijos también son de Lucía → **her** (no their: la dueña es una persona).', 'El posesivo no cambia aunque "children" sea plural.'],
      resultado: 'Lucía is with **her** brother and **her** children.',
      porque: 'En inglés el posesivo concuerda con el dueño, no con la cosa poseída.',
    },
    prueba: `
C: Pedro is my brother. ___ room is next to my room. | *His ~ Her ~ Their | El dueño es Pedro (un hombre) → his.
C: Ana and Luis are my friends. ___ house is in Lima. | His ~ *Their ~ Our | Varios dueños → their.
C: The app is great. ___ interface is simple. | *Its ~ It's ~ His | De una cosa → its (sin apóstrofo).
C: ___ is my new phone. | It ~ *This ~ Its | Para presentar algo cercano: This is…
F: I love ___ city. (mi) | my | "Mi" = my.
F: We love ___ house. (nuestra) | our | "Nuestra" = our.
F: Carla is in ___ room. | her | Carla es mujer → her.
E: Is important to sleep well. | It is important to sleep well ~ It's important to sleep well | En inglés hace falta el sujeto "it".
E: The city and it's people. | The city and its people | Posesivo de una cosa: its, sin apóstrofo.
E: Mario is with her mother. (la madre es de Mario) | Mario is with his mother | El dueño es un hombre → his.
T: Cambia a posesivo | the phone of John | John's phone ~ his phone | De quién es: John's / his.
C: You and I = ___ | *we ~ they ~ us | Tú y yo = nosotros → we.
`,
  },
  {
    id: 'g03',
    porque:
      'Sin a/an, plurales y this/that tus oraciones suenan incompletas: *I\'m a teacher*, *two children*, *this book*. Son palabras pequeñas que aparecen en casi todas las frases.',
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
        estructura: '**a** + sonido de consonante: a book, a table, a **u**niversity ("yu")\n**an** + sonido de vocal: an apple, an email, an **h**our (la h no suena)',
        ojo: 'La profesión siempre lleva artículo: *She\'s an engineer*.',
        ejemplos: ['I have a question.', 'It takes an hour.', 'He is a doctor.'],
      },
      {
        grupo: 'Sustantivos',
        titulo: 'Plurales',
        resumen: 'Casi siempre + s, con algunas reglas y algunos irregulares.',
        para: 'Hablar de varias cosas o personas.',
        estructura: 'book → book**s**\ns, sh, ch, x → **es**: box → boxes, class → classes\nconsonante + y → **ies**: city → cities (pero key → keys)\nIrregulares: person → **people**, man → men, woman → women, child → children',
        ojo: '*people* ya es plural: *people are* (no "peoples").',
        ejemplos: ['I have two brothers.', 'Three families live here.'],
      },
      {
        grupo: 'Demostrativos',
        titulo: 'This, that, these, those',
        resumen: 'Señalan algo cerca o lejos, singular o plural.',
        para: 'Señalar cosas y personas cerca o lejos de ti.',
        estructura: '| | Cerca | Lejos |\n|---|---|---|\n| Uno | this | that |\n| Varios | these | those |',
        ojo: 'El demostrativo concuerda con el número: *these books*, *that book*.',
        ejemplos: ['This is my brother.', 'Those houses are old.'],
      },
    ],
    ejemplo: {
      enunciado: 'Completa: "She is at ___ university, ___ hour from here, with ___ (estos) friends."',
      pasos: ['"university" empieza con sonido "yu" (consonante) → **a**.', '"hour" empieza con sonido de vocal (la h no suena) → **an**.', '"friends" es plural y cerca → **these**.'],
      resultado: 'She is at **a** university, **an** hour from here, with **these** friends.',
      porque: 'A/an depende del sonido; this/these del número y la distancia.',
    },
    prueba: `
C: She is ___ engineer. | a ~ *an ~ — | "engineer" empieza con sonido de vocal → an.
C: I need ___ USB cable. | *a ~ an ~ — | "USB" suena "yu" → a.
C: Look at ___ photos here on my phone. | this ~ *these ~ that | Plural y cerca → these.
C: Many ___ are at the party. | *people ~ peoples ~ persons | El plural de person es people.
F: I have two ___ today. (class) | classes | Termina en s → + es.
F: Three ___ are in the park. (family) | families | Consonante + y → ies.
F: Are ___ (esas) bags new? | those | Plural y lejos → those.
E: He is doctor. | He is a doctor ~ He's a doctor | La profesión lleva a/an.
E: I have three boxs. | I have three boxes | Termina en x → es.
E: This cars are fast. | These cars are fast | Plural → these.
T: Pasa a plural | This is a child. | These are children | this → these, child → children.
C: It's ___ honest answer. | a ~ *an ~ — | La h de honest no suena → an.
`,
  },
  {
    id: 'g04',
    porque:
      'El presente simple describe tu rutina y lo que es siempre así: *I get up at seven, my sister lives in Cusco, the shop opens at nine*. Es lo primero que necesitas para hablar de tu vida.',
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
        estructura: 'I **live** in Lima.\nThe shop **sells** bread.\nWe **eat** together every Sunday.',
        ojo: 'No es para lo que pasa ahora mismo (eso es el presente continuo, tema 10).',
        ejemplos: ['I drink coffee every morning.', 'The bus leaves at six.'],
      },
      {
        grupo: 'La regla de oro',
        titulo: 'He, she, it + -s',
        resumen: 'Con tercera persona singular el verbo lleva -s.',
        para: 'Hablar de otra persona o de una cosa.',
        estructura: 'work → work**s** · use → use**s**\nwatch, fix, go, do → watch**es**, fix**es**, go**es**, do**es**\nstudy → stud**ies** (consonante + y) · play → play**s**\nhave → **has**',
        ojo: 'Con I, you, we, they el verbo no cambia: *They analyze*, no "They analyzes".',
        ejemplos: ['She works in a hospital.', 'My brother watches soccer.', 'My father has two dogs.'],
      },
    ],
    ejemplo: {
      enunciado: 'Describe la rutina de tu hermana: "(ella) leer las noticias y (ella) tener una clase cada mañana".',
      pasos: ['El sujeto es "she" → tercera persona singular.', 'review → review**s**.', 'have → **has** (irregular).'],
      resultado: 'She **reads** the news and she **has** a class every morning.',
      porque: 'Con she el verbo lleva -s, y have cambia a has.',
    },
    prueba: `
C: My mother ___ the house on Fridays. | *cleans ~ clean ~ cleaning | My mother = she → -s.
C: We ___ the bus every day. | *take ~ takes ~ taking | Con "we" el verbo no cambia.
C: The tool ___ a lot of features. | have ~ *has ~ haves | Con it, have → has.
F: Luis ___ (study) English at night. | studies | Consonante + y → ies.
F: She ___ (watch) the news every night. | watches | Termina en ch → es.
F: The app ___ (fix) the format automatically. | fixes | Termina en x → es.
F: They ___ (live) near the beach. | live | Con they no hay -s.
E: He work in a bank. | He works in a bank | Con he el verbo lleva -s.
E: My parents lives in Cusco. | My parents live in Cusco | "My parents" es plural: sin -s.
E: She haves a cat. | She has a cat | have → has con she.
T: Cambia el sujeto a "Ana" | I go to school by bus. | Ana goes to school by bus | go → goes.
C: Which sentence is correct? | *It opens at nine. ~ It open at nine. ~ It opening at nine. | Con it el verbo lleva -s.
`,
  },
  {
    id: 'g05',
    porque:
      'Para preguntar y negar necesitas do y does: *Do you like music? I don\'t eat meat. Where does your sister live?* Sin esto no puedes tener una conversación.',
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
        ejemplos: ['I don\'t like cold weather.', 'The shop doesn\'t open on Sundays.'],
      },
      {
        grupo: 'La forma',
        titulo: 'Preguntas de sí o no',
        resumen: 'Do / Does va al inicio, el verbo queda en base.',
        para: 'Confirmar algo en una reunión o una entrevista.',
        estructura: '**Do** you play soccer? — Yes, I **do**. / No, I **don\'t**.\n**Does** she speak French? — Yes, she **does**. / No, she **doesn\'t**.',
        ojo: 'No uses do con to be: *Are you ready?* (no "Do you are ready?").',
        ejemplos: ['Do they have a car?', 'Does it work?'],
      },
      {
        grupo: 'Más allá del sí o no',
        titulo: 'Preguntas abiertas',
        resumen: 'Palabra de pregunta + do/does + sujeto + verbo.',
        para: 'Pedir información: qué, dónde, cuándo, cómo.',
        estructura: '**What do** you do? — ¿A qué te dedicas?\n**Where does** she work?\n**How do** you go to school?',
        ojo: 'El orden no cambia: palabra de pregunta, auxiliar, sujeto, verbo.',
        ejemplos: ['What food do you like?', 'When does the movie start?'],
      },
    ],
    ejemplo: {
      enunciado: 'Pregunta a un amigo si su hermano juega fútbol, y responde que no.',
      pasos: ['"Su jefe" = he → auxiliar **Does**.', 'El verbo vuelve a la forma base: use (no uses).', 'Respuesta corta negativa con he: No, he **doesn\'t**.'],
      resultado: '**Does** your brother **play** soccer? — No, he **doesn\'t**.',
      porque: 'Con does el verbo pierde la -s; en la respuesta corta se repite el auxiliar.',
    },
    prueba: `
C: ___ your family eat together? | Do ~ *Does ~ Is | "Your family" = it → Does.
C: I ___ like long trips. | *don't ~ doesn't ~ not | Con I → don't.
C: She doesn't ___ Italian. | *speak ~ speaks ~ speaking | Después de doesn't, verbo base.
F: ___ they work on Saturdays? | Do | Con they → Do.
F: Where ___ your sister live? | does | Your sister = she → does.
F: "Do you like music?" — "Yes, I ___." | do | Respuesta corta: Yes, I do.
E: He don't work here. | He doesn't work here ~ He does not work here | Con he → doesn't.
E: Does she works in a school? | Does she work in a school? ~ Does she work in a school | Después de does, verbo base.
E: Do you are a student? | Are you a student? ~ Are you a student | Con to be no se usa do.
T: Pasa a negativo | The restaurant opens on Mondays. | The restaurant doesn't open on Mondays ~ The restaurant does not open on Mondays | doesn't + verbo base.
T: Haz la pregunta | They need help. | Do they need help? ~ Do they need help | Do + they + verbo base.
C: What ___ you do? — I'm a nurse. | *do ~ does ~ are | Con you → do.
`,
  },
  {
    id: 'g06',
    porque:
      'Con los adverbios de frecuencia explicas cada cuánto haces algo: *I usually go to the gym on Mondays*. Es clave para hablar de tu rutina y responder *How often…?*',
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
        ojo: '*never* ya es negativo: *I never eat meat* (no "I don\'t never").',
        ejemplos: ['I always check the totals.', 'We rarely use Access.'],
      },
      {
        grupo: 'El orden',
        titulo: 'Dónde va el adverbio',
        resumen: 'Antes del verbo normal, después de to be.',
        para: 'Que tus oraciones suenen naturales.',
        estructura: 'I **usually** start at 9. (antes del verbo)\nShe **is always** on time. (después de to be)\nI **don\'t usually** sleep late. · **Do** you **often** cook?',
        ojo: 'No lo pongas al final: *I drink always coffee* es incorrecto.',
        ejemplos: ['He is often busy.', 'They sometimes eat at a restaurant.'],
      },
      {
        grupo: 'Expresiones',
        titulo: 'Every day, once a week, How often…?',
        resumen: 'Expresiones de tiempo que van al final de la frase.',
        para: 'Ser exacto con la frecuencia.',
        estructura: 'every day / every week · once a week · twice a month · three times a year\non Mondays · in the morning · at night\n**How often** do you…? — Once a week.',
        ojo: 'Se dice *every day* (dos palabras) para "cada día".',
        ejemplos: ['I go to the gym twice a week.', 'How often do you visit your parents?'],
      },
    ],
    ejemplo: {
      enunciado: 'Ordena: "late / is / never / the bus".',
      pasos: ['Sujeto: The bus.', 'Hay to be (is), así que el adverbio va **después** de is.', 'Al final, el complemento: late.'],
      resultado: 'The bus **is never** late.',
      porque: 'Con to be el adverbio de frecuencia va después del verbo.',
    },
    prueba: `
C: I ___ coffee in the morning. | *usually drink ~ drink usually ~ usually drinks | El adverbio va antes del verbo normal.
C: She ___ late. | *is never ~ never is ~ is not never | Con to be el adverbio va después.
C: ___ do you clean your room? — Once a week. | *How often ~ How much ~ When often | Para frecuencia: How often.
C: "Rarely" means… | *almost never ~ always ~ every day | Rarely = casi nunca.
F: We meet ___ Mondays. | on | Días: on Mondays.
F: I brush my teeth three ___ a day. | times | three times a day.
F: Do you ___ eat fish? (a menudo) | often | En preguntas el adverbio va antes del verbo principal.
E: I drink always coffee. | I always drink coffee | El adverbio va antes del verbo.
E: He doesn't never eat meat. | He never eats meat ~ He doesn't ever eat meat | never ya es negativo.
E: They are late sometimes usually. | They are usually late ~ They are sometimes late | Un solo adverbio, después de to be.
T: Agrega "usually" | I visit my family on Sundays. | I usually visit my family on Sundays | Antes del verbo visit.
C: I go to the gym ___. | *twice a week ~ two a week ~ twice week | twice a week = dos veces por semana.
`,
  },
  {
    id: 'g07',
    porque:
      'Con *there is / there are* dices qué hay en un lugar: *There are two bedrooms in my house. Is there a bank near here?* Lo usas para describir tu casa, tu barrio o preguntar en la calle.',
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
        estructura: '**There is** (there\'s) + singular o incontable: There is a park. There is some milk.\n**There are** + plural: There are two beds.',
        ojo: 'No digas *It has a problem* para decir "hay un problema".',
        ejemplos: ['There is a pharmacy on my street.', 'There are three new students.'],
      },
      {
        grupo: 'La forma',
        titulo: 'Negativo y pregunta',
        resumen: 'Como to be: not para negar y el verbo adelante para preguntar.',
        para: 'Preguntar y decir si hay algo en un lugar.',
        estructura: 'There **isn\'t** a class today. · There **aren\'t any** chairs.\n**Is there** a bank near here? — Yes, there is. / No, there isn\'t.\n**Are there any** questions? — Yes, there are. / No, there aren\'t.',
        ojo: 'En negativo y pregunta con plural se usa *any*.',
        ejemplos: ['Are there any duplicates?', 'There isn\'t enough time.'],
      },
    ],
    ejemplo: {
      enunciado: 'Describe tu casa: "Hay dos dormitorios y hay un jardín pequeño".',
      pasos: ['"dos dormitorios" es plural → **There are**.', '"un jardín" es singular → **There is**.', 'Adjetivo antes del sustantivo: a small garden.'],
      resultado: '**There are** two bedrooms and **there is** a small garden.',
      porque: 'Cada "hay" concuerda con lo que viene después.',
    },
    prueba: `
C: ___ a mistake in this formula. | *There is ~ There are ~ It has | Un error (singular) → There is.
C: ___ many people in the park. | There is ~ *There are ~ They are | Plural → There are.
C: ___ any questions? | Is there ~ *Are there ~ There are | Pregunta con plural → Are there.
F: There ___ (not) any errors. Use the short form. | aren't | Plural negativo → there aren't.
F: Is there a problem? — No, there ___. | isn't | Respuesta corta negativa.
F: There ___ some milk in the fridge. | is | "Milk" es incontable → there is.
E: It has a supermarket near my house. | There is a supermarket near my house ~ There's a supermarket near my house | "Hay" = there is.
E: There is 50 rows. | There are 50 rows | Plural → there are.
E: Are there a bank near here? | Is there a bank near here? ~ Is there a bank near here | Singular → Is there.
T: Haz la pregunta | There are new students. | Are there new students? ~ Are there any new students? | Are + there + resto.
T: Pasa a negativo | There is a backup. | There isn't a backup ~ There is not a backup ~ There's no backup | there + isn't.
C: Choose the correct one. | *There are two chairs in the kitchen. ~ There is two chairs in the kitchen. ~ It has two chairs in the kitchen. | Dos sillas → there are.
`,
  },
]
