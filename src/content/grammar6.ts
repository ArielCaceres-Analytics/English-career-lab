// Etapa 6 del rediseño (General English): temas nuevos de Grammar B1.
// g25 present perfect con for/since/already/yet/just, g26 used to y pasado perfecto, g27 condicionales 0, 1 y 2,
// g28 oraciones relativas, g29 voz pasiva, g30 verbo + -ing o to, g31 modales de deducción,
// g32 estilo indirecto, g33 conectores.
// El orden en el módulo lo define TOPIC_ORDER en src/lib/course.ts.
export const grammar6 = [
  {
    id: 'g25',
    level: 'B1',
    title: 'Present perfect: for, since, already, yet, just',
    titleEs: 'Present perfect con for, since, already, yet y just; present perfect o pasado',
    theory: `**for / since** = algo que empezó en el pasado y sigue ahora:
*I have lived in Lima **for** ten years. She has worked here **since** 2020.*
**for** + duración (two years, a week) · **since** + punto de inicio (2020, Monday, I was a child)
Pregunta: **How long have you** lived here?

**just** = hace un momento: *I've just finished.* · **already** = ya (antes de lo esperado): *I've already eaten.*
**yet** = ya / todavía, al final, en preguntas y negativos: *Have you finished yet? I haven't finished yet.*

Con un momento terminado (yesterday, in 2019, last week) → **pasado simple**: *I moved here in 2015.*`,
    items: `
C: I have lived in this house ___ ten years. | *for ~ since ~ from | Duración → for.
C: She has worked at the hospital ___ 2019. | for ~ *since ~ during | Punto de inicio → since.
C: How long ___ you known Ana? | do ~ *have ~ did | How long + have + participio.
C: I've ___ finished my homework. Can I go out now? | yet ~ *just ~ since | Hace un momento → just.
C: Have you called your mom ___? | already ~ *yet ~ just | Pregunta → yet al final.
C: I haven't seen that movie ___. | *yet ~ already ~ just | Negativo → yet al final.
C: We've ___ bought the tickets, so don't worry. | yet ~ *already ~ since | Antes de lo esperado → already.
C: I ___ to Cusco in 2019. | have gone ~ *went ~ have been | Con fecha → pasado simple.
C: They ___ married for five years. | are ~ *have been ~ were | Sigue hasta hoy → have been + for.
C: He has had this car ___ he was twenty. | for ~ *since ~ ago | since + momento de inicio.
C: ___ you finished your coffee yet? | Did ~ *Have ~ Are | Present perfect → Have you…?
C: I ___ him since last Christmas. | didn't see ~ *haven't seen ~ don't see | since → present perfect.
F: I have studied English ___ three years. | for | Duración → for.
F: We have lived here ___ 2018. | since | Año de inicio → since.
F: I ___ (just / eat). I'm not hungry. Use the short form. | 've just eaten | have + just + participio.
F: Has the bus arrived ___? | yet | Pregunta → yet.
F: She ___ (already / leave). You can call her later. Use the short form. | 's already left | has + already + participio.
F: How long ___ you had your dog? | have | How long + have.
F: I ___ (not / finish) the book yet. | haven't finished ~ have not finished | Negativo + yet.
F: My parents ___ (meet) in 1995. | met | Con fecha → pasado simple.
F: He has been sick ___ Monday. | since | Día de inicio → since.
F: I ___ (know) Luis for a long time. Use the short form. | 've known | have + known.
O: I have lived in Lima for ten years. | have + participio + for.
O: She has worked here since 2020. | has + participio + since.
O: Have you finished your homework yet? | Have + sujeto + participio + yet.
O: I have just arrived home. | have + just + participio.
O: We have already seen this movie. | have + already + participio.
O: How long have you known her? | How long + have + you + participio.
T: Escribe con for | I started living here ten years ago. I still live here. | I have lived here for ten years. ~ I've lived here for ten years. | Sigue hasta hoy → have lived + for.
T: Escribe con since | She started working here in 2021. She still works here. | She has worked here since 2021. ~ She's worked here since 2021. | Punto de inicio → since.
T: Haz la pregunta con yet | You have finished the report. | Have you finished the report yet? | yet al final de la pregunta.
T: Escribe en negativo con yet | I have eaten lunch. | I haven't eaten lunch yet. ~ I have not eaten lunch yet. | Negativo + yet.
T: Escribe con just | I finished the exam a minute ago. | I have just finished the exam. ~ I've just finished the exam. | Hace un momento → have just.
T: Haz la pregunta con How long | You have lived in Arequipa. | How long have you lived in Arequipa? | How long + have + you.
E: I live here since 2015. | I have lived here since 2015. ~ I've lived here since 2015. | Sigue hasta hoy → present perfect.
E: I have known her since five years. | I have known her for five years. ~ I've known her for five years. | Duración → for.
E: Have you finished already yet? | Have you finished yet? | No se usan already y yet juntos.
E: I have seen him yesterday. | I saw him yesterday. | Con yesterday → pasado simple.
E: She hasn't called yet me. | She hasn't called me yet. | yet va al final.
E: How long do you know him? | How long have you known him? | How long + present perfect.`,
  },
  {
    id: 'g26',
    level: 'B1',
    title: 'Used to and the past perfect',
    titleEs: 'Used to (costumbres del pasado) y pasado perfecto para narrar',
    theory: `**used to** + verbo base = algo que hacías antes y ya no:
*I **used to** play soccer every day. She **used to** live in Cusco.*
Negativo: **didn't use to** · Pregunta: **Did** you **use to**…? (sin -d)

**Pasado perfecto** = **had + participio**: algo que pasó **antes** de otro momento del pasado:
*When I arrived, the movie **had** already **started**.*
*I was tired because I **hadn't slept** well.*
Útil para contar historias: pasado simple para la acción principal, pasado perfecto para lo de antes.`,
    items: `
C: When I was a child, I ___ play in the park every day. | use to ~ *used to ~ was used | Costumbre pasada → used to.
C: She ___ live in Cusco, but now she lives in Lima. | *used to ~ uses to ~ is used to | Ya no vive allí → used to.
C: Did you ___ have long hair? | used to ~ *use to ~ using to | Pregunta → Did you use to (sin -d).
C: I ___ like vegetables, but now I love them. | used not ~ *didn't use to ~ didn't used | Negativo → didn't use to.
C: When we arrived, the movie ___ already started. | has ~ *had ~ was | Antes de otro pasado → had + participio.
C: I was hungry because I ___ eaten all day. | haven't ~ *hadn't ~ didn't | Antes del momento pasado → hadn't eaten.
C: She ___ never seen the sea before that trip. | has ~ *had ~ was | Experiencia antes de un momento pasado → had.
C: My grandparents used to ___ in the country. | lived ~ *live ~ living | used to + verbo base.
C: When I got to the station, the train ___. | left ~ *had left ~ has left | Se fue antes de que llegaras → had left.
C: There ___ to be a cinema here. Now it's a bank. | use ~ *used ~ uses | There used to be.
C: He told me he ___ lost his keys. | has ~ *had ~ have | Antes de told → had lost.
C: We ___ go to the beach every summer when I was young. | *used to ~ are used to ~ use | Costumbre pasada → used to.
F: I ___ (use to / play) the guitar, but I stopped. | used to play | used to + verbo base.
F: ___ you use to walk to school? | did | Pregunta → Did you use to…?
F: My dad didn't ___ cook, but now he cooks every day. | use to | Negativo → didn't use to.
F: When I woke up, my parents ___ (already / go) to work. | had already gone | had + already + participio.
F: I couldn't pay because I ___ (forget) my wallet. | had forgotten | Antes de couldn't → had forgotten.
F: She was nervous because she ___ (never / fly) before. | had never flown | had + never + participio.
F: There ___ to be a lot of trees on this street. | used | There used to be.
F: By the time we arrived, the party ___ (finish). | had finished | Antes de arrived → had finished.
F: They ___ (not / see) each other for years when they met again. | hadn't seen ~ had not seen | Negativo → hadn't + participio.
F: I ___ (use to / be) very shy. | used to be | used to + be.
O: I used to play soccer every day. | used to + verbo base.
O: Did you use to live in Cusco? | Did + you + use to.
O: She didn't use to like coffee. | didn't use to + verbo.
O: When I arrived, the class had already started. | had + already + participio.
O: I was tired because I hadn't slept well. | hadn't + participio.
O: There used to be a market here. | There used to be.
T: Escribe con used to | When I was a child, I played outside every day. (now I don't) | I used to play outside every day. ~ When I was a child, I used to play outside every day. | Costumbre que ya no tienes → used to.
T: Haz la pregunta | You used to have a dog. | Did you use to have a dog? | Did + you + use to.
T: Escribe en negativo | She used to eat meat. | She didn't use to eat meat. ~ She did not use to eat meat. | didn't use to.
T: Une con pasado perfecto | The movie started. Then we arrived. (When we arrived, …) | When we arrived, the movie had started. ~ When we arrived, the movie had already started. | Lo primero → had + participio.
T: Une con because | I was hungry. I didn't eat breakfast before. | I was hungry because I hadn't eaten breakfast. ~ I was hungry because I had not eaten breakfast. | Antes → hadn't eaten.
T: Escribe con There used to be | There was a cinema here. Now there isn't. | There used to be a cinema here. | There used to be.
E: I use to play tennis when I was young. | I used to play tennis when I was young. | Pasado → used to.
E: Did you used to live here? | Did you use to live here? | Después de did → use to.
E: She used to lives in Cusco. | She used to live in Cusco. | used to + verbo base.
E: When I arrived, the bus has left. | When I arrived, the bus had left. | Antes de otro pasado → had left.
E: I was sad because I had lose my phone. | I was sad because I had lost my phone. | had + participio (lost).
E: I didn't used to like fish. | I didn't use to like fish. | Después de didn't → use to.`,
  },
  {
    id: 'g27',
    level: 'B1',
    title: 'Conditionals: zero, first and second',
    titleEs: 'Condicionales 0, 1 y 2: if + presente, if + pasado',
    theory: `**Condicional 0** (verdades, siempre pasa): **If** + presente, presente.
*If you heat ice, it melts. If I drink coffee at night, I don't sleep.*

**Condicional 1** (posible, futuro real): **If** + presente, **will** + verbo.
*If it rains tomorrow, we'll stay home. If you study, you'll pass.*

**Condicional 2** (imaginario o poco probable): **If** + pasado, **would** + verbo.
*If I had more money, I would travel. If I were you, I would rest.*

Nunca will ni would después de if. La coma va solo si if está al inicio. **unless** = if … not.`,
    items: `
C: If you heat water to 100 degrees, it ___. | *boils ~ will boiled ~ boiling | Condicional 0 → presente.
C: If it rains tomorrow, we ___ stay home. | *will ~ would ~ are | Condicional 1 → will.
C: If I ___ more money, I would buy a car. | have ~ *had ~ will have | Condicional 2 → if + pasado.
C: If I were you, I ___ see a doctor. | will ~ *would ~ am | Consejo imaginario → would.
C: If you ___ hard, you will pass the exam. | will study ~ *study ~ studied | Después de if → presente.
C: What would you do if you ___ the lottery? | win ~ *won ~ will win | Condicional 2 → pasado.
C: If she doesn't hurry, she ___ the bus. | *will miss ~ misses ~ would missed | Condicional 1 → will.
C: If I ___ you, I'd take the job. | am ~ *were ~ will be | If I were you.
C: I don't sleep well if I ___ coffee at night. | will drink ~ *drink ~ drank | Condicional 0 → presente.
C: We won't go to the beach ___ it's sunny. | if ~ *unless ~ when not | unless = if … not.
C: If I lived near the sea, I ___ swim every day. | will ~ *would ~ am | Condicional 2 → would.
C: If you ___ me, I'll help you. | will call ~ *call ~ called | Condicional 1 → if + presente.
F: If you mix red and white, you ___ (get) pink. | get | Condicional 0 → presente.
F: If it ___ (be) sunny tomorrow, we'll go to the beach. | is | Condicional 1 → if + presente.
F: If I ___ (have) a car, I would drive to work. | had | Condicional 2 → if + pasado.
F: If you don't leave now, you ___ (be) late. Use the short form. | 'll be | Condicional 1 → will.
F: If I were rich, I ___ (buy) a house by the beach. | would buy ~ 'd buy | Condicional 2 → would.
F: If I ___ (be) you, I would apologize. | were | If I were you.
F: What ___ you do if you lost your phone? | would | Condicional 2 → would.
F: She won't come ___ you invite her. | unless | unless = si no.
F: If he ___ (not / study), he won't pass. | doesn't study ~ does not study | Condicional 1 → if + presente.
F: If we ___ (live) in Cusco, we would see the mountains every day. | lived | Condicional 2 → pasado.
O: If it rains, we will stay home. | If + presente, will.
O: If I had more time, I would travel. | If + pasado, would.
O: If you heat ice, it melts. | Condicional 0.
O: What would you do if you won the lottery? | Pregunta con condicional 2.
O: If I were you, I would rest. | If I were you.
O: I won't go unless you come with me. | unless.
T: Escribe con el condicional 1 | Maybe it will rain. Then we will stay home. | If it rains, we will stay home. ~ If it rains, we'll stay home. ~ We will stay home if it rains. ~ We'll stay home if it rains. | If + presente, will.
T: Escribe con el condicional 2 | I don't have a car, so I don't drive to work. | If I had a car, I would drive to work. ~ If I had a car, I'd drive to work. | Imaginario → if + pasado, would.
T: Da un consejo con If I were you | You should see a doctor. | If I were you, I would see a doctor. ~ If I were you, I'd see a doctor. | If I were you, I would…
T: Escribe con unless | If you don't hurry, you will miss the bus. | Unless you hurry, you will miss the bus. ~ Unless you hurry, you'll miss the bus. ~ You will miss the bus unless you hurry. ~ You'll miss the bus unless you hurry. | unless = if … not.
T: Escribe con el condicional 0 | Every time I drink coffee at night, I can't sleep. | If I drink coffee at night, I can't sleep. | Siempre pasa → if + presente, presente.
T: Haz la pregunta con el condicional 2 | you / do / if / you / win the lottery | What would you do if you won the lottery? | What would you do if + pasado?
E: If it will rain, we will stay home. | If it rains, we will stay home. ~ If it rains, we'll stay home. | Después de if no va will.
E: If I would have money, I would travel. | If I had money, I would travel. ~ If I had money, I'd travel. | Después de if no va would.
E: If I am you, I would rest. | If I were you, I would rest. ~ If I were you, I'd rest. | If I were you.
E: If you study, you would pass. | If you study, you will pass. ~ If you study, you'll pass. | Condicional 1 → will.
E: If I had time, I will help you. | If I had time, I would help you. ~ If I had time, I'd help you. | Condicional 2 → would.
E: I won't go unless you don't come. | I won't go unless you come. | unless ya es negativo.`,
  },
  {
    id: 'g28',
    level: 'B1',
    title: 'Relative clauses: who, which, that, where',
    titleEs: 'Oraciones relativas: who, which, that, where, whose',
    theory: `Una oración relativa da información sobre un sustantivo:
**who** = personas: *The woman **who** lives next door is a doctor.*
**which** = cosas y animales: *The book **which** I bought is great.*
**that** = personas o cosas (más informal): *The phone **that** I lost was new.*
**where** = lugares: *This is the restaurant **where** we met.*
**whose** = de quien / cuyo: *That's the boy **whose** dog bit me.*

Si el relativo es el objeto, puedes omitirlo: *The book (that) I bought is great.*
No repitas el pronombre: *The man who **he** lives…* ✗`,
    items: `
C: The woman ___ lives next door is a nurse. | which ~ *who ~ where | Persona → who.
C: This is the phone ___ I bought yesterday. | who ~ *which ~ where | Cosa → which.
C: That's the restaurant ___ we had our first date. | which ~ who ~ *where | Lugar → where.
C: I have a friend ___ speaks four languages. | which ~ *who ~ whose | Persona → who.
C: The bus ___ goes to the airport leaves at 6. | who ~ *that ~ where | Cosa → that / which.
C: That's the man ___ car was stolen. | who ~ *whose ~ which | De quien → whose.
C: The city ___ I was born is very small. | which ~ *where ~ who | Lugar → where.
C: Do you know anyone ___ can fix my computer? | which ~ *who ~ where | Persona → who.
C: The movie ___ we saw last night was boring. | who ~ *that ~ where | Cosa → that.
C: She's the teacher ___ students always pass. | who ~ *whose ~ which | Sus alumnos → whose.
C: This is the park ___ I play soccer on Sundays. | which ~ *where ~ who | Lugar → where.
C: The cake ___ my mom made was delicious. | who ~ *which ~ whose | Cosa → which.
F: The man ___ helped me was very kind. | who ~ that | Persona → who / that.
F: I lost the bag ___ my sister gave me. | which ~ that | Cosa → which / that.
F: This is the hotel ___ we stayed last year. | where | Lugar → where.
F: She is the girl ___ brother plays in my team. | whose | De quien → whose.
F: A doctor is a person ___ helps sick people. | who ~ that | Definición de persona → who.
F: A fridge is a machine ___ keeps food cold. | which ~ that | Definición de cosa → which.
F: The beach ___ we went was beautiful. | where | Lugar → where.
F: The students ___ passed the exam were happy. | who ~ that | Personas → who.
F: That's the shop ___ sells cheap shoes. | which ~ that | Cosa → which / that.
F: I met a woman ___ husband is from Japan. | whose | De quien → whose.
O: The woman who lives next door is a doctor. | Sustantivo + who + verbo.
O: This is the book which I told you about. | Cosa → which.
O: That is the restaurant where we met. | Lugar → where.
O: I have a friend whose father is a pilot. | whose + sustantivo.
O: The phone that I lost was new. | Cosa → that.
O: A teacher is someone who helps people learn. | Definición → someone who.
T: Une con who | I have a friend. He lives in Canada. | I have a friend who lives in Canada. ~ I have a friend that lives in Canada. | Persona → who.
T: Une con which | I bought a jacket. It was very cheap. | I bought a jacket which was very cheap. ~ I bought a jacket that was very cheap. | Cosa → which.
T: Une con where | This is the school. I studied there. | This is the school where I studied. | Lugar → where (sin there).
T: Une con whose | That's the girl. Her cat is lost. | That's the girl whose cat is lost. ~ That is the girl whose cat is lost. | Su gato → whose.
T: Define con who | A waiter: he serves food in a restaurant. | A waiter is a person who serves food in a restaurant. ~ A waiter is someone who serves food in a restaurant. | Definición → a person who.
T: Une sin pronombre relativo | The movie was great. We saw it last night. | The movie we saw last night was great. ~ The movie that we saw last night was great. ~ The movie which we saw last night was great. | Relativo objeto → se puede omitir.
E: The man which called you is my uncle. | The man who called you is my uncle. ~ The man that called you is my uncle. | Persona → who.
E: The book who is on the table is mine. | The book which is on the table is mine. ~ The book that is on the table is mine. | Cosa → which.
E: This is the city which I was born. | This is the city where I was born. | Lugar → where.
E: The woman who she lives here is nice. | The woman who lives here is nice. | No repitas el pronombre.
E: That's the boy who his dog is lost. | That's the boy whose dog is lost. ~ That is the boy whose dog is lost. | De quien → whose.
E: This is the house where I live in it. | This is the house where I live. | Con where no repitas in it.`,
  },
  {
    id: 'g29',
    level: 'B1',
    title: 'The passive (present and past)',
    titleEs: 'Voz pasiva en presente y pasado',
    theory: `La **pasiva** se usa cuando importa la acción o el objeto, no quién la hace:
**am / is / are + participio** (presente): *English **is spoken** all over the world. These phones **are made** in China.*
**was / were + participio** (pasado): *The bridge **was built** in 1990. The thieves **were caught**.*
**by** + quien lo hizo (solo si importa): *The book was written **by** Vargas Llosa.*
Negativo: *isn't / wasn't + participio* · Pregunta: ***Is** it **made**…? **Where was** it **built**?*`,
    items: `
C: Spanish ___ in many countries. | speaks ~ *is spoken ~ is speak | Pasiva presente → is + participio.
C: These shoes ___ in Italy. | *are made ~ is made ~ are make | Plural → are + participio.
C: Machu Picchu ___ in the 15th century. | is built ~ *was built ~ built | Pasado → was + participio.
C: The thief ___ by the police yesterday. | *was caught ~ is caught ~ caught | Pasado → was caught.
C: My bike ___ last night! | stole ~ *was stolen ~ is stealing | Pasiva pasado → was stolen.
C: The windows ___ every week. | clean ~ *are cleaned ~ is cleaned | Plural presente → are cleaned.
C: This book was written ___ Gabriel García Márquez. | from ~ *by ~ of | Quién lo hizo → by.
C: ___ the letters sent yesterday? | Was ~ *Were ~ Did | Plural pasado → Were.
C: Coffee ___ in Peru. | grows ~ *is grown ~ is grow | Pasiva → is grown.
C: The party ___ because of the rain. | canceled ~ *was canceled ~ is canceling | Pasiva pasado → was canceled.
C: The museum ___ on Mondays. | *is closed ~ closes it ~ is close | Estado / pasiva → is closed.
C: The rooms ___ cleaned this morning. | was ~ *were ~ are | Plural pasado → were.
F: English ___ (speak) in Canada. | is spoken | Pasiva presente.
F: The pyramids ___ (build) thousands of years ago. | were built | Pasado plural → were built.
F: Our car ___ (repair) last week. | was repaired | Pasado singular → was repaired.
F: Breakfast ___ (serve) from 7 to 10. | is served | Pasiva presente.
F: The winners ___ (announce) yesterday. | were announced | Pasado plural.
F: The phone ___ (not / make) in Peru. | isn't made ~ is not made | Negativo → isn't + participio.
F: When ___ this church built? | was | Pregunta → When was…?
F: The emails ___ (send) this morning. | were sent | Pasado plural → were sent.
F: This song was written ___ a famous singer. | by | Quién lo hizo → by.
F: Credit cards ___ (accept) here. | are accepted | Pasiva presente plural.
O: English is spoken all over the world. | is + participio.
O: The bridge was built in 1990. | was + participio.
O: These cars are made in Japan. | are + participio.
O: The book was written by a Peruvian author. | was written by.
O: When was the museum opened? | When + was + sujeto + participio.
O: The windows are cleaned every week. | are + participio.
T: Escribe en pasiva | People speak Spanish in Mexico. | Spanish is spoken in Mexico. | is + participio.
T: Escribe en pasiva | Someone stole my wallet. | My wallet was stolen. | was + participio.
T: Escribe en pasiva con by | Picasso painted this picture. | This picture was painted by Picasso. | was painted by.
T: Escribe en pasiva | They make these bags by hand. | These bags are made by hand. | are + participio.
T: Haz la pregunta en pasiva | The bridge was built in 1990. (When…?) | When was the bridge built? | When + was + sujeto + participio.
T: Escribe en negativo | The car was repaired. | The car wasn't repaired. ~ The car was not repaired. | wasn't + participio.
E: Spanish is speak in Peru. | Spanish is spoken in Peru. | Participio: spoken.
E: The house was build in 1950. | The house was built in 1950. | Participio: built.
E: These phones is made in China. | These phones are made in China. | Plural → are.
E: My bag stolen yesterday. | My bag was stolen yesterday. | Falta was.
E: The book was written from Vargas Llosa. | The book was written by Vargas Llosa. | Quién lo hizo → by.
E: When the museum was opened? | When was the museum opened? | Orden: When + was + sujeto.`,
  },
  {
    id: 'g30',
    level: 'B1',
    title: 'Verb + -ing or to + infinitive',
    titleEs: 'Verbo + -ing o verbo + to (enjoy doing, want to do)',
    theory: `Algunos verbos van seguidos de **-ing**: **enjoy, finish, mind, avoid, stop, keep, suggest, practice, miss**
*I enjoy **cooking**. She finished **studying** at ten. Do you mind **waiting**?*

Otros van con **to + verbo**: **want, need, decide, hope, plan, promise, learn, agree, forget, would like**
*I want **to travel**. We decided **to stay**. I'm learning **to drive**.*

Después de una **preposición** siempre va **-ing**: *I'm interested **in learning**. Thanks **for helping** me. I'm good **at drawing**.*
**like / love / hate / start** aceptan las dos formas: *I like swimming / I like to swim.*`,
    items: `
C: I enjoy ___ in the morning. | to run ~ *running ~ run | enjoy + -ing.
C: She wants ___ a doctor. | being ~ *to be ~ be | want + to.
C: We decided ___ at home. | staying ~ *to stay ~ stay | decide + to.
C: Have you finished ___ the dishes? | to wash ~ *washing ~ wash | finish + -ing.
C: Do you mind ___ the window? | to open ~ *opening ~ open | mind + -ing.
C: I'm learning ___ the guitar. | playing ~ *to play ~ play | learn + to.
C: Thanks for ___ me. | help ~ *helping ~ to help | Después de preposición → -ing.
C: He's very good at ___. | to draw ~ *drawing ~ draw | at + -ing.
C: I hope ___ you soon. | seeing ~ *to see ~ see | hope + to.
C: You should avoid ___ too much sugar. | to eat ~ *eating ~ eat | avoid + -ing.
C: I miss ___ with my grandparents. | to live ~ *living ~ live | miss + -ing.
C: Don't forget ___ the door. | locking ~ *to lock ~ lock | forget + to (acordarte de hacer).
F: I really enjoy ___ (read) before bed. | reading | enjoy + -ing.
F: We need ___ (buy) some milk. | to buy | need + to.
F: She stopped ___ (smoke) last year. | smoking | stop + -ing (dejar de).
F: I'm interested in ___ (learn) Italian. | learning | in + -ing.
F: They plan ___ (travel) to Chile in July. | to travel | plan + to.
F: Would you like ___ (come) with us? | to come | would like + to.
F: He keeps ___ (call) me at night. | calling | keep + -ing.
F: I promise ___ (help) you tomorrow. | to help | promise + to.
F: She suggested ___ (go) to the beach. | going | suggest + -ing.
F: I'm tired of ___ (wait). | waiting | of + -ing.
O: I enjoy cooking for my friends. | enjoy + -ing.
O: We decided to stay at home. | decide + to.
O: Thanks for helping me with my homework. | for + -ing.
O: I want to learn to drive. | want + to, learn + to.
O: Do you mind waiting a few minutes? | mind + -ing.
O: She is good at playing chess. | at + -ing.
T: Completa con la forma correcta de swim | I love ___ in the sea. (dos formas) | I love swimming in the sea. ~ I love to swim in the sea. | love acepta -ing y to.
T: Escribe con enjoy | I like dancing very much. | I enjoy dancing. ~ I really enjoy dancing. | enjoy + -ing.
T: Escribe con decide | We will stay home. That's our decision. | We decided to stay home. ~ We have decided to stay home. ~ We've decided to stay home. | decide + to.
T: Escribe con stop | I don't eat meat now. I ate it before. | I stopped eating meat. ~ I have stopped eating meat. ~ I've stopped eating meat. | stop + -ing.
T: Escribe con Thanks for | You helped me. Thank you. | Thanks for helping me. ~ Thank you for helping me. | for + -ing.
T: Escribe con would like | I want to visit Japan. (más cortés) | I would like to visit Japan. ~ I'd like to visit Japan. | would like + to.
E: I enjoy to read. | I enjoy reading. | enjoy + -ing.
E: She wants going home. | She wants to go home. | want + to.
E: Thanks for help me. | Thanks for helping me. ~ Thank you for helping me. | Después de for → -ing.
E: I'm interested in learn English. | I'm interested in learning English. ~ I am interested in learning English. | in + -ing.
E: We decided going by bus. | We decided to go by bus. | decide + to.
E: Do you mind to wait? | Do you mind waiting? | mind + -ing.`,
  },
  {
    id: 'g31',
    level: 'B1',
    title: 'Modals of possibility and deduction',
    titleEs: 'Might, may, could, must y can\'t: posibilidad y deducción',
    theory: `**might / may / could** + verbo = quizás (posibilidad):
*It **might** rain later. I **may** go to the party. She **could** be at home.*
Negativo: **might not / may not** (no "couldn't" para "quizás no").

**must** + verbo = seguro que sí (deducción con pruebas): *She's been working all day. She **must** be tired.*
**can't** + verbo = seguro que no: *He just ate. He **can't** be hungry.*

Todos van con verbo base, sin to, y no cambian con he/she: *He might come* (no "mights").`,
    items: `
C: Take an umbrella. It ___ rain later. | *might ~ must ~ can't | Posibilidad → might.
C: She has worked twelve hours. She ___ be very tired. | might not ~ *must ~ can't | Seguro que sí → must.
C: He just had lunch. He ___ be hungry. | must ~ *can't ~ might | Seguro que no → can't.
C: I'm not sure. I ___ go to the party. | must ~ *may ~ can't | Quizás → may.
C: Ana isn't answering. She ___ be asleep. | *might ~ can't ~ mustn't | Posible explicación → might.
C: That ___ be Pedro. He's in Spain right now. | must ~ *can't ~ might | Imposible → can't.
C: The lights are on. They ___ be at home. | can't ~ *must ~ mightn't | Deducción con prueba → must.
C: We ___ not have time to visit the museum. | must ~ *might ~ can't | Posibilidad negativa → might not.
C: He ___ come tomorrow, but he isn't sure. | *may ~ must ~ can't | Posibilidad → may.
C: You've been walking all day. Your feet ___ hurt. | can't ~ *must ~ might not | Deducción → must.
C: This ___ be the right address. There's no house here! | must ~ *can't ~ may | Seguro que no → can't.
C: She ___ be at the gym. She usually goes on Mondays. | can't ~ *could ~ must not | Posibilidad → could.
F: It's cloudy. It ___ rain this afternoon. | might ~ may ~ could | Posibilidad → might / may.
F: They have three cars. They ___ be rich. | must | Deducción → must.
F: That ___ be true! It's impossible. | can't ~ cannot | Seguro que no → can't.
F: I ___ not come to class tomorrow. I'm sick. | might ~ may | Posibilidad negativa.
F: You ___ be Ana's sister. You look just like her! | must | Seguro que sí → must.
F: Don't wait for me. I ___ be late. | might ~ may ~ could | Posibilidad.
F: He ___ be at work. It's Sunday and the office is closed. | can't ~ cannot | Imposible → can't.
F: The baby is crying. She ___ be hungry. | must ~ might ~ may ~ could | Deducción / posibilidad.
F: We ___ go to Cusco in July, but we haven't decided. | might ~ may ~ could | Posibilidad.
F: You ___ be tired after that long trip. | must | Deducción → must.
O: It might rain this afternoon. | might + verbo base.
O: She must be at home now. | must be.
O: He can't be hungry. He just ate. | can't be.
O: I may not go to the party. | may not + verbo.
O: They could be in the park. | could be.
O: You must be very tired. | must be + adjetivo.
T: Escribe con might | Maybe it will snow tomorrow. | It might snow tomorrow. | Quizás → might.
T: Escribe con must | I'm sure she is at home. The lights are on. | She must be at home. | Seguro que sí → must.
T: Escribe con can't | I'm sure he isn't Peruvian. He doesn't speak Spanish. | He can't be Peruvian. ~ He cannot be Peruvian. | Seguro que no → can't.
T: Escribe con may not | Maybe I won't come tomorrow. | I may not come tomorrow. | Quizás no → may not.
T: Escribe con must | I'm sure you are tired. You worked all day. | You must be tired. | Deducción → must.
T: Escribe con might not | Maybe we won't have time. | We might not have time. | Quizás no → might not.
E: It might to rain. | It might rain. | Sin to después de might.
E: She musts be tired. | She must be tired. | must no cambia con she.
E: He can't to be at home. | He can't be at home. ~ He cannot be at home. | Sin to después de can't.
E: I don't might come. | I might not come. | Negativo → might not.
E: They must are in the park. | They must be in the park. | must + verbo base (be).
E: She mays go to the party. | She may go to the party. | may no cambia con she.`,
  },
  {
    id: 'g32',
    level: 'B1',
    title: 'Reported speech',
    titleEs: 'Estilo indirecto: said, told, asked',
    theory: `Para contar lo que dijo otra persona, el verbo suele ir **un paso al pasado**:
"I **am** tired." → She **said** (that) she **was** tired.
"I **like** pizza." → He said he **liked** pizza.
"I **will** call you." → She said she **would** call me.
"I **can** help." → He said he **could** help.
"I **went** home." → She said she **had gone** home (o *went*, en conversación).

**say** + lo dicho: *She said she was tired.* · **tell** + persona: *She **told me** she was tired.*
Preguntas: **asked** + if / wh-word, en orden de afirmación: "Where do you live?" → He asked me **where I lived**.
Órdenes: **told / asked** + persona + **to**: "Sit down." → She told me **to sit** down.`,
    items: `
C: "I am hungry." → She said she ___ hungry. | is ~ *was ~ were | am → was.
C: "I like soccer." → He said he ___ soccer. | likes ~ *liked ~ like | Presente → pasado.
C: "I will help you." → She said she ___ help me. | will ~ *would ~ wills | will → would.
C: She ___ me she was busy. | said ~ *told ~ asked | told + persona.
C: He ___ that he was tired. | told ~ *said ~ asked | said + lo dicho (sin persona).
C: "Where do you live?" → She asked me where I ___. | do live ~ *lived ~ did live | Pregunta indirecta: sin do, pasado.
C: "Can you swim?" → He asked me ___ I could swim. | that ~ *if ~ what | Pregunta de sí/no → if.
C: "Close the door." → My mom told me ___ the door. | close ~ *to close ~ closing | Orden → told + persona + to.
C: "I can drive." → She said she ___ drive. | can ~ *could ~ cans | can → could.
C: "We are leaving." → They said they ___ leaving. | are ~ *were ~ was | are → were.
C: "Don't be late." → The teacher told us ___ late. | don't be ~ *not to be ~ to not being | Orden negativa → not to.
C: "What time is it?" → He asked me what time ___. | is it ~ *it was ~ was it | Orden de afirmación: it was.
F: "I'm tired." → She said she ___ tired. | was | am → was.
F: "I live in Lima." → He said he ___ in Lima. | lived | live → lived.
F: "I'll call you." → She said she ___ call me. | would | will → would.
F: He ___ me he would be late. | told | told + persona.
F: She ___ that she liked the movie. | said | said + that.
F: "Are you OK?" → He asked me ___ I was OK. | if ~ whether | Sí/no → if.
F: "Please sit down." → The doctor asked me ___ sit down. | to | asked + persona + to.
F: "I can't come." → She said she ___ come. | couldn't ~ could not | can't → couldn't.
F: "Where is the station?" → A tourist asked me where the station ___. | was | Orden de afirmación + pasado.
F: "Don't touch it." → He told me ___ touch it. | not to | Orden negativa → not to.
O: She said that she was tired. | said + that + pasado.
O: He told me he would call later. | told + persona + would.
O: She asked me where I lived. | asked + wh + sujeto + verbo.
O: He asked if I could help him. | asked + if.
O: My mom told me to clean my room. | told + persona + to.
O: The teacher told us not to talk. | told + persona + not to.
T: Pasa a estilo indirecto (She said…) | "I am happy." | She said she was happy. ~ She said that she was happy. | am → was.
T: Pasa a estilo indirecto (He told me…) | "I will come tomorrow." | He told me he would come tomorrow. ~ He told me that he would come tomorrow. ~ He told me he would come the next day. | will → would.
T: Pasa a estilo indirecto (She asked me…) | "Where do you work?" | She asked me where I worked. | Sin do; orden de afirmación.
T: Pasa a estilo indirecto (He asked me…) | "Do you like coffee?" | He asked me if I liked coffee. ~ He asked me whether I liked coffee. | Sí/no → if.
T: Pasa a estilo indirecto (She told me…) | "Wait here." | She told me to wait here. ~ She told me to wait there. | Orden → told + persona + to.
T: Pasa a estilo indirecto (They said…) | "We can't come." | They said they couldn't come. ~ They said that they couldn't come. ~ They said they could not come. | can't → couldn't.
E: She said me she was tired. | She told me she was tired. ~ She said she was tired. | said no lleva persona; usa told me.
E: He told that he was busy. | He said that he was busy. ~ He said he was busy. ~ He told me that he was busy. | told necesita persona.
E: She asked me where did I live. | She asked me where I lived. | Pregunta indirecta sin did.
E: He asked me if I can swim. | He asked me if I could swim. | can → could.
E: My mom told me clean my room. | My mom told me to clean my room. | told + persona + to.
E: The teacher told us to not talk. | The teacher told us not to talk. | not va antes de to.`,
  },
  {
    id: 'g33',
    level: 'B1',
    title: 'Linking words',
    titleEs: 'Conectores: because, so, although, however, while, unless',
    theory: `Los conectores unen ideas y hacen que tu texto suene natural:
**because** (porque) + causa: *I stayed home **because** it was raining.*
**so** (así que) + resultado: *It was raining, **so** I stayed home.*
**although** (aunque) + contraste dentro de la oración: ***Although** it was cold, we went to the beach.*
**however** (sin embargo) + contraste en una oración nueva: *It was cold. **However**, we went to the beach.*
**but** (pero) une dos partes: *It was cold, **but** we went.*
**while** = mientras · **unless** = a menos que · **because of** + sustantivo: *because of the rain*
Para ordenar: **first, then, after that, finally**.`,
    items: `
C: I was late ___ there was a lot of traffic. | so ~ *because ~ however | Causa → because.
C: It was late, ___ we took a taxi. | because ~ *so ~ although | Resultado → so.
C: ___ it was raining, we played soccer. | However ~ *Although ~ Because | Contraste en la misma oración → although.
C: The hotel was expensive. ___, it was very nice. | Although ~ *However ~ So | Contraste en oración nueva → However.
C: The flight was canceled ___ the storm. | because ~ *because of ~ so | Sustantivo → because of.
C: I listen to music ___ I'm running. | unless ~ *while ~ so | Mientras → while.
C: You won't pass ___ you study. | because ~ *unless ~ while | A menos que → unless.
C: ___, open the box. Then, read the instructions. | Finally ~ *First ~ However | Para empezar → First.
C: She is very rich, ___ she isn't happy. | so ~ *but ~ because | Contraste → but.
C: I didn't go to work ___ I was sick. | so ~ *because ~ although | Causa → because.
C: He studied a lot. ___, he failed the exam. | So ~ *However ~ Because | Contraste → However.
C: We stayed inside ___ the cold weather. | because ~ *because of ~ although | Sustantivo → because of.
F: I'm hungry, ___ I'm going to make a sandwich. | so | Resultado → so.
F: She was happy ___ she passed the exam. | because | Causa → because.
F: ___ he was tired, he went to the party. | although ~ though ~ even though | Contraste → although.
F: The food was good. ___, the service was slow. | however | Contraste en oración nueva → However.
F: We canceled the trip because ___ the rain. | of | because of + sustantivo.
F: Don't call me ___ it's important. | unless | A menos que → unless.
F: ___ I was cooking, my brother set the table. | while | Mientras → while.
F: First, wash the rice. ___, put it in the pot. | then ~ after that ~ next | Secuencia → then.
F: I like Lima, ___ I prefer Arequipa. | but | Contraste → but.
F: It's a small city. ___, it has great restaurants. | however | Contraste → However.
O: I stayed home because it was raining. | because + causa.
O: It was raining, so I stayed home. | so + resultado.
O: Although it was cold, we went to the beach. | Although + contraste, oración.
O: The hotel was old. However, it was clean. | However al inicio + coma.
O: The game was canceled because of the rain. | because of + sustantivo.
O: I won't go unless you come with me. | unless.
T: Une con because | I took a taxi. I was late. | I took a taxi because I was late. | because + causa.
T: Une con so | It was cold. I wore a jacket. | It was cold, so I wore a jacket. | so + resultado.
T: Une con although | It was expensive. I bought it. | Although it was expensive, I bought it. ~ I bought it although it was expensive. | although + contraste.
T: Escribe la segunda oración con However | The movie was long. It was very good. | The movie was long. However, it was very good. | However + coma.
T: Usa because of | The flight was late. There was fog. (fog) | The flight was late because of the fog. | because of + sustantivo.
T: Une con while | My mom was cooking. I was studying. | While my mom was cooking, I was studying. ~ I was studying while my mom was cooking. | while + acción en progreso.
E: I was tired, because I went to bed. | I was tired, so I went to bed. | Resultado → so.
E: Although it was cold, but we went out. | Although it was cold, we went out. | No uses although y but juntos.
E: We stayed home because the rain. | We stayed home because of the rain. | Sustantivo → because of.
E: However the food was good, the service was slow. | Although the food was good, the service was slow. ~ The food was good. However, the service was slow. | Al inicio de la oración, para contrastar dentro de ella → Although.
E: I won't go unless you don't come. | I won't go unless you come. | unless ya es negativo.
E: Because I was sick so I stayed home. | Because I was sick, I stayed home. ~ I was sick, so I stayed home. | No uses because y so juntos.`,
  },
]
