// Etapa 2 del rediseño (General English): temas nuevos de Grammar.
// A2: g15 (will y presente continuo para planes) y g16 (should, have to, must), que salen del antiguo g14.
// A1: g17 (question words), g18 (like + -ing, would like), g19 (pronombres objeto, mine, whose), g20 (imperativo y Let's).
// El orden en el módulo lo define TOPIC_ORDER en src/lib/course.ts.
export const grammar4 = [
  {
    id: 'g15',
    level: 'A2',
    title: 'Future with will and the present continuous',
    titleEs: 'Futuro con will y presente continuo para planes con fecha',
    theory: `**Will** + verbo base = decisiones en el momento, promesas, ofrecimientos y opiniones sobre el futuro:
*I'll help you. I think it will rain. I promise I won't be late.*
Negativo: **won't** (will not) · Pregunta: *Will you…?*

**Presente continuo** = planes ya acordados, con hora o lugar: *I'm meeting Ana at 6. We're having dinner with my parents on Sunday.*
*What are you doing tonight?*`,
    items: `
C: The phone is ringing. — I ___ answer it. | am going to ~ *'ll ~ will to | Decisión en el momento: I'll.
C: I think it ___ be sunny tomorrow. | *will ~ is ~ are | Opinión sobre el futuro → will.
C: Don't worry, I ___ help you. | *will ~ am ~ going | Ofrecimiento → will.
C: She ___ be late. She's always on time. | will ~ *won't ~ isn't | Negativo de will: won't.
C: ___ you open the window, please? | *Will ~ Are ~ Do | Pedido → Will you…?
C: I'm hungry. — I ___ make you a sandwich. | *'ll ~ am ~ going | Ofrecimiento en el momento → I'll.
C: I ___ the dentist on Monday at 10. It's in my calendar. | will to see ~ *'m seeing ~ sees | Cita con hora → presente continuo.
C: What ___ you doing tonight? | do ~ *are ~ will | Planes: What are you doing…?
C: We ___ dinner with my parents on Sunday. | *'re having ~ has ~ will having | Plan acordado → presente continuo.
C: Maybe I ___ go to the beach. I don't know. | *will ~ am ~ 'm going | Maybe + will (no estás seguro).
C: They ___ tomorrow. They have tickets for 8 a.m. | *'re leaving ~ leave to ~ will leaving | Plan con boletos → presente continuo.
C: I promise I ___ call you. | *will ~ am ~ going | Promesa → will.
F: I ___ (will / not) forget your birthday. | won't ~ will not | Negativo de will: won't.
F: It's cold. I ___ close the window. | 'll ~ will | Decisión en el momento.
F: I think you ___ like this movie. | will ~ 'll | Opinión sobre el futuro → will.
F: I ___ (meet) Ana at 6 tomorrow. Use the short form. | 'm meeting | Cita → am + -ing.
F: ___ you come to my party? | will | Invitación → Will you…?
F: She ___ (fly) to Cusco on Friday. Use the short form. | 's flying | Plan con boleto → is + -ing.
F: We ___ (not / play) soccer tomorrow. Use the short form. | aren't playing ~ 're not playing | Negativo del presente continuo.
F: Where ___ you going on vacation? | are | Planes → are + -ing.
F: Don't eat that. You ___ get sick! | will ~ 'll | Predicción → will.
F: I'm sure she ___ pass the exam. | will ~ 'll | Seguridad sobre el futuro → will.
O: I will call you tonight. | will + verbo base.
O: What are you doing this weekend? | What + are + you + -ing.
O: I think it will rain tomorrow. | I think + will.
O: We are having lunch with my grandparents. | Plan acordado → presente continuo.
O: Will you help me with this bag? | Will + you + verbo.
O: I won't be late tomorrow. | won't + verbo base.
T: Escribe en negativo | I will be late. | I won't be late. ~ I will not be late. | will → won't.
T: Haz la pregunta | You will come to the party. | Will you come to the party? | Will va antes del sujeto.
T: Escribe como plan con presente continuo | I meet my friends at 7 tonight. | I'm meeting my friends at 7 tonight. ~ I am meeting my friends at 7 tonight. | Plan acordado → am + -ing.
T: Haz la pregunta con What | You are doing something on Saturday. | What are you doing on Saturday? | What + are + you + -ing.
T: Ofrece ayuda con will | I can carry your bag. | I'll carry your bag. ~ I will carry your bag. | Ofrecimiento → I'll.
T: Escribe en negativo | They are coming tomorrow. | They aren't coming tomorrow. ~ They are not coming tomorrow. ~ They're not coming tomorrow. | are not + -ing.
E: I will to send you a message. | I will send you a message. ~ I'll send you a message. | Después de will no va "to".
E: She will calls you later. | She will call you later. ~ She'll call you later. | will + verbo base.
E: I will not to forget. | I will not forget. ~ I won't forget. | Después de will not no va "to".
E: I meeting my friends tonight. | I'm meeting my friends tonight. ~ I am meeting my friends tonight. | Falta "am".
E: Do you will come? | Will you come? | Pregunta: Will + sujeto.
E: What you are doing tomorrow? | What are you doing tomorrow? | Orden: What + are + you.`,
  },
  {
    id: 'g16',
    level: 'A2',
    title: 'Should, have to and must',
    titleEs: 'Should, have to y must: consejos y obligaciones',
    theory: `**Should** = consejo: *You should drink more water. You shouldn't eat so much sugar.* (sin "to")
**Have to** = obligación o necesidad: *I have to work on Saturdays. She has to wear a uniform.*
**Don't have to** = no es necesario: *It's Sunday. I don't have to get up early.*
**Must / mustn't** = regla fuerte / prohibido: *You must stop at a red light. You mustn't smoke here.*
Preguntas: *Should I…? Do you have to…? Does she have to…?*`,
    items: `
C: You look tired. You ___ rest. | would ~ *should ~ should to | Consejo → should.
C: You ___ eat so much sugar. | *shouldn't ~ don't should ~ not should | Consejo negativo → shouldn't.
C: I ___ work on Saturdays. It's my schedule. | must to ~ *have to ~ has to | Obligación → have to.
C: She ___ wear a uniform at school. | have to ~ *has to ~ haves to | She → has to.
C: ___ you have to get up early? | *Do ~ Are ~ Have | Pregunta: Do you have to…?
C: It's Sunday. I ___ go to school. | *don't have to ~ mustn't ~ haven't to | No es necesario → don't have to.
C: You ___ smoke here. It's not allowed. | don't have to ~ *mustn't ~ not must | Prohibido → mustn't.
C: You ___ wear a seat belt in the car. | *must ~ must to ~ musts | Regla → must.
C: He ___ to take the bus every day. | *has ~ have ~ must | He + has to.
C: ___ I bring something to the party? | *Should ~ Have ~ Do | Pedir consejo → Should I…?
C: We ___ hurry. We have a lot of time. | *don't have to ~ mustn't ~ shouldn't to | No es necesario → don't have to.
C: What time ___ she have to leave? | do ~ *does ~ is | She → does.
F: You ___ (deberías) drink more water. | should | Consejo → should.
F: I ___ (tengo que) clean my room. | have to | Obligación → have to.
F: He ___ (tiene que) cook tonight. | has to | He → has to.
F: You ___ (no deberías) go to bed late. | shouldn't ~ should not | Consejo negativo.
F: We ___ (no tenemos que) pay. It's free. | don't have to ~ do not have to | No es necesario.
F: You ___ (no debes) touch that. It's hot! | mustn't ~ must not | Prohibido → mustn't.
F: ___ I call the doctor? (¿Debería…?) | should | Pedir consejo → Should I…?
F: Does she ___ (tener que) work tomorrow? | have to | Después de does: have to.
F: You ___ (debes) stop at a red light. | must | Regla → must.
F: They ___ (tienen que) study for the exam. | have to | They → have to.
O: You should see a doctor. | should + verbo base.
O: I have to get up at six. | have to + verbo.
O: Do you have to work on Sunday? | Do + you + have to.
O: You must not park here. | must not + verbo.
O: She doesn't have to cook today. | doesn't have to = no es necesario.
O: What should I wear tonight? | What + should + I + verbo.
T: Escribe como consejo con should | It's a good idea for you to sleep more. | You should sleep more. | Consejo → should.
T: Escribe en negativo | I have to work today. | I don't have to work today. ~ I do not have to work today. | don't have to.
T: Haz la pregunta | She has to wear a uniform. | Does she have to wear a uniform? | Does + she + have to.
T: Escribe con He | I have to walk the dog. | He has to walk the dog. | He → has to.
T: Escribe en negativo | You should eat fast food every day. | You shouldn't eat fast food every day. ~ You should not eat fast food every day. | shouldn't.
T: Pide consejo con Should I | Do I take an umbrella? | Should I take an umbrella? | Should + I + verbo.
E: You should to rest. | You should rest. | Después de should no va "to".
E: She have to work. | She has to work. | She → has to.
E: You must to stop. | You must stop. | Después de must no va "to".
E: Do she have to go? | Does she have to go? | She → Does.
E: He doesn't has to come. | He doesn't have to come. ~ He does not have to come. | Después de doesn't: have.
E: You shouldn't to worry. | You shouldn't worry. ~ You should not worry. | Después de shouldn't no va "to".`,
  },
  {
    id: 'g17',
    level: 'A1',
    title: 'Question words (what, where, who, when, why, how)',
    titleEs: 'Palabras para preguntar: what, where, who, when, why, how',
    theory: `**What** = qué / cuál · **Where** = dónde · **Who** = quién · **When** = cuándo · **Why** = por qué · **How** = cómo
**How old** = qué edad · **How much** = cuánto (precio / incontable) · **How many** = cuántos · **What time** = a qué hora · **Which** = cuál (entre pocas opciones)

Orden: **palabra + am/is/are + sujeto**: *Where are you from?*
o **palabra + do/does + sujeto + verbo**: *Where do you live? What time does the class start?*
Respuesta a *Why…?*: **Because…**`,
    items: `
C: ___ is your name? | Where ~ *What ~ Who | Nombre → What.
C: ___ do you live? — In Lima. | *Where ~ When ~ Who | Lugar → Where.
C: ___ is that man? — He's my uncle. | What ~ *Who ~ Where | Persona → Who.
C: ___ is your birthday? — In May. | *When ~ Where ~ Who | Tiempo → When.
C: ___ are you sad? — Because my cat is sick. | How ~ *Why ~ What | Razón → Why.
C: ___ are you? — I'm fine, thanks. | What ~ *How ~ Who | Cómo estás → How.
C: ___ old are you? — I'm 25. | What ~ *How ~ Which | Edad → How old.
C: ___ much is this shirt? — It's 20 dollars. | What ~ *How ~ Which | Precio → How much.
C: ___ brothers do you have? | How much ~ *How many ~ What many | Contables → How many.
C: ___ time is it? — It's three o'clock. | *What ~ How ~ When | Hora → What time.
C: ___ color do you like, red or blue? | *Which ~ Who ~ How | Elegir entre pocas opciones → Which.
C: ___ does she work? — In a hospital. | Who ~ *Where ~ When | Lugar → Where.
F: ___ is your phone number? | what | Dato → What.
F: ___ do you go to school? — By bus. | how | Manera → How.
F: ___ is your teacher? — Mr. Lopez. | who | Persona → Who.
F: ___ do you get up? — At 7. | when ~ what time | Tiempo → When / What time.
F: ___ old is your sister? | how | Edad → How old.
F: ___ do you like this song? — Because it's happy. | why | Razón → Why.
F: How ___ people are there? | many | Contables → How many.
F: Where ___ you from? | are | Where + are + you + from.
F: What ___ you do on weekends? | do | What + do + you + verbo.
F: Where ___ he live? | does | He → does.
O: Where do you live? | Where + do + you + verbo.
O: What is your favorite food? | What + is + …
O: How old is your brother? | How old + is + …
O: When is the next bus? | When + is + …
O: Why are you tired? | Why + are + you + …
O: Who is your best friend? | Who + is + …
T: Haz la pregunta con Where para esta respuesta | I live in Arequipa. | Where do you live? | Lugar → Where do you live?
T: Haz la pregunta con How old para esta respuesta | I'm 30. | How old are you? | Edad → How old are you?
T: Haz la pregunta con What time para esta respuesta | The class starts at 9. | What time does the class start? | What time + does + sujeto + verbo base.
T: Haz la pregunta con Who para esta respuesta | My mother cooks on Sundays. | Who cooks on Sundays? | Who es el sujeto: no lleva do/does.
T: Haz la pregunta con How much para esta respuesta | This bag is 30 dollars. | How much is this bag? | Precio → How much.
T: Haz la pregunta con Why para esta respuesta | I'm happy because it's Friday. | Why are you happy? | Razón → Why.
E: Where you live? | Where do you live? | Falta do.
E: What is you name? | What is your name? ~ What's your name? | Posesivo → your.
E: How many money do you have? | How much money do you have? | money es incontable → How much.
E: Where does she lives? | Where does she live? | Después de does: verbo base.
E: How years are you? | How old are you? | Edad → How old.
E: Why you are late? | Why are you late? | Orden: Why + are + you.`,
  },
  {
    id: 'g18',
    level: 'A1',
    title: 'Like, love, hate + -ing and would like',
    titleEs: 'Gustos: like, love, hate + -ing; would like (quisiera)',
    theory: `Para gustos: **like / love / hate / enjoy + verbo en -ing**: *I like watching movies. She loves cooking. I hate getting up early.*
Negativo y pregunta como el presente simple: *He doesn't like running. Do you like dancing?*

**Would like** = quisiera (pedir u ofrecer con cortesía):
*I'd like a coffee, please. Would you like some water?*
Con un verbo: **would like + to + verbo**: *I'd like to visit Cusco.*
*Do you like…?* pregunta por un gusto; *Would you like…?* ofrece algo ahora.`,
    items: `
C: I like ___ movies. | watch to ~ *watching ~ watchs | like + -ing.
C: She ___ cooking. | love ~ *loves ~ loving | She → loves.
C: I ___ getting up early. I hate it! | like ~ *don't like ~ doesn't like | No me gusta → don't like.
C: ___ you like dancing? | *Do ~ Are ~ Would to | Pregunta por un gusto → Do you like…?
C: He doesn't like ___ in the rain. | walk ~ *walking ~ walks | like + -ing.
C: ___ you like a cup of tea? | Do ~ *Would ~ Are | Ofrecer → Would you like…?
C: I'd like ___ to the beach this weekend. | go ~ *to go ~ going | would like + to + verbo.
C: My kids love ___ in the pool. | swim ~ *swimming ~ swiming | swim → swimming (doble m).
C: Do you like pizza? — Yes, I ___. | like ~ *do ~ am | Respuesta corta: Yes, I do.
C: She hates ___ the dishes. | wash ~ *washing ~ washes | hate + -ing.
C: What would you like ___ drink? | for ~ *to ~ at | would like + to + verbo.
C: I ___ like a table for two, please. | will ~ *would ~ do | Pedido cortés → I would like.
F: I love ___ (read) books. | reading | love + -ing.
F: He ___ (no le gusta) running. | doesn't like ~ does not like | He → doesn't like.
F: Do you like ___ (play) video games? | playing | like + -ing.
F: I'd like ___ (visit) Cusco one day. | to visit | would like + to + verbo.
F: She ___ (le encanta) dancing. | loves | She → loves.
F: ___ you like some water? (¿Quieres…?) | would | Ofrecer → Would you like…?
F: We hate ___ (wait) for the bus. | waiting | hate + -ing.
F: I'd ___ the chicken, please. | like | Pedido cortés → I'd like.
F: My dad enjoys ___ (cook) on Sundays. | cooking | enjoy + -ing.
F: ___ your brother like soccer? | does | He → Does.
O: I like listening to music. | like + -ing.
O: Would you like a coffee? | Would you like + cosa.
O: She loves taking photos. | loves + -ing.
O: I would like to travel to Japan. | would like + to + verbo.
O: Do you like cooking? | Do + you + like + -ing.
O: He hates getting up early. | hates + -ing.
T: Escribe con love + -ing | I love to swim. | I love swimming. | love + -ing.
T: Escribe de forma cortés con I'd like | I want a glass of water. | I'd like a glass of water. ~ I would like a glass of water. | want → would like.
T: Haz la pregunta | You like dancing. | Do you like dancing? | Do + you + like.
T: Escribe en negativo | She likes running. | She doesn't like running. ~ She does not like running. | doesn't like.
T: Ofrece con Would you like | Do you want some cake? | Would you like some cake? | Ofrecimiento cortés.
T: Escribe con He | I hate cleaning. | He hates cleaning. | He → hates.
E: I like play soccer. | I like playing soccer. | like + -ing.
E: She like cooking. | She likes cooking. | She → likes.
E: I'd like go home. | I'd like to go home. ~ I would like to go home. | would like + to.
E: Do you would like a tea? | Would you like a tea? | La pregunta empieza con Would.
E: He love swiming. | He loves swimming. | He → loves; swim → swimming.
E: I don't like get up early. | I don't like getting up early. ~ I do not like getting up early. | like + -ing.`,
  },
  {
    id: 'g19',
    level: 'A1',
    title: 'Object pronouns, mine / yours and whose',
    titleEs: 'Pronombres objeto (me, him, her), posesivos (mine, yours) y whose',
    theory: `**Pronombres objeto** (van después del verbo o de una preposición):
I → **me** · you → **you** · he → **him** · she → **her** · it → **it** · we → **us** · they → **them**
*Can you help me? I love her. Call us!*

**Pronombres posesivos** (reemplazan a "mi + cosa"):
**mine, yours, his, hers, ours, theirs**: *This bag is mine. Is this pen yours?*
my bag → **mine** (sin sustantivo después).

**Whose** = de quién: *Whose phone is this? — It's Ana's.*`,
    items: `
C: Can you help ___? | I ~ *me ~ my | Después del verbo → me.
C: I love my grandmother. I visit ___ every week. | she ~ *her ~ hers | she → her.
C: This is Tom. Do you know ___? | he ~ *him ~ his | he → him.
C: Those are my keys. Give ___ to me, please. | they ~ *them ~ their | they → them.
C: This phone isn't mine. It's ___. | your ~ *yours ~ you | yours = el tuyo.
C: Is this your bag? — Yes, it's ___. | my ~ *mine ~ me | mine = el mío.
C: ___ is this jacket? — It's Ana's. | Who ~ *Whose ~ Who's | De quién → Whose.
C: Come with ___! We're going to the park. | we ~ *us ~ our | we → us.
C: The cat is hungry. Give ___ some food. | its ~ *it ~ it's | it → it.
C: These books are ___. They are our books. | our ~ *ours ~ us | ours = los nuestros.
C: Call ___ tonight, please. I want to talk to you. | I ~ *me ~ mine | me.
C: That car is ___. It's his car. | him ~ *his ~ he | his = el de él.
F: I like Maria. I talk to ___ every day. | her | she → her.
F: Where are my glasses? I can't find ___. | them | they → them.
F: This is not your coffee. It's ___ (mío). | mine | mine.
F: ___ (de quién) phone is this? | whose | Whose.
F: My brother is funny. I like ___. | him | he → him.
F: Is this pen ___ (tuyo)? | yours | yours.
F: Our house is small, but ___ (la de ellos) is big. | theirs | theirs.
F: Can you call ___ (a nosotros) later? | us | we → us.
F: The book is great. I love ___. | it | it.
F: That bike is ___ (de ella). | hers | hers.
O: Can you help me, please? | help + me.
O: This bag is mine. | mine sin sustantivo.
O: Whose umbrella is this? | Whose + sustantivo.
O: I see them every Sunday. | see + them.
O: Is this phone yours? | yours al final.
O: My sister calls me every day. | calls + me.
T: Cambia el nombre por un pronombre | I call Maria every day. | I call her every day. | Maria → her.
T: Usa mine | This is my book. | This book is mine. | my book → mine.
T: Cambia los nombres por un pronombre | I know Carlos and Ana. | I know them. | Carlos and Ana → them.
T: Usa yours | Is this your umbrella? | Is this umbrella yours? | your umbrella → yours.
T: Haz la pregunta con Whose | This is somebody's bag. | Whose bag is this? | Whose + sustantivo + is this?
T: Cambia por un pronombre | Can you help my friend and me? | Can you help us? | my friend and me → us.
E: Can you help I? | Can you help me? | Después del verbo → me.
E: This bag is my. | This bag is mine. ~ This is my bag. | Sin sustantivo → mine.
E: I see she every day. | I see her every day. | Después del verbo → her.
E: Who's car is this? | Whose car is this? | Whose = de quién.
E: That book is your. | That book is yours. ~ That is your book. | Sin sustantivo → yours.
E: I love they. | I love them. | Después del verbo → them.`,
  },
  {
    id: 'g20',
    level: 'A1',
    title: "Imperatives and Let's",
    titleEs: "Imperativo (Open…, Don't…) y Let's",
    theory: `**Imperativo** = verbo base, sin sujeto: *Open the door. Sit down, please. Turn left.*
Negativo: **Don't** + verbo: *Don't touch that! Don't be late.*
Con adjetivos: **Be** careful! / **Don't be** sad.

**Let's** + verbo = propuesta (vamos a…): *Let's go to the park! Let's have lunch.*
Negativo: **Let's not** + verbo: *Let's not watch TV tonight.*
Agrega **please** para sonar amable.`,
    items: `
C: ___ the door, please. | Opens ~ *Open ~ To open | Imperativo = verbo base.
C: ___ touch that! It's hot. | *Don't ~ Not ~ No | Negativo → Don't.
C: ___ go to the beach! | Let ~ *Let's ~ Lets | Propuesta → Let's.
C: Please ___ down. | sits ~ *sit ~ sitting | Imperativo = verbo base.
C: ___ late for class. | Not be ~ *Don't be ~ Be not | Negativo con be → Don't be.
C: Let's ___ a movie tonight. | watching ~ *watch ~ to watch | Let's + verbo base.
C: ___ quiet, please. The baby is sleeping. | *Be ~ Is ~ Are | Be + adjetivo.
C: Let's ___ go out. It's raining. | don't ~ *not ~ no | Negativo → Let's not.
C: ___ left at the bank. | Turns ~ *Turn ~ Turning | Direcciones → imperativo.
C: Don't ___ your keys! | forgets ~ *forget ~ forgetting | Don't + verbo base.
C: I'm hungry. — ___ eat something. | Let ~ *Let's ~ We | Propuesta → Let's.
C: ___ careful! The floor is wet. | *Be ~ Are ~ Being | Be careful.
F: ___ (no corras) in the house! | don't run ~ do not run | Don't + verbo.
F: ___ (vamos a) take a photo! | let's ~ let us | Let's + verbo.
F: ___ (abre) your books, please. | open | Imperativo = verbo base.
F: Please ___ (wait) here. | wait | Imperativo = verbo base.
F: Don't ___ (eat) in class. | eat | Don't + verbo base.
F: Let's ___ (have) lunch together. | have | Let's + verbo base.
F: ___ (gira) right at the corner. | turn | Direcciones → imperativo.
F: ___ (no estés) sad. | don't be ~ do not be | Don't be + adjetivo.
F: Let's ___ watch TV tonight. (no) | not | Let's not.
F: ___ (llama) me tomorrow. | call | Imperativo = verbo base.
O: Please close the window. | Please + verbo.
O: Don't be late. | Don't be + adjetivo.
O: Let's go to the park. | Let's + verbo.
O: Turn left at the supermarket. | Imperativo para direcciones.
O: Don't forget your umbrella. | Don't + verbo.
O: Let's not watch TV tonight. | Let's not + verbo.
T: Escribe en negativo | Open the window. | Don't open the window. ~ Do not open the window. | Don't + verbo.
T: Escribe como propuesta con Let's | We can go to the cinema. | Let's go to the cinema. | Let's + verbo.
T: Escribe como orden | You must sit down. | Sit down. ~ Sit down, please. ~ Please sit down. | Imperativo = verbo base.
T: Escribe en negativo | Be noisy. | Don't be noisy. ~ Do not be noisy. | Don't be.
T: Escribe en negativo | Let's eat here. | Let's not eat here. | Let's not.
T: Escribe con please | Help me. | Please help me. ~ Help me, please. | Agrega please.
E: Not touch it! | Don't touch it! ~ Do not touch it! | Negativo → Don't.
E: Let's to go home. | Let's go home. | Let's + verbo sin to.
E: Opens the door. | Open the door. | Imperativo sin -s.
E: Don't is late. | Don't be late. | Don't + be.
E: Let's don't watch it. | Let's not watch it. | Negativo → Let's not.
E: Please to sit here. | Please sit here. | Imperativo sin to.`,
  },
]
