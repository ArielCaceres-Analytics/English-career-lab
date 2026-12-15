// Fichas, ejemplo resuelto y prueba de dominio de los temas nuevos de Grammar (etapa 2: g15–g20).
import type { GrammarCourse } from '../types'

export const grammarCourse3: GrammarCourse[] = [
  {
    id: 'g15',
    porque:
      "Con will ofreces ayuda, prometes y opinas sobre el futuro (*I'll help you, I think it will rain*). Con el presente continuo cuentas planes ya acordados (*I'm meeting Ana at 6*). Son respuestas diarias a *What are you doing tonight?*",
    antes: [
      'Usar will / won\'t + verbo base.',
      'Ofrecer ayuda y decidir en el momento con I\'ll.',
      'Opinar sobre el futuro con I think … will.',
      'Contar planes con hora o lugar con el presente continuo.',
    ],
    pista: '¿Lo decides ahora, lo prometes u opinas? → will. ¿Ya está acordado, con hora o lugar? → am / is / are + -ing.',
    fichas: [
      {
        grupo: 'Will',
        titulo: 'Will: decisiones, promesas, opiniones',
        resumen: 'Will + verbo base, igual para todos los sujetos.',
        para: 'Ofrecer ayuda, prometer y opinar sobre el futuro.',
        estructura: "I**'ll** close the window. (decisión ahora)\nI **will** call you. (promesa)\nI think it **will** rain. (opinión)\nNegativo: **won't** · Pregunta: **Will** you help me?",
        ojo: 'Después de will no va to: *I will call* (no "will to call").',
        ejemplos: ["Don't worry, I'll help you.", "I won't be late."],
      },
      {
        grupo: 'Planes',
        titulo: 'Presente continuo para planes acordados',
        resumen: 'am / is / are + -ing con una hora, un día o un lugar.',
        para: 'Contar citas y planes ya organizados.',
        estructura: "I**'m meeting** Ana at 6.\nWe**'re having** dinner with my parents on Sunday.\n**What are** you **doing** tonight?",
        ojo: 'Es la misma forma del tema de presente continuo; lo que cambia es la palabra de futuro (tomorrow, on Sunday, tonight).',
        ejemplos: ["She's flying to Cusco on Friday."],
      },
      {
        grupo: 'Comparar',
        titulo: 'Going to, will o presente continuo',
        resumen: 'Plan decidido → going to. Acordado con hora → -ing. Decisión ahora o promesa → will.',
        para: 'Elegir la forma correcta del futuro.',
        estructura: "I'm going to study English this year. (plan)\nI'm seeing the dentist at 10. (cita)\nThe phone is ringing. I'll answer it. (decisión ahora)",
        ojo: 'Maybe y I think suelen ir con will: *Maybe I\'ll go.*',
        ejemplos: ['Maybe I will go to the beach.'],
      },
    ],
    ejemplo: {
      enunciado: 'Tu amiga pregunta "What are you doing tonight?". Responde: cenas con tus padres a las 8; y ofrécele llamarla mañana.',
      pasos: ['Plan acordado con hora → **I\'m having** dinner…', 'Ofrecimiento en el momento → **I\'ll call** you.', 'Will + verbo base, sin to.'],
      resultado: "I**'m having** dinner with my parents at 8. **I'll call** you tomorrow.",
      porque: 'Presente continuo para el plan acordado; will para lo que decides y ofreces ahora.',
    },
    prueba: `
C: I'm thirsty. — I ___ get you some water. | *'ll ~ am going ~ will to | Decisión en el momento → will.
C: We ___ a party on Saturday. We have the music and the food. | will having ~ *'re having ~ has | Plan acordado → presente continuo.
C: I think he ___ win. | *will ~ wins to ~ is win | Opinión → will.
F: I ___ (will / not) tell her. | won't ~ will not | Negativo de will: won't.
F: She ___ (see) the doctor at 5 tomorrow. Use the short form. | 's seeing | Cita → is + -ing.
F: ___ you help me, please? | will | Pedido → Will you…?
E: I will to call you. | I will call you ~ I'll call you | Después de will no va to.
E: He will buys it. | He will buy it ~ He'll buy it | will + verbo base.
E: Where you are going tonight? | Where are you going tonight | Orden: Where + are + you.
T: Haz la pregunta | You will be home at 8. | Will you be home at 8? ~ Will you be home at 8 | Will va antes del sujeto.
T: Pasa a negativo | It will be easy. | It won't be easy ~ It will not be easy | will → won't.
C: Maybe we ___ go to the park. | *will ~ are ~ going | Maybe + will.
`,
  },
  {
    id: 'g16',
    porque:
      'Con should das y pides consejos (*You should rest. Should I take an umbrella?*), con have to cuentas tus obligaciones (*I have to work on Saturdays*) y con must / mustn\'t entiendes reglas y carteles (*You mustn\'t smoke here*).',
    antes: [
      'Dar y pedir consejos con should / shouldn\'t.',
      'Decir obligaciones con have to / has to.',
      'Decir que algo no es necesario con don\'t have to.',
      'Entender reglas y prohibiciones con must / mustn\'t.',
    ],
    pista: 'Should y must van sin to; have to sí lleva to y cambia con he/she (has to). Don\'t have to = no es necesario; mustn\'t = prohibido.',
    fichas: [
      {
        grupo: 'Consejos',
        titulo: 'Should / shouldn\'t',
        resumen: 'Should + verbo base, igual para todos.',
        para: 'Dar y pedir consejos.',
        estructura: "You **should** drink more water.\nYou **shouldn't** eat so much sugar.\n**Should I** take an umbrella?",
        ojo: 'Sin to: *You should rest* (no "should to rest").',
        ejemplos: ['You should see a doctor.', 'What should I wear tonight?'],
      },
      {
        grupo: 'Obligaciones',
        titulo: 'Have to / has to',
        resumen: 'Obligación o necesidad; se conjuga como el presente simple.',
        para: 'Contar lo que tienes que hacer.',
        estructura: 'I / you / we / they **have to** work.\nhe / she **has to** work.\n**Do** you **have to**…? · **Does** she **have to**…?\nNo es necesario: I **don\'t have to** · she **doesn\'t have to**',
        ojo: 'Después de does / doesn\'t: *have to* (no "has to").',
        ejemplos: ['She has to wear a uniform.', "I don't have to work on Sunday."],
      },
      {
        grupo: 'Reglas',
        titulo: 'Must / mustn\'t',
        resumen: 'Must = regla fuerte; mustn\'t = está prohibido.',
        para: 'Entender reglas, carteles e instrucciones.',
        estructura: "You **must** wear a seat belt.\nYou **mustn't** smoke here.",
        ojo: '*mustn\'t* (prohibido) no es lo mismo que *don\'t have to* (no es necesario).',
        ejemplos: ['You must stop at a red light.'],
      },
    ],
    ejemplo: {
      enunciado: 'Aconseja a un amigo que está cansado: "Deberías dormir más. Mañana no tienes que levantarte temprano: es domingo."',
      pasos: ['Consejo → **You should sleep** (sin to).', 'No es necesario → **you don\'t have to get up**.', 'Have to lleva to; should no.'],
      resultado: "You **should sleep** more. Tomorrow you **don't have to get up** early. It's Sunday.",
      porque: 'Should para el consejo; don\'t have to para decir que algo no es necesario.',
    },
    prueba: `
C: You have a fever. You ___ see a doctor. | *should ~ should to ~ would | Consejo → should.
C: It's a holiday. We ___ work. | *don't have to ~ mustn't ~ shouldn't to | No es necesario → don't have to.
C: You ___ use your phone in the exam. It's a rule. | *mustn't ~ don't have to ~ not must | Prohibido → mustn't.
F: My brother ___ (tiene que) get up at 5. | has to | He → has to.
F: You ___ (no deberías) drink so much coffee. | shouldn't ~ should not | Consejo negativo.
F: ___ I call her? (¿Debería…?) | should | Pedir consejo → Should I…?
E: You should to sleep more. | You should sleep more | Después de should no va to.
E: She have to study. | She has to study | She → has to.
E: Does he has to work? | Does he have to work | Después de does: have to.
T: Haz la pregunta | You have to wear a uniform. | Do you have to wear a uniform? ~ Do you have to wear a uniform | Do + you + have to.
T: Pasa a negativo | He has to pay. | He doesn't have to pay ~ He does not have to pay | doesn't have to.
C: What ___ I do? I can't find my keys! | *should ~ have ~ must to | Pedir consejo → should.
`,
  },
  {
    id: 'g17',
    porque:
      'Sin preguntas no hay conversación: *What\'s your name? Where do you live? How much is this?* Son las primeras frases que necesitas para conocer a alguien, comprar o pedir direcciones, y las que más te harán en un examen oral.',
    antes: [
      'Conocer what, where, who, when, why, how y which.',
      'Usar how old, how much, how many y what time.',
      'Ordenar la pregunta con am / is / are o con do / does.',
      'Responder a why con because.',
    ],
    pista: 'Piensa qué buscas: cosa → what, lugar → where, persona → who, tiempo → when, razón → why, manera → how. Después va is/are o do/does.',
    fichas: [
      {
        grupo: 'Las palabras',
        titulo: 'What, where, who, when, why, how',
        resumen: 'Cada palabra pide un tipo de dato.',
        para: 'Preguntar lo básico.',
        estructura: '**What** = qué · **Where** = dónde · **Who** = quién\n**When** = cuándo · **Why** = por qué (→ Because…) · **How** = cómo\n**Which** = cuál (entre pocas opciones)',
        ojo: 'En inglés *why* (pregunta) y *because* (respuesta) son palabras distintas.',
        ejemplos: ['Where do you live?', 'Why are you tired? — Because I work a lot.'],
      },
      {
        grupo: 'Las palabras',
        titulo: 'How old, how much, how many, what time',
        resumen: 'How y what se combinan para preguntar edad, precio, cantidad y hora.',
        para: 'Preguntar edad, precios, cantidades y horarios.',
        estructura: '**How old** are you? · **How much** is it? (precio / incontable)\n**How many** brothers do you have? (contable) · **What time** is it?',
        ojo: 'Edad: *How old are you?* (no "How many years do you have").',
        ejemplos: ['How much is this shirt?', 'What time does the class start?'],
      },
      {
        grupo: 'El orden',
        titulo: 'Palabra + be o palabra + do/does',
        resumen: 'Con be: palabra + is/are + sujeto. Con otros verbos: palabra + do/does + sujeto + verbo base.',
        para: 'Armar la pregunta sin errores.',
        estructura: 'Where **are** you from?\nWhere **do** you live? · What **does** she do?\nWho **cooks**? (si who es el sujeto, sin do)',
        ojo: '*Where you live?* es incorrecto: falta do.',
        ejemplos: ['What does your sister do?'],
      },
    ],
    ejemplo: {
      enunciado: 'Conoces a alguien: pregúntale de dónde es, dónde vive y a qué hora empieza su clase.',
      pasos: ['Origen con be → **Where are you from?**', 'Verbo live → **Where do you live?**', 'Sujeto the class → **What time does the class start?**'],
      resultado: '**Where are** you from? **Where do** you live? **What time does** your class start?',
      porque: 'Con be no va do; con otros verbos va do / does y el verbo en forma base.',
    },
    prueba: `
C: ___ is the bathroom? | *Where ~ Who ~ When | Lugar → Where.
C: ___ is your favorite singer? | What ~ *Who ~ Where | Persona → Who.
C: ___ sugar do you want? | How many ~ *How much ~ How old | Incontable → How much.
F: ___ old is your dog? | how | Edad → How old.
F: ___ do you study English? — Because I want a better job. | why | Razón → Why.
F: What time ___ the movie start? | does | The movie → does.
E: Where you work? | Where do you work | Falta do.
E: How many water do you drink? | How much water do you drink | water es incontable.
E: What she does on Sundays? | What does she do on Sundays | What + does + she + do.
T: Haz la pregunta con Where para esta respuesta | I'm from Peru. | Where are you from? ~ Where are you from | Origen → Where are you from?
T: Haz la pregunta con When para esta respuesta | My birthday is in June. | When is your birthday? ~ When is your birthday | Fecha → When.
C: ___ are you? — Fine, thank you. | *How ~ What ~ Who | Cómo estás → How.
`,
  },
  {
    id: 'g18',
    porque:
      'Hablar de lo que te gusta es lo primero que haces al conocer a alguien: *I love cooking, I don\'t like running.* Y para pedir en un restaurante o una tienda necesitas *I\'d like…* y entender *Would you like…?*',
    antes: [
      'Usar like / love / hate / enjoy + -ing.',
      'Preguntar gustos con Do you like…?',
      'Pedir con cortesía con I\'d like (to).',
      'Ofrecer y responder a Would you like…?',
    ],
    pista: '¿Es un gusto en general? → like + -ing. ¿Es un pedido u ofrecimiento ahora? → would like (+ to + verbo).',
    fichas: [
      {
        grupo: 'Gustos',
        titulo: 'Like / love / hate + -ing',
        resumen: 'Verbo de gusto + verbo en -ing.',
        para: 'Contar lo que te gusta y lo que no.',
        estructura: 'I **like watching** movies.\nShe **loves cooking**. · He **hates getting up** early.\nHe **doesn\'t like running**. · **Do** you **like dancing**?',
        ojo: 'Con he / she: likes, loves, hates. Algunas formas -ing doblan la letra: swim → swimming.',
        ejemplos: ['I like listening to music.', 'My dad enjoys cooking.'],
      },
      {
        grupo: 'Pedir y ofrecer',
        titulo: 'Would like',
        resumen: 'I\'d like = quisiera. Would you like…? = ¿quieres…? (cortés).',
        para: 'Pedir en un restaurante u ofrecer algo.',
        estructura: "I**'d like** a coffee, please.\nI**'d like to** visit Cusco. (would like + to + verbo)\n**Would you like** some water? — Yes, please. / No, thank you.",
        ojo: 'No digas *Do you would like*: la pregunta empieza con Would.',
        ejemplos: ['Would you like a cup of tea?'],
      },
      {
        grupo: 'Comparar',
        titulo: 'Do you like…? o Would you like…?',
        resumen: 'Do you like = gusto en general. Would you like = ofrecimiento ahora.',
        para: 'Entender bien lo que te preguntan.',
        estructura: '**Do you like** coffee? — Yes, I do. (en general)\n**Would you like** a coffee? — Yes, please. (ahora)',
        ojo: 'A *Would you like…?* respondes *Yes, please*, no *Yes, I like*.',
        ejemplos: ['Do you like pizza? — Yes, I do.'],
      },
    ],
    ejemplo: {
      enunciado: 'En un café: di que te encanta leer aquí y pide un té con cortesía.',
      pasos: ['Gusto → **I love reading** (love + -ing).', 'Pedido cortés → **I\'d like** a tea.', 'Agrega please.'],
      resultado: "I **love reading** here. I**'d like** a tea, please.",
      porque: 'Love + -ing para un gusto; would like para pedir con cortesía.',
    },
    prueba: `
C: I love ___ to music. | listen ~ *listening ~ listens | love + -ing.
C: ___ you like some cake? | Do ~ *Would ~ Are | Ofrecer → Would you like…?
C: My sister ___ cooking. | hate ~ *hates ~ hating | She → hates.
F: I'd like ___ (go) to the cinema. | to go | would like + to + verbo.
F: Do you like ___ (swim)? | swimming | swim → swimming.
F: He ___ (no le gusta) reading. | doesn't like ~ does not like | He → doesn't like.
E: I like dance. | I like dancing | like + -ing.
E: She love playing the piano. | She loves playing the piano | She → loves.
E: I would like eat pasta. | I would like to eat pasta ~ I'd like to eat pasta | would like + to.
T: Haz la pregunta | You like cooking. | Do you like cooking? ~ Do you like cooking | Do + you + like.
T: Escribe de forma cortés con I'd like | I want the soup. | I'd like the soup. ~ I would like the soup ~ I'd like the soup | want → would like.
C: Would you like a coffee? — Yes, ___. | *please ~ I like ~ I would | Aceptar → Yes, please.
`,
  },
  {
    id: 'g19',
    porque:
      'Para no repetir nombres (*I call her every day*), pedir ayuda (*Can you help me?*) y decir de quién es algo (*This bag is mine. Whose phone is this?*). Son frases de todos los días en casa, en clase y en la calle.',
    antes: [
      'Usar me, you, him, her, it, us, them después del verbo.',
      'Usar mine, yours, his, hers, ours, theirs sin sustantivo.',
      'Preguntar de quién es algo con whose.',
      'Distinguir my / mine y your / yours.',
    ],
    pista: '¿Va después del verbo? → me, him, her, us, them. ¿Reemplaza "mi + cosa"? → mine, yours… ¿Preguntas de quién? → whose.',
    fichas: [
      {
        grupo: 'Pronombres',
        titulo: 'Pronombres objeto',
        resumen: 'Van después del verbo o de una preposición.',
        para: 'No repetir nombres y pedir ayuda.',
        estructura: 'I → **me** · he → **him** · she → **her** · it → **it**\nwe → **us** · they → **them** · you → **you**\nCan you help **me**? · I see **them** every Sunday.',
        ojo: 'Después del verbo no uses I / she / they: *I love them* (no "I love they").',
        ejemplos: ['My sister calls me every day.', 'I like him.'],
      },
      {
        grupo: 'Posesivos',
        titulo: 'Mine, yours, his, hers, ours, theirs',
        resumen: 'Reemplazan a "posesivo + cosa".',
        para: 'Decir de quién es algo sin repetir la cosa.',
        estructura: 'my bag → **mine** · your bag → **yours** · his → **his**\nher bag → **hers** · our bag → **ours** · their bag → **theirs**\nThis bag is **mine**. Is this pen **yours**?',
        ojo: 'Después de mine / yours no va sustantivo: *It\'s mine* (no "It\'s mine bag").',
        ejemplos: ['This bag is mine.', 'Is this phone yours?'],
      },
      {
        grupo: 'Preguntar',
        titulo: 'Whose…?',
        resumen: 'Whose = de quién.',
        para: 'Preguntar quién es el dueño de algo.',
        estructura: "**Whose** phone is this? — It's Ana's. / It's mine.",
        ojo: '*Whose* (de quién) suena igual que *who\'s* (who is), pero se escribe distinto.',
        ejemplos: ['Whose umbrella is this?'],
      },
    ],
    ejemplo: {
      enunciado: 'Encuentras un paraguas: pregunta de quién es; tu amiga dice que es suyo y le pides que te llame mañana.',
      pasos: ['De quién → **Whose** umbrella is this?', 'Es de ella → It\'s **mine** (lo dice ella).', 'Después del verbo → call **me**.'],
      resultado: "**Whose** umbrella is this? — It's **mine**! — OK. Call **me** tomorrow.",
      porque: 'Whose para preguntar el dueño; mine sin sustantivo; me después del verbo.',
    },
    prueba: `
C: Do you know my sister? I really like ___. | she ~ *her ~ hers | Después del verbo → her.
C: Is this bag yours? — Yes, it's ___. | my ~ *mine ~ me | Sin sustantivo → mine.
C: ___ shoes are these? | Who ~ *Whose ~ Who's | De quién → Whose.
F: Where is the dog? I can't see ___. | it | it.
F: Please call ___. (a mí) | me | Después del verbo → me.
F: This isn't my umbrella. It's ___ (de él). | his | his.
E: Can you help we? | Can you help us | Después del verbo → us.
E: That phone is her. | That phone is hers | Sin sustantivo → hers.
E: I like he. | I like him | Después del verbo → him.
T: Cambia los nombres por un pronombre | I visit my grandparents on Sundays. | I visit them on Sundays. ~ I visit them on Sundays | my grandparents → them.
T: Usa yours | Is this your coat? | Is this coat yours? ~ Is this coat yours | your coat → yours.
C: These are our seats. They're ___. | our ~ *ours ~ us | Sin sustantivo → ours.
`,
  },
  {
    id: 'g20',
    porque:
      'El imperativo está en todas partes: instrucciones de clase (*Open your books*), direcciones (*Turn left*), avisos (*Don\'t touch!*) y recetas. Con *Let\'s* propones planes a tus amigos: *Let\'s go to the park!*',
    antes: [
      'Dar instrucciones con el verbo base.',
      'Prohibir o avisar con Don\'t.',
      'Usar Be / Don\'t be + adjetivo.',
      'Proponer planes con Let\'s / Let\'s not.',
    ],
    pista: 'Imperativo = verbo base, sin sujeto y sin -s. Negativo: Don\'t + verbo. Propuesta: Let\'s + verbo (sin to).',
    fichas: [
      {
        grupo: 'La forma',
        titulo: 'Imperativo',
        resumen: 'Verbo base, sin sujeto.',
        para: 'Dar instrucciones, direcciones y avisos.',
        estructura: '**Open** the door. · **Sit** down, please. · **Turn** left.\nNegativo: **Don\'t touch** that! · **Don\'t be** late.\nAdjetivos: **Be** careful! · **Be** quiet, please.',
        ojo: 'Agrega *please* para sonar amable: *Please wait here.*',
        ejemplos: ['Please close the window.', "Don't forget your umbrella."],
      },
      {
        grupo: 'Proponer',
        titulo: "Let's / Let's not",
        resumen: "Let's + verbo base = vamos a… (propuesta).",
        para: 'Proponer planes a tus amigos o tu familia.',
        estructura: "**Let's go** to the park!\n**Let's have** lunch together.\nNegativo: **Let's not watch** TV tonight.",
        ojo: "Sin to y sin don't: *Let's go* (no \"Let's to go\"), *Let's not go* (no \"Let's don't go\").",
        ejemplos: ["Let's take a photo!"],
      },
    ],
    ejemplo: {
      enunciado: 'Llueve y tu amigo quiere salir. Dile que no salgan, que lleve paraguas mañana y propón ver una película.',
      pasos: ['Propuesta negativa → **Let\'s not go** out.', 'Instrucción → **Don\'t forget** your umbrella.', 'Propuesta → **Let\'s watch** a movie.'],
      resultado: "It's raining. **Let's not go** out. **Let's watch** a movie! And tomorrow, **don't forget** your umbrella.",
      porque: "Let's / Let's not + verbo base para proponer; Don't + verbo para avisar.",
    },
    prueba: `
C: ___ the window, please. It's cold. | Closes ~ *Close ~ To close | Imperativo = verbo base.
C: ___ worry. Everything is OK. | Not ~ *Don't ~ No | Negativo → Don't.
C: It's a nice day. ___ go for a walk! | *Let's ~ Let ~ Lets to | Propuesta → Let's.
F: ___ (no comas) that. It's old. | don't eat ~ do not eat | Don't + verbo.
F: Let's ___ (take) a taxi. | take | Let's + verbo base.
F: ___ (sé) careful! | be | Be careful.
E: Let's to start. | Let's start | Let's + verbo sin to.
E: No run, please. | Don't run, please ~ Please don't run ~ Do not run, please | Negativo → Don't.
E: Let's don't go. | Let's not go | Negativo → Let's not.
T: Escribe en negativo | Close the door. | Don't close the door. ~ Do not close the door | Don't + verbo.
T: Escribe como propuesta con Let's | We can eat pizza. | Let's eat pizza. ~ Let's eat pizza | Let's + verbo.
C: ___ late, please. The class starts at 8. | *Don't be ~ Not be ~ Don't | Don't be + adjetivo.
`,
  },
]
