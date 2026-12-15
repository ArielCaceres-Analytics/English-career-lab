// Etapa 5 del rediseño (General English): temas nuevos de Grammar A2.
// g21 comparativos y superlativos, g22 pasado continuo, g23 present perfect (experiencias),
// g24 adverbios de modo, too y enough.
// El orden en el módulo lo define TOPIC_ORDER en src/lib/course.ts.
export const grammar5 = [
  {
    id: 'g21',
    level: 'A2',
    title: 'Comparatives and superlatives',
    titleEs: 'Comparativos y superlativos: más grande que, el más grande',
    theory: `**Comparativo** (comparar dos cosas) + **than**:
Adjetivo corto → **-er**: *cheap → cheaper, big → bigger, easy → easier*
Adjetivo largo → **more**: *expensive → more expensive, interesting → more interesting*
*Lima is bigger than Cusco. This phone is more expensive than that one.*

**Superlativo** (el más … de un grupo) con **the**:
Corto → **the -est**: *the cheapest, the biggest, the easiest* · Largo → **the most**: *the most expensive*
Irregulares: **good → better → the best**, **bad → worse → the worst**, **far → farther → the farthest**.
**as … as** = tan … como: *My brother is as tall as my dad.*`,
    items: `
C: My sister is ___ than me. | *taller ~ more tall ~ tallest | Adjetivo corto → -er + than.
C: This bag is ___ than that one. | cheap ~ *cheaper ~ more cheap | Comparativo de cheap → cheaper.
C: English is ___ than Chinese for me. | *easier ~ more easy ~ easyer | easy → easier (la y cambia a i).
C: A car is ___ than a bike. | *more expensive ~ expensiver ~ most expensive | Adjetivo largo → more.
C: Today is ___ than yesterday. | *hotter ~ hoter ~ more hot | hot → hotter (se dobla la t).
C: This is ___ restaurant in town. | the better ~ *the best ~ the most good | good → the best.
C: Mount Everest is ___ mountain in the world. | the higher ~ *the highest ~ the most high | Superlativo corto → the -est.
C: That was ___ movie of the year. | *the most interesting ~ the interestingest ~ most interesting | Adjetivo largo → the most.
C: My cold is ___ today. I feel terrible. | *worse ~ badder ~ more bad | bad → worse.
C: Who is ___ person in your family? | *the oldest ~ the older ~ oldest than | Superlativo → the oldest.
C: My brother is as tall ___ my dad. | than ~ *as ~ like | as … as = tan … como.
C: Your house is ___ from the school than mine. | *farther ~ more far ~ farest | far → farther.
F: Cusco is ___ (cold) than Lima. | colder | Corto → -er.
F: My new phone is ___ (good) than my old phone. | better | good → better.
F: The bus is ___ (slow) than the train. | slower | Corto → -er.
F: This test is ___ (difficult) than the last one. | more difficult | Largo → more.
F: Sunday is ___ (busy) day at the market. | the busiest | busy → the busiest.
F: Who is ___ (funny) person in your class? | the funniest | funny → the funniest.
F: This is ___ (beautiful) beach in Peru. | the most beautiful | Largo → the most.
F: Monday is ___ (bad) day of the week for me. | the worst | bad → the worst.
F: My room is ___ (big) than my sister's room. | bigger | big → bigger (se dobla la g).
F: Pedro is as old ___ Luis. They are both 20. | as | as … as.
O: My brother is taller than me. | Sujeto + is + -er + than.
O: This is the best pizza in town. | the best + sustantivo.
O: The city is more expensive than the country. | more + adjetivo largo + than.
O: Who is the youngest in your family? | the + -est.
O: My bag is as heavy as your bag. | as + adjetivo + as.
O: Today is colder than yesterday. | -er + than.
T: Compara con than | Lima is big. Arequipa is small. | Lima is bigger than Arequipa. | big → bigger than.
T: Compara con than | The red shirt costs 50 soles. The blue shirt costs 30. | The red shirt is more expensive than the blue shirt. ~ The red shirt is more expensive than the blue one. | Largo → more expensive than.
T: Escribe el superlativo | It is a cheap restaurant. (in the city) | It is the cheapest restaurant in the city. ~ It's the cheapest restaurant in the city. | cheap → the cheapest.
T: Escribe el superlativo | She is a good student. (in the class) | She is the best student in the class. ~ She's the best student in the class. | good → the best.
T: Usa as … as | My cat is small. Your cat is small too. | My cat is as small as your cat. | Iguales → as … as.
T: Escribe el comparativo | The weather is bad today. (than yesterday) | The weather is worse today than yesterday. ~ The weather is worse than yesterday. | bad → worse.
E: She is more tall than her mother. | She is taller than her mother. ~ She's taller than her mother. | Adjetivo corto → -er, sin more.
E: This book is interestinger than that one. | This book is more interesting than that one. | Adjetivo largo → more.
E: He is the most fast runner in the team. | He is the fastest runner in the team. ~ He's the fastest runner in the team. | Corto → the -est.
E: My car is gooder than yours. | My car is better than yours. | good → better.
E: She is older that me. | She is older than me. ~ She's older than me. | Comparativo + than, no "that".
E: It is the more expensive hotel in the city. | It is the most expensive hotel in the city. ~ It's the most expensive hotel in the city. | Superlativo → the most.`,
  },
  {
    id: 'g22',
    level: 'A2',
    title: 'Past continuous',
    titleEs: 'Pasado continuo: lo que estabas haciendo',
    theory: `**was / were + verbo-ing** = una acción en progreso en un momento del pasado:
*At 8 p.m. I was watching TV. They were playing soccer.*
Negativo: **wasn't / weren't + -ing** · Pregunta: **Was** she **sleeping**? **What were** you **doing**?

Con el pasado simple: una acción larga (pasado continuo) se interrumpe por una corta (pasado simple):
*I was taking a shower **when** the phone **rang**.*
**While** + pasado continuo: *While I was cooking, my sister was studying.*`,
    items: `
C: At 9 p.m. I ___ TV. | *was watching ~ were watching ~ watched to | I → was + -ing.
C: They ___ soccer in the park. | was playing ~ *were playing ~ were play | They → were + -ing.
C: She ___ when I called. | *was sleeping ~ were sleeping ~ was sleep | She → was + -ing.
C: What ___ you doing at 7 o'clock? | was ~ *were ~ did | you → were.
C: It ___ raining, so we stayed home. | *was ~ were ~ is | It → was.
C: I was cooking when the phone ___. | was ringing ~ *rang ~ rings | Acción corta → pasado simple.
C: We ___ dinner when the lights went out. | *were having ~ had having ~ was having | We → were + -ing.
C: ___ he working at 10 yesterday? | *Was ~ Were ~ Did | Pregunta: Was + he.
C: I ___ listening. Can you repeat that? | *wasn't ~ weren't ~ didn't | Negativo con I → wasn't.
C: While I ___ walking home, I saw an old friend. | *was ~ were ~ am | While + pasado continuo.
C: The children ___ sleeping when we arrived. | wasn't ~ *weren't ~ didn't | children (plural) → weren't.
C: What was she doing? — She ___ a book. | *was reading ~ read ~ were reading | Respuesta en pasado continuo.
F: I ___ (read) a book at 10 last night. | was reading | I → was + -ing.
F: My parents ___ (watch) a movie. | were watching | plural → were + -ing.
F: She ___ (not / listen) to the teacher. | wasn't listening ~ was not listening | Negativo: wasn't + -ing.
F: ___ you sleeping when I called? | were | you → Were.
F: It ___ (snow) in the mountains. | was snowing | It → was + -ing.
F: We ___ (not / wait) for the bus. We were walking. | weren't waiting ~ were not waiting | Negativo plural.
F: What ___ he doing at the party? | was | he → was.
F: I was taking a shower when the doorbell ___ (ring). | rang | Acción corta → pasado simple.
F: While she ___ (cook), I set the table. | was cooking | While + pasado continuo.
F: They ___ (run) in the park at 6 a.m. | were running | run → running.
O: I was watching TV at 9 p.m. | was + -ing.
O: What were you doing last night? | What + were + you + -ing.
O: She was sleeping when I arrived. | Larga (was + -ing) + when + corta.
O: We weren't playing video games. | weren't + -ing.
O: It was raining all morning. | It was + -ing.
O: Were they studying at the library? | Were + sujeto + -ing.
T: Escribe en pasado continuo | I cook dinner. (at 7 yesterday) | I was cooking dinner at 7 yesterday. | I → was + -ing.
T: Pasa a negativo | They were dancing. | They weren't dancing. ~ They were not dancing. | were → weren't.
T: Haz la pregunta | She was working at 8. | Was she working at 8? | Was va antes del sujeto.
T: Pregunta con What | You were doing something at 6 p.m. | What were you doing at 6 p.m.? | What + were + you + -ing.
T: Une con when | I was walking. I saw a dog. | I was walking when I saw a dog. | Larga + when + corta.
T: Une con while | I was studying. My brother was playing. | While I was studying, my brother was playing. ~ My brother was playing while I was studying. | While + pasado continuo.
E: I were watching TV. | I was watching TV. | I → was.
E: They was playing outside. | They were playing outside. | They → were.
E: She was cook dinner at 7. | She was cooking dinner at 7. | was + -ing.
E: What you were doing? | What were you doing? | Orden: What + were + you.
E: I was study when you called. | I was studying when you called. | was + -ing.
E: He wasn't listen to me. | He wasn't listening to me. ~ He was not listening to me. | wasn't + -ing.`,
  },
  {
    id: 'g23',
    level: 'A2',
    title: 'Present perfect: experiences (ever, never)',
    titleEs: 'Present perfect para experiencias: ever, never',
    theory: `**have / has + participio** = experiencias de tu vida, sin decir cuándo:
*I have been to Cusco. She has tried ceviche. I've never seen snow.*
Participio regular = **-ed** (*visited, tried*). Irregulares: *be → been, see → seen, eat → eaten, go → been/gone, do → done, ride → ridden, meet → met, have → had*.
Pregunta con **ever**: *Have you ever been to Mexico?* — *Yes, I have. / No, I haven't.*
**never** = nunca: *I have never flown.* (sin "not")
Si dices **cuándo** (yesterday, in 2020, last year) → **pasado simple**: *I went there in 2020.*`,
    items: `
C: I ___ been to Arequipa. | *have ~ has ~ am | I → have + participio.
C: She ___ tried sushi. | have ~ *has ~ is | She → has.
C: ___ you ever seen snow? | Did ~ *Have ~ Are | Experiencia → Have you ever…?
C: I have never ___ a horse. | rode ~ *ridden ~ ride | ride → ridden.
C: Have you ever been to Brazil? — Yes, I ___. | did ~ *have ~ am | Respuesta corta: Yes, I have.
C: He has never ___ on a plane. | *flown ~ flew ~ fly | fly → flown.
C: We ___ visited Machu Picchu. | *have ~ has ~ was | We → have.
C: I ___ to Cusco in 2022. | have been ~ *went ~ have gone | Con fecha → pasado simple.
C: Has she ever ___ a famous person? | *met ~ meet ~ meeting | meet → met.
C: I've ___ tried octopus. | ever ~ *never ~ no | I've never… = nunca.
C: Have they ever ___ in a band? | *played ~ play ~ playing | Regular → -ed.
C: My parents ___ never been to Europe. | has ~ *have ~ are | plural → have.
F: I ___ (see) this movie three times. Use the short form. | 've seen | have + participio (see → seen).
F: She ___ (be) to Mexico twice. Use the short form. | 's been | has been.
F: Have you ever ___ (eat) ceviche? | eaten | eat → eaten.
F: I have never ___ (drive) a car. | driven | drive → driven.
F: ___ your brother ever lived in another country? | has | he → Has.
F: We ___ (not / see) the new museum. | haven't seen ~ have not seen | Negativo: haven't.
F: Have you ever ___ (lose) your phone? | lost | lose → lost.
F: He ___ (never / ride) a bike. | has never ridden | has never + participio.
F: I ___ (go) to the beach yesterday. | went | Con yesterday → pasado simple.
F: Have you ever ___ (do) yoga? | done | do → done.
O: I have been to Cusco. | have + been.
O: Have you ever tried ceviche? | Have + you + ever + participio.
O: She has never seen the sea. | has + never + participio.
O: We have visited many museums. | have + participio regular.
O: Has he ever met a famous singer? | Has + he + ever + participio.
O: I have never eaten sushi. | have + never + eaten.
T: Haz la pregunta con ever | You have been to Chile. | Have you ever been to Chile? | Have + you + ever + participio.
T: Escribe con never | I have not seen snow. | I have never seen snow. ~ I've never seen snow. | never en lugar de not.
T: Escribe en present perfect | She visits Lima. (experiencia) | She has visited Lima. ~ She's visited Lima. | She → has + participio.
T: Escribe la respuesta corta afirmativa | Have you ever played tennis? | Yes, I have. | Yes, I have (sin participio).
T: Escribe la respuesta corta negativa | Has she ever been to Spain? | No, she hasn't. ~ No, she has not. | No, she hasn't.
T: Escribe con la fecha en pasado simple | I have been to Iquitos. (in 2021) | I went to Iquitos in 2021. | Con fecha → pasado simple.
E: I have went to Cusco. | I have been to Cusco. ~ I've been to Cusco. | have + participio (been), no pasado.
E: She have seen that movie. | She has seen that movie. ~ She's seen that movie. | She → has.
E: Did you ever eat sushi? | Have you ever eaten sushi? | Experiencia → Have you ever + participio.
E: I haven't never been there. | I have never been there. ~ I've never been there. ~ I haven't ever been there. | No se usa doble negación.
E: I have visited Lima last year. | I visited Lima last year. | Con last year → pasado simple.
E: Have you ever eat ceviche? | Have you ever eaten ceviche? | eat → eaten.`,
  },
  {
    id: 'g24',
    level: 'A2',
    title: 'Adverbs of manner, too and enough',
    titleEs: 'Adverbios de modo (-ly), too y enough',
    theory: `**Adverbio de modo** = cómo haces algo. Adjetivo + **-ly**: *slow → slowly, careful → carefully, quiet → quietly, easy → easily*
Va después del verbo (o del objeto): *She speaks slowly. He drives the car carefully.*
Irregulares: **good → well**, **fast → fast**, **hard → hard**, **late → late**.

**too** + adjetivo = demasiado (un problema): *This coffee is too hot. I can't drink it.*
adjetivo + **enough** = suficiente: *I'm not old enough to drive.*
**enough** + sustantivo: *We don't have enough chairs.*`,
    items: `
C: Please speak ___. I'm learning English. | slow ~ *slowly ~ slowlier | Cómo hablas → adverbio (-ly).
C: She sings very ___. | good ~ *well ~ goodly | good → well.
C: He drives ___. He never has accidents. | careful ~ *carefully ~ carefuly | careful → carefully.
C: Don't run! Walk ___. | quiet ~ *quietly ~ quietlly | Adverbio → quietly.
C: The soup is ___ hot. I can't eat it. | enough ~ *too ~ very enough | Demasiado → too.
C: I'm not tall ___ to play basketball. | too ~ *enough ~ very | Adjetivo + enough.
C: We don't have ___ money for a taxi. | *enough ~ too ~ too much enough | enough + sustantivo.
C: He works very ___. | hardly ~ *hard ~ hardy | hard → hard (no cambia).
C: She answered the question ___. | easy ~ *easily ~ easyly | easy → easily.
C: This T-shirt is ___ small for me. I need a bigger one. | *too ~ enough ~ to | Problema → too.
C: Is the water warm ___ for swimming? | too ~ *enough ~ very | Adjetivo + enough.
C: My grandmother walks ___. | *slowly ~ slow ~ slowlly | Cómo camina → slowly.
F: Please drive ___ (careful). | carefully | careful → carefully.
F: My brother plays the guitar very ___ (good). | well | good → well.
F: The baby is sleeping. Please talk ___ (quiet). | quietly | quiet → quietly.
F: She runs very ___ (fast). | fast | fast → fast.
F: I can't carry this box. It's ___ heavy. | too | Demasiado → too.
F: Are you old ___ to vote? | enough | Adjetivo + enough.
F: We have ___ food for everyone. Don't buy more. | enough | enough + sustantivo.
F: He finished the test ___ (easy). | easily | easy → easily.
F: The children played ___ (happy) in the garden. | happily | happy → happily.
F: It's ___ late to call her. She's sleeping. | too | Demasiado → too.
O: She speaks English very well. | verbo + objeto + well.
O: Please close the door quietly. | Adverbio al final.
O: This coffee is too hot. | too + adjetivo.
O: I'm not old enough to drive. | adjetivo + enough + to.
O: We don't have enough chairs. | enough + sustantivo.
O: He drives very carefully. | very + adverbio.
T: Escribe con un adverbio | She is a careful driver. | She drives carefully. | careful → carefully.
T: Escribe con un adverbio | He is a good swimmer. | He swims well. | good → well.
T: Escribe con too | The shoes are very small. I can't wear them. | The shoes are too small. | Problema → too.
T: Escribe con enough (negativo) | I am too young to drive. | I am not old enough to drive. ~ I'm not old enough to drive. | too young = not old enough.
T: Escribe con un adverbio | She is a fast runner. | She runs fast. | fast → fast.
T: Escribe con enough | We need more chairs. (We don't have…) | We don't have enough chairs. ~ We do not have enough chairs. | enough + sustantivo.
E: He speaks English very good. | He speaks English very well. | Con verbos → well.
E: Please speak slow. | Please speak slowly. | Adverbio → slowly.
E: She drives very carefull. | She drives very carefully. | careful → carefully.
E: The tea is enough hot. | The tea is hot enough. | Adjetivo + enough.
E: I am too much tired to walk. | I am too tired to walk. ~ I'm too tired to walk. | too + adjetivo, sin much.
E: We don't have chairs enough. | We don't have enough chairs. ~ We do not have enough chairs. | enough va antes del sustantivo.`,
  },
]
