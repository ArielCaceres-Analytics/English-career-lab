// Fase 1 · Quincenas 1 y 2. Formato de ejercicios: ver src/lib/parse.ts
export const grammar1 = [
  {
    id: 'g01',
    level: 'A1',
    title: 'Verb to be (am / is / are)',
    titleEs: 'El verbo "to be": ser y estar',
    theory: `"To be" significa **ser** o **estar**. Tiene tres formas en presente:
- **I am** (I'm) → yo soy/estoy
- **He / She / It is** (he's, she's, it's)
- **You / We / They are** (you're, we're, they're)

Negativo: agrega **not** → *I'm not*, *she isn't*, *they aren't*.
Pregunta: invierte el orden → *Are you a data analyst?* *Is it ready?*

Ojo: en inglés la edad usa "to be": **I am 28 years old** (no "I have 28 years").`,
    items: `
C: I ___ a data analyst. | *am ~ is ~ are | Con "I" siempre se usa "am".
C: She ___ from Lima. | am ~ *is ~ are | Con he/she/it se usa "is".
C: They ___ my friends. | am ~ is ~ *are | Con you/we/they se usa "are".
C: ___ you hungry? | Is ~ Am ~ *Are | En preguntas el verbo va primero: Are you…?
C: The coffee ___ hot. | *is ~ are ~ am | "The coffee" = it, por eso "is".
C: The keys ___ on the table. | is ~ *are ~ am | "The keys" es plural (they), por eso "are".
C: We ___ not at home today. | is ~ am ~ *are | Con "we" se usa "are": we are not = we aren't.
C: ___ the bank open? | *Is ~ Are ~ Am | "The bank" es singular (it): Is the bank open?
C: My name ___ Ariel. | am ~ *is ~ are | "My name" = it → is.
C: I ___ 28 years old. | have ~ *am ~ has | La edad se dice con "to be", no con "have".
C: How old ___ you? | is ~ *are ~ am | Con "you" siempre "are".
F: I ___ (be) from Peru. | am ~ 'm | Con "I" usamos "am".
F: He ___ (be) my brother. | is ~ 's | He → is.
F: You ___ (be) very good at soccer. | are ~ 're | You → are.
F: The food ___ (be) very good. | is ~ 's | "The food" es singular (it) → is.
F: My parents ___ (be) from Cusco. | are | Plural → are.
F: ___ (be) she a teacher? | is | Pregunta con she → Is she…?
F: I ___ (be / negativo) tired. | am not ~ 'm not | Negativo con I: I am not / I'm not. (No existe "amn't").
F: They ___ (be / negativo) at home. | are not ~ aren't ~ 're not | Negativo plural: are not = aren't.
F: It ___ (be / negativo) a big city. | is not ~ isn't ~ 's not | Negativo singular: is not = isn't.
F: ___ (be) the shops open? | are | "The shops" es plural → Are.
O: I am a data analyst. | Sujeto + am + profesión.
O: She is not at home. | Sujeto + is + not + lugar.
O: Are you from Lima? | Pregunta: Are + you + resto.
O: The restaurant is open. | Sujeto + is + adjetivo.
O: Is the class at ten? | Pregunta: Is + sujeto + resto.
O: We are not ready yet. | Negativo: are not.
T: Escribe en negativo | I am a teacher. | I am not a teacher. ~ I'm not a teacher. | Agrega "not" después de "am".
T: Escribe en negativo | She is from Mexico. | She is not from Mexico. ~ She isn't from Mexico. ~ She's not from Mexico. | Agrega "not" después de "is".
T: Escribe la pregunta | You are a data analyst. | Are you a data analyst? | Invierte: Are + you.
T: Escribe la pregunta | The bus is late. | Is the bus late? | Invierte: Is + the bus.
T: Escribe en negativo | They are in the kitchen. | They are not in the kitchen. ~ They aren't in the kitchen. ~ They're not in the kitchen. | are + not.
T: Escribe con contracción | I am happy. | I'm happy. | I am = I'm.
E: I is a data analyst. | I am a data analyst. ~ I'm a data analyst. | Con "I" siempre "am", nunca "is".
E: She are my sister. | She is my sister. ~ She's my sister. | Con "she" se usa "is".
E: I have 30 years. | I am 30 years old. ~ I'm 30 years old. ~ I am 30. ~ I'm 30. | La edad se dice con "to be": I am 30 (years old).
E: They is in Lima. | They are in Lima. ~ They're in Lima. | Con "they" se usa "are".
E: You is very good. | You are very good. ~ You're very good. | Con "you" siempre "are".
E: Is ready the dinner? | Is the dinner ready? | En la pregunta, el sujeto va justo después de "is".
E: I no am tired. | I am not tired. ~ I'm not tired. | El negativo se forma con "not" después del verbo, no con "no".`,
  },
  {
    id: 'g02',
    level: 'A1',
    title: 'Subject pronouns and possessives',
    titleEs: 'Pronombres y posesivos (I, my, your, his, her…)',
    theory: `**Pronombres sujeto** (quién hace la acción): I, you, he, she, it, we, they.
**Posesivos** (de quién es): my, your, his, her, its, our, their.

| Sujeto | Posesivo |
|---|---|
| I | my |
| you | your |
| he | his |
| she | her |
| it | its |
| we | our |
| they | their |

Diferencia clave en español: "su" puede ser **his** (de él), **her** (de ella) o **their** (de ellos). En inglés eliges según el dueño.
Ojo: **its** (posesivo) no lleva apóstrofo; **it's** = it is.`,
    items: `
C: This is my sister. ___ name is Laura. | His ~ *Her ~ Their | Laura es mujer → her.
C: This is Mark. ___ is from Texas. | *He ~ His ~ Him | Como sujeto se usa "he".
C: Mark and Ana are my neighbors. ___ house is very big. | Our ~ His ~ *Their | Los dueños son ellos → their.
C: I live in Lima. ___ house is small. | I ~ *My ~ Me | Antes de un sustantivo se usa el posesivo: my house.
C: We have a dog. ___ dog is very friendly. | We ~ *Our ~ Us | Posesivo de "we" → our.
C: What is ___ email address? | you ~ *your ~ you're | "Your" es posesivo. "You're" = you are.
C: The city is beautiful. ___ old streets are famous. | It's ~ *Its ~ Their | Posesivo de "it" → its (sin apóstrofo).
C: Ana is my friend. ___ is a nurse. | Her ~ *She ~ His | Como sujeto: she.
C: John loves ___ car. | her ~ *his ~ its | John es hombre → his.
C: They love ___ new house. | there ~ *their ~ they're | "Their" = de ellos. "There" = allí. "They're" = they are.
C: ___ a good day today. | Its ~ *It's ~ It | It's = it is.
C: My sister and I are engineers. ___ are from Arequipa. | They ~ *We ~ Us | "My sister and I" = we.
F: I am Ariel. ___ last name is Cáceres. | my | Posesivo de I → my.
F: Sara is a doctor. ___ hospital is in Miraflores. | her | Sara (ella) → her.
F: Mr. Smith is my teacher. ___ class is on Monday. | his | Mr. Smith (él) → his.
F: We are a family of four. ___ house is in Surco. | our | Posesivo de we → our.
F: Are you new here? What is ___ name? | your | Posesivo de you → your.
F: The children are at school. ___ teacher is very nice. | their | Posesivo de they → their.
F: This is a hotel. ___ name is Casa Sol. | its | Posesivo de it → its.
F: Paul and Kim are from Canada. ___ are very friendly. | they | Sujeto plural → they.
F: My mother is a teacher. ___ is very kind. | she | Sujeto femenino → she.
F: ___ name is David. He is my brother. | his | Posesivo masculino → his.
O: My name is Ariel. | Posesivo + sustantivo + is.
O: Her house is in Miami. | Her + sustantivo.
O: Their dog is very small. | Their + sustantivo.
O: What is your email address? | Pregunta con What + is + your.
O: Our teacher is from Texas. | Our + sustantivo.
O: His phone is on the table. | His + sustantivo.
T: Cambia "the bag of Laura" por un posesivo | This is the bag of Laura. | This is her bag. | Laura → her.
T: Cambia "the car of Peter" por un posesivo | It is the car of Peter. | It is his car. ~ It's his car. | Peter → his.
T: Cambia "the house of my family and me" por un posesivo | This is the house of my family and me. | This is our house. | Mi familia y yo → our.
T: Cambia "the books of the students" por un posesivo | These are the books of the students. | These are their books. | Los estudiantes → their.
T: Reemplaza "Maria" por un pronombre | Maria is from Cusco. | She is from Cusco. ~ She's from Cusco. | Maria → she.
T: Reemplaza "The coffee" por un pronombre | The coffee is cold. | It is cold. ~ It's cold. | The coffee → it.
E: She is my sister. His name is Linda. | She is my sister. Her name is Linda. | Linda es mujer → her, no his.
E: They are happy with they house. | They are happy with their house. | Posesivo de they → their.
E: The app is fast. It's design is simple. | The app is fast. Its design is simple. | "It's" significa "it is". El posesivo es "its".
E: Me name is Carlos. | My name is Carlos. | "Me" no es posesivo. Se dice "my".
E: Is you're email correct? | Is your email correct? | "You're" = you are. Posesivo: your.
E: Him is my friend. | He is my friend. ~ He's my friend. | Como sujeto se usa "he", no "him".`,
  },
  {
    id: 'g03',
    level: 'A1',
    title: 'A / an, plurals, this / that / these / those',
    titleEs: 'Artículos a/an, plurales y demostrativos',
    theory: `**A / an** = un, una. Depende del **sonido** inicial de la palabra siguiente:
- **a** + sonido de consonante: *a report, a table, a university* (suena "yu")
- **an** + sonido de vocal: *an analyst, an email, an hour* (la h no suena)

En inglés la profesión lleva artículo: **I'm a data analyst** (no "I'm data analyst").

**Plurales**: normalmente + s (*file → files*). Termina en s, sh, ch, x → + es (*box → boxes*). Consonante + y → ies (*company → companies*). Irregulares: *person → people, man → men, woman → women, child → children*.

**Demostrativos**: this (este, cerca, singular), these (estos, cerca, plural), that (ese/aquel, lejos, singular), those (esos, lejos, plural).`,
    items: `
C: I am ___ data analyst. | *a ~ an ~ – | "data" empieza con sonido de consonante → a. Y la profesión siempre lleva artículo.
C: She is ___ engineer. | a ~ *an ~ – | "engineer" empieza con sonido de vocal → an.
C: I have ___ email from my sister. | a ~ *an ~ – | "email" empieza con vocal → an.
C: It takes ___ hour. | a ~ *an ~ – | En "hour" la h no suena: empieza con sonido de vocal → an.
C: My sister is at ___ university in Lima. | *a ~ an ~ – | "university" suena "yu-ni…": sonido de consonante → a.
C: I need ___ new phone. | *a ~ an ~ – | "new" empieza con consonante → a.
C: Two ___ are in the kitchen. | womans ~ *women ~ woman | Plural irregular: woman → women.
C: Many ___ live in Lima. | persons ~ *people ~ peoples | El plural normal de "person" es "people".
C: Look at ___ photo here on my phone. | *this ~ these ~ those | Cerca y singular → this.
C: ___ houses over there are old. | This ~ That ~ *Those | Lejos y plural → those.
C: ___ apples here are very good. | *These ~ This ~ That | Cerca y plural → these.
C: Three ___ are hiring analysts. | companys ~ *companies ~ company | Consonante + y → ies.
F: She is ___ accountant. | an | "accountant" empieza con vocal → an.
F: I have ___ question. | a | "question" empieza con consonante → a.
F: Look at ___ (estas) photos. | these | Cerca y plural → these.
F: Who is ___ (aquella) woman? | that | Lejos y singular → that.
F: I have two ___ (box). | boxes | Termina en x → + es.
F: The ___ (child) are at school. | children | Plural irregular: child → children.
F: We have five ___ (student) in the class. | students | Plural regular → + s.
F: I know three ___ (city) in Mexico. | cities | Consonante + y → ies.
F: He is ___ honest person. | an | En "honest" la h no suena → an.
F: ___ (Este) is my desk. | This | Cerca y singular → this.
O: She is a nurse. | La profesión lleva "a".
O: This is an important day. | "an" porque "important" empieza con vocal.
O: Those people are my neighbors. | Those + plural.
O: These books are new. | These + plural + are.
O: She is an excellent teacher. | "an" + excellent.
O: That is a big house. | That + is + a.
T: Escribe en plural | This is a book. | These are books. | This → these, is → are, a book → books.
T: Escribe en plural | That is a big city. | Those are big cities. | That → those, city → cities.
T: Escribe en singular | These are my keys. | This is my key. | These → this, are → is.
T: Escribe en plural | He is a man. | They are men. | He → they, man → men.
T: Completa con a o an | I am ___ analyst. | I am an analyst. ~ I'm an analyst. | analyst empieza con vocal.
T: Escribe en plural | This is a box. | These are boxes. | box → boxes.
E: I am data analyst. | I am a data analyst. ~ I'm a data analyst. | La profesión lleva artículo: a data analyst.
E: She is a engineer. | She is an engineer. ~ She's an engineer. | "engineer" empieza con vocal → an.
E: This shoes are new. | These shoes are new. | Plural → these.
E: I have three childs. | I have three children. | Plural irregular: children.
E: Those is my car. | That is my car. ~ That's my car. | Singular → that is.
E: It is an university. | It is a university. ~ It's a university. | "university" suena "yu": a university.`,
  },
  {
    id: 'g04',
    level: 'A1',
    title: 'Present simple (affirmative)',
    titleEs: 'Presente simple: afirmativo',
    theory: `Úsalo para **rutinas, hechos y trabajo habitual**: *I work with data. She lives in Miami.*

Regla de oro: con **he / she / it** el verbo lleva **-s**.
- I work → She work**s**
- watch, fix, go, do → watch**es**, fix**es**, go**es**, do**es**
- study → stud**ies** (consonante + y)
- have → **has**

Con I, you, we, they el verbo no cambia: *They analyze sales data.*`,
    items: `
C: She ___ in a bank. | work ~ *works ~ working | Con "she" el verbo lleva -s.
C: I ___ coffee every morning. | drinks ~ *drink ~ drinking | Con "I" el verbo no cambia.
C: My father ___ two dogs. | have ~ *has ~ haves | Con he/she/it, "have" cambia a "has".
C: They ___ dinner at eight. | eats ~ *eat ~ eating | Con "they" el verbo no cambia.
C: He ___ his mother on Sundays. | call ~ *calls ~ calling | Con "he": call → calls.
C: The store ___ at nine. | open ~ *opens ~ opening | "The store" = it → opens.
C: Ana ___ English at night. | study ~ *studies ~ studys | Consonante + y → ies.
C: We ___ in the same city. | lives ~ *live ~ is live | Con "we" el verbo no cambia y no lleva "is".
C: My brother ___ to the gym after work. | go ~ *goes ~ gos | go → goes.
C: The class ___ at 9 a.m. | start ~ *starts ~ is start | "The class" = it → starts.
C: You ___ very fast. | learns ~ *learn ~ learning | Con "you" el verbo no cambia.
C: She ___ the bugs in the code. | fixs ~ *fixes ~ fix | Termina en x → + es.
F: She ___ (work) from home on Fridays. | works | he/she/it + s.
F: I ___ (clean) my room on Saturdays. | clean | Con "I" no cambia.
F: He ___ (have) a big family. | has | have → has.
F: The shop ___ (sell) fresh bread. | sells | "The shop" = it → sells.
F: We ___ (use) the bus every day. | use | Con "we" no cambia.
F: My grandmother ___ (watch) TV at night. | watches | Termina en ch → + es.
F: Laura ___ (do) her homework after school. | does | do → does.
F: They ___ (live) in Lima. | live | Con "they" no cambia.
F: The app ___ (update) every night. | updates | it → updates.
F: Carlos ___ (study) English every day. | studies | Consonante + y → ies.
O: I work with Excel every day. | Sujeto + verbo + complemento + frecuencia.
O: She reads the news every morning. | she + reads.
O: The supermarket closes at ten. | it + closes.
O: My family eats together on Sundays. | family (it) + eats.
O: He has a class at ten. | he + has.
O: We cook dinner at home. | we + cook.
T: Cambia el sujeto a "She" | I work in a bank. | She works in a bank. | she → works.
T: Cambia el sujeto a "He" | I have a new car. | He has a new car. | have → has.
T: Cambia el sujeto a "My sister" | We go to the gym on Tuesdays. | My sister goes to the gym on Tuesdays. | go → goes.
T: Cambia el sujeto a "They" | She studies French. | They study French. | Con they: study.
T: Cambia el sujeto a "It" | The buses leave at six. | It leaves at six. | it → leaves.
T: Cambia el sujeto a "Ana" | I fix the errors. | Ana fixes the errors. | fix → fixes.
E: She work in a big hospital. | She works in a big hospital. | Con she el verbo lleva -s.
E: He have two monitors. | He has two monitors. | have → has.
E: I works with data. | I work with data. | Con "I" el verbo no lleva -s.
E: The train leave every hour. | The train leaves every hour. | it → leaves.
E: My brother studys medicine. | My brother studies medicine. | study → studies.
E: They goes to the park. | They go to the park. | Con they el verbo no cambia.`,
  },
  {
    id: 'g05',
    level: 'A1',
    title: 'Present simple (negative and questions)',
    titleEs: 'Presente simple: negativo y preguntas (do / does)',
    theory: `Para negar y preguntar usamos el auxiliar **do / does** y el verbo vuelve a su forma base.

**Negativo**: I/you/we/they **don't** work · he/she/it **doesn't** work (¡sin -s!).
**Pregunta**: **Do** you work…? · **Does** she work…?
**Respuestas cortas**: Yes, I do. / No, she doesn't.

Error típico: *She doesn't works* ✗ → **She doesn't work** ✓. La -s ya está en "does".
Con preguntas abiertas: *Where do you work? What does she do?*`,
    items: `
C: I ___ like cold weather. | doesn't ~ *don't ~ not | Con I se usa don't.
C: She ___ work on weekends. | don't ~ *doesn't ~ isn't | Con she se usa doesn't.
C: ___ you play soccer? | Does ~ *Do ~ Are | Con you la pregunta empieza con Do.
C: ___ he speak English? | Do ~ *Does ~ Is | Con he se usa Does.
C: Where ___ your brother live? | do ~ *does ~ is | "Your brother" = he → does.
C: He doesn't ___ French. | knows ~ *know ~ knowing | Después de doesn't el verbo va en forma base.
C: Does she ___ her grandmother on Sundays? | visits ~ *visit ~ visiting | Después de does el verbo va en forma base.
C: What ___ you do? | does ~ *do ~ are | Con you: What do you do?
C: They ___ have a car. | doesn't ~ *don't ~ aren't | Con they se usa don't.
C: Do you like pizza? — Yes, I ___. | am ~ *do ~ like | Respuesta corta: Yes, I do.
C: Does the shop open on Sundays? — No, it ___. | don't ~ *doesn't ~ isn't | Respuesta corta con it: No, it doesn't.
C: How often ___ the bus come? | do ~ *does ~ is | "The bus" (it) → does.
F: I ___ (not / work) on Sundays. | don't work ~ do not work | Negativo con I: don't + verbo.
F: She ___ (not / like) coffee. | doesn't like ~ does not like | Negativo con she: doesn't + verbo base.
F: ___ you speak Spanish? | do | Pregunta con you → Do.
F: ___ he work in a hospital? | does | Pregunta con he → Does.
F: What time ___ the movie start? | does | "The movie" = it → does.
F: We ___ (not / use) Tableau. | don't use ~ do not use | Negativo con we: don't.
F: Where ___ you live? | do | Pregunta abierta con you → do.
F: My father ___ (not / drink) coffee at night. | doesn't drink ~ does not drink | doesn't + forma base.
F: ___ they need a taxi today? | do | Pregunta con they → Do.
F: Does she live here? — Yes, she ___. | does | Respuesta corta afirmativa: Yes, she does.
O: I don't work on weekends. | Sujeto + don't + verbo.
O: Does she like Peruvian food? | Does + sujeto + verbo base.
O: Where do you work? | Palabra de pregunta + do + sujeto + verbo.
O: He doesn't have a car. | doesn't + have (no "has").
O: What does your father do? | What + does + sujeto + do.
O: Do they need help? | Do + they + verbo.
T: Escribe en negativo | She works on Saturdays. | She doesn't work on Saturdays. ~ She does not work on Saturdays. | doesn't + work (sin -s).
T: Escribe en negativo | I like this tool. | I don't like this tool. ~ I do not like this tool. | don't + like.
T: Escribe la pregunta | You speak English. | Do you speak English? | Do + you + speak.
T: Escribe la pregunta | He has a class today. | Does he have a class today? | Does + he + have (no "has").
T: Escribe en negativo | The hotel has a pool. | The hotel doesn't have a pool. ~ The hotel does not have a pool. | doesn't + have.
T: Escribe la pregunta | They live in Lima. | Do they live in Lima? | Do + they + live.
E: She don't like soup. | She doesn't like soup. ~ She does not like soup. | Con she se usa doesn't.
E: He doesn't works here. | He doesn't work here. ~ He does not work here. | Después de doesn't el verbo no lleva -s.
E: Do she speak English? | Does she speak English? | Con she se usa Does.
E: Where you work? | Where do you work? | Falta el auxiliar "do".
E: I no understand. | I don't understand. ~ I do not understand. | El negativo se hace con don't, no con "no".
E: Does he has a car? | Does he have a car? | Después de does: have (no "has").`,
  },
  {
    id: 'g06',
    level: 'A1',
    title: 'Adverbs of frequency and time expressions',
    titleEs: 'Adverbios de frecuencia y expresiones de tiempo',
    theory: `Dicen **cada cuánto** haces algo:
**always** (100%) → **usually** → **often** → **sometimes** → **rarely** → **never** (0%)

**Posición**:
- **Antes** del verbo normal: *I **usually** check the data at 9.*
- **Después** de "to be": *She is **always** on time.*
- Con negativos/preguntas: *I don't **usually** work late. Do you **often** use SQL?*

Expresiones al final de la frase: **every day, every week, once a week, twice a month, on Mondays, in the morning, at night**.
Pregunta: **How often** do you…?`,
    items: `
C: I ___ have breakfast at seven. | *always ~ always am ~ am always | El adverbio va antes del verbo normal.
C: She is ___ late for class. | *never ~ never is ~ is never | Con "to be" el adverbio va después: She is never late.
C: ___ do you go to the cinema? | How much ~ *How often ~ How many | Para preguntar frecuencia: How often.
C: I go to the gym ___. | twice week ~ *twice a week ~ two times week | Se dice "twice a week" (dos veces por semana).
C: He plays soccer ___ Mondays. | in ~ at ~ *on | Días de la semana con "on".
C: I study English ___ the evening. | on ~ *in ~ at | Partes del día: in the morning/afternoon/evening.
C: I study ___ night. | in ~ on ~ *at | Excepción: at night.
C: They ___ eat meat. (0%) | sometimes ~ always ~ *never | 0% = never.
C: I ___ drink tea in the afternoon. (50%) | never ~ *sometimes ~ always | Más o menos la mitad del tiempo = sometimes.
C: We walk the dog ___. | every days ~ *every day ~ all day | "Every" va con singular: every day.
C: Do you ___ get up early? | usually do ~ *usually ~ are usually | En preguntas: Do you usually get up…?
C: The bus is ___ late on Fridays. | *usually ~ usual ~ usually is | Después de "is": is usually late.
F: I ___ (siempre) brush my teeth after breakfast. | always | always = siempre.
F: She ___ (nunca) watches TV in the morning. | never | never = nunca.
F: We ___ (normalmente) have lunch at 1 p.m. | usually | usually = normalmente.
F: ___ often do you go to the gym? | how | How often = ¿con qué frecuencia?
F: I visit my grandparents once ___ week. | a | once a week = una vez por semana.
F: He is ___ (a menudo) busy on Mondays. | often | often = a menudo.
F: I call my mom ___ Sundays. | on | Días con "on".
F: They ___ (a veces) eat at a restaurant. | sometimes | sometimes = a veces.
F: I read the news ___ the morning. | in | in the morning.
F: My father ___ (rara vez) cooks dinner. | rarely ~ seldom | rarely = rara vez.
O: I always drink water in the morning. | always antes del verbo.
O: She is never late. | never después de is.
O: How often do you play soccer? | How often + do + you + verbo.
O: We usually meet on Mondays. | usually antes de meet.
O: I study English every day. | Expresión de tiempo al final.
O: He sometimes works at night. | sometimes antes del verbo.
T: Agrega "always" en la posición correcta | I walk to school. | I always walk to school. | Antes del verbo normal.
T: Agrega "usually" en la posición correcta | She is busy. | She is usually busy. ~ She's usually busy. | Después de "is".
T: Agrega "never" en la posición correcta | They eat fish. | They never eat fish. | Antes del verbo.
T: Escribe la pregunta con How often | You go to the beach. | How often do you go to the beach? | How often + do + you + go.
T: Agrega "often" en la posición correcta | We are tired on Fridays. | We are often tired on Fridays. ~ We're often tired on Fridays. | Después de "are".
T: Agrega "sometimes" en la posición correcta | He cooks pasta. | He sometimes cooks pasta. | Antes del verbo.
E: I eat always fruit. | I always eat fruit. | El adverbio va antes del verbo.
E: She never is late. | She is never late. ~ She's never late. | Con "to be" el adverbio va después.
E: I go to the gym twice in a week. | I go to the gym twice a week. | Se dice "twice a week", sin "in".
E: We meet in Mondays. | We meet on Mondays. | Días de la semana con "on".
E: How often you go to the gym? | How often do you go to the gym? | Falta el auxiliar: How often do you…?
E: I study in the night. | I study at night. | Se dice "at night".`,
  },
]
