// Módulo Data Analyst English: temas con términos (daTerms) y frases (daPhrases) de src/content/da.ts.
// words: términos separados por coma · phrases: frases exactas, separadas por salto de línea.
// Los ejercicios y la prueba se generan automáticamente (ver src/lib/generate.ts).
import type { WordTopicSrc } from '../types'

export const daCourse: WordTopicSrc[] = [
  {
    id: 'd01',
    level: 'A1',
    title: 'Introducing yourself as a data analyst',
    titleEs: 'Presentarte como analista de datos',
    words: 'data analyst, data analysis, portfolio, Python, pandas, Tableau, Google Sheets, data-driven, dashboard user',
    phrases: `I'm a data analyst. I work with Excel and SQL.
My name is Ariel. I'm from Peru.
I analyze sales data.
I usually work with large datasets.
I use Power BI to build dashboards.
I write SQL queries every day.
I can write SQL queries.
Every morning I check the dashboard.`,
    porque: 'Es lo primero que dices en una entrevista, en LinkedIn o al entrar a un equipo nuevo. Una presentación de 3 frases bien dichas da una gran primera impresión.',
    antes: ['Presentarte en 3 o 4 frases: quién eres, qué herramientas usas y qué haces.', 'Nombrar tus herramientas en inglés.', 'Describir tu rutina de trabajo en presente simple.'],
    pista: 'Usa el presente simple: I work…, I use…, I analyze… Y la profesión con a: I\'m a data analyst.',
    fichas: [
      {
        grupo: 'Tu presentación',
        titulo: 'Quién eres y qué haces',
        resumen: 'Tres frases: rol, herramientas y tareas.',
        para: 'Abrir una entrevista o una reunión con gente nueva.',
        estructura: 'I\'m **a** data analyst. (rol)\nI work **with** Excel, SQL and Power BI. (herramientas)\nI **analyze** sales data and **build** dashboards. (tareas)',
        ojo: 'Herramientas con *with*: *I work with SQL* (no "I work in SQL" para la herramienta).',
        ejemplos: ['I\'m a data analyst. I work with Excel and SQL.', 'I use Power BI to build dashboards.'],
      },
      {
        grupo: 'Tus herramientas',
        titulo: 'Nombres de herramientas',
        resumen: 'Se dicen igual, pero con pronunciación en inglés.',
        para: 'Hablar de tu stack técnico.',
        estructura: 'Excel · SQL ("es-kiu-el" o "sí-kuel") · Power BI ("bi-ái")\nPython ("pái-zon") · pandas · Tableau ("ta-blóu") · Google Sheets\n**data-driven** = basado en datos · **portfolio** = portafolio',
        ojo: 'Tableau se pronuncia "ta-BLOU", con acento al final.',
        ejemplos: ['I\'m learning Python. — Estoy aprendiendo Python.', 'Here is my data portfolio. — Aquí está mi portafolio de datos.'],
      },
    ],
    ejemplo: {
      enunciado: 'Preséntate en 3 frases para una entrevista.',
      pasos: ['Rol: I\'m **a** data analyst from Peru.', 'Herramientas: I work **with** Excel, SQL and Power BI.', 'Tarea: I **analyze** sales data and **build** dashboards.'],
      resultado: 'I\'m a data analyst from Peru. I work with Excel, SQL and Power BI. I analyze sales data and build dashboards.',
      porque: 'Rol, herramientas y tareas, todo en presente simple: es la estructura que esperan.',
    },
  },
  {
    id: 'd02',
    level: 'A1',
    title: 'Data and data cleaning',
    titleEs: 'Datos y limpieza de datos',
    words: 'dataset, raw data, data cleaning, missing values, null, duplicate, outlier, data quality, accuracy, validate, data type, string, integer, date format, data entry, CSV file, data governance',
    phrases: `There are 200 missing values.
I clean the data before the analysis.
I removed the duplicates and the null values.
This is an outlier. We should check it.
There is a problem with the data.
The numbers don't add up.
Let me double-check the numbers.`,
    porque: 'La limpieza es la mayor parte del trabajo de un analista, y tienes que poder explicar qué problemas encontraste y qué hiciste con ellos.',
    antes: ['Nombrar los problemas típicos de datos (nulls, duplicates, outliers).', 'Explicar qué limpiaste, en pasado.', 'Avisar que algo no cuadra.'],
    pista: 'Para reportar un problema: There is / There are + problema. Para contar lo que hiciste: verbo en pasado (removed, replaced).',
    fichas: [
      {
        grupo: 'Problemas de datos',
        titulo: 'Nulls, duplicates, outliers',
        resumen: 'Los tres problemas que más vas a reportar.',
        para: 'Describir la calidad de un dataset.',
        estructura: '**missing values** / **nulls** — valores faltantes / nulos\n**duplicates** — duplicados\n**outlier** — valor atípico\n**raw data** — datos sin procesar · **data quality** — calidad de datos',
        ojo: '*data* se usa en singular en el trabajo: *The data is clean*.',
        ejemplos: ['There are 200 missing values.', 'This is an outlier. We should check it.'],
      },
      {
        grupo: 'Tipos y formatos',
        titulo: 'String, integer, date format',
        resumen: 'El tipo de dato explica muchos errores.',
        para: 'Explicar por qué algo no suma o no ordena bien.',
        estructura: '**data type** — tipo de dato · **string** — texto · **integer** — número entero\n**date format** — formato de fecha · **CSV file** · **data entry** — ingreso manual',
        ojo: 'En EE.UU. el formato de fecha es mes/día/año: cuidado al importar.',
        ejemplos: ['The ID is stored as a string.', 'Many errors come from manual data entry.'],
      },
    ],
    ejemplo: {
      enunciado: 'Explica a tu jefe: "Eliminé 45 duplicados y reemplacé los nulos. Hay un valor atípico en marzo."',
      pasos: ['Pasado regular: **removed**, **replaced**.', 'Plural: 45 **duplicates**, the **null values**.', 'Hay uno → **There is** an **outlier** in March.'],
      resultado: 'I **removed** 45 **duplicates** and **replaced** the **null values**. There is an **outlier** in March.',
      porque: 'Lo que hiciste va en pasado y lo que hay ahora con there is / there are.',
    },
  },
  {
    id: 'd03',
    level: 'A2',
    title: 'SQL and databases',
    titleEs: 'SQL y bases de datos',
    words: 'primary key, foreign key, filter, group by, aggregate, SQL query, SELECT statement, WHERE clause, subquery, CTE, window function, index, schema, data warehouse, ETL, pipeline, data source, data lake, API, lookup table, granularity',
    phrases: `I joined the sales table with the customer table.
I grouped the data by month.
I filtered the data by region.
The data comes from three different sources.
Can you help me with this query?
I'm running the query right now.
I don't have access to the database.`,
    porque: 'En una prueba técnica o con un equipo de ingeniería tienes que explicar tu consulta en voz alta: qué tablas uniste, cómo filtraste y agrupaste.',
    antes: ['Explicar una consulta paso a paso en pasado (joined, filtered, grouped).', 'Nombrar partes de SQL en inglés.', 'Pedir acceso o ayuda con una consulta.'],
    pista: 'Explica la consulta en orden: I joined… I filtered… I grouped… Las cláusulas se dicen igual que en SQL.',
    fichas: [
      {
        grupo: 'Explicar una consulta',
        titulo: 'Join, filter, group by',
        resumen: 'Los verbos para narrar tu consulta.',
        para: 'Explicar tu solución en una prueba técnica.',
        estructura: 'I **joined** table A **with** table B **on** customer_id.\nI **filtered** the data **by** region.\nI **grouped** the data **by** month and **aggregated** the sales.',
        ojo: '*join … on …* para la llave: *I joined orders with customers on customer_id*.',
        ejemplos: ['I grouped the data by month.', 'I filtered the data by region.'],
      },
      {
        grupo: 'Estructura de datos',
        titulo: 'Keys, schema, warehouse',
        resumen: 'Cómo están organizadas las bases de datos.',
        para: 'Hablar con ingenieros de datos.',
        estructura: '**primary key** — clave primaria · **foreign key** — clave foránea · **schema** — esquema\n**data warehouse** — almacén de datos · **data lake** · **ETL** · **pipeline**\n**subquery** · **CTE** · **window function** · **index**',
        ojo: '*query* (consulta) se pronuncia "kuí-ri".',
        ejemplos: ['customer_id is the primary key.', 'The ETL runs every night.'],
      },
    ],
    ejemplo: {
      enunciado: 'Explica tu consulta: uniste ventas con clientes por customer_id, filtraste 2025 y agrupaste por región.',
      pasos: ['Unir → I **joined** sales **with** customers **on** customer_id.', 'Filtrar → I **filtered** the data **by** year (2025).', 'Agrupar → I **grouped** the results **by** region.'],
      resultado: 'I joined the sales table with the customer table on customer_id, filtered the data by year, and grouped the results by region.',
      porque: 'Cada paso es un verbo regular en pasado con su preposición fija (with, on, by).',
    },
  },
  {
    id: 'd04',
    level: 'A2',
    title: 'Excel and Power BI',
    titleEs: 'Excel y Power BI',
    words: 'pivot table, formula, VLOOKUP, conditional formatting, workbook, worksheet, data model, calculated column, DAX, Power Query, visual, slicer, drill down, refresh, fact table, dimension table, star schema, row-level security, automate',
    phrases: `I created a pivot table to summarize the sales.
I found an error in the formula.
The dashboard is loading slowly.
The dashboard refreshes every morning at 6 a.m.
Let me share my screen.
Can you see my screen?`,
    porque: 'Son tus herramientas principales. Vas a explicar cómo armaste un reporte, mostrar tu pantalla y resolver problemas de un dashboard en inglés.',
    antes: ['Nombrar las partes de Excel y Power BI en inglés.', 'Explicar cómo construiste un reporte.', 'Compartir pantalla y guiar a alguien por un dashboard.'],
    pista: 'Excel: workbook (archivo), worksheet (hoja), pivot table. Power BI: visual, slicer, data model, DAX.',
    fichas: [
      {
        grupo: 'Excel',
        titulo: 'Workbook, worksheet, pivot table',
        resumen: 'Los nombres en inglés de lo que usas en Excel.',
        para: 'Explicar tu trabajo en Excel.',
        estructura: '**workbook** — libro (archivo) · **worksheet** — hoja\n**pivot table** — tabla dinámica · **formula** · **VLOOKUP** — BUSCARV\n**conditional formatting** — formato condicional',
        ojo: 'BUSCARV es *VLOOKUP* (o XLOOKUP): en entrevistas se nombran en inglés.',
        ejemplos: ['I created a pivot table to summarize the sales.', 'I found an error in the formula.'],
      },
      {
        grupo: 'Power BI',
        titulo: 'Model, visuals, slicers',
        resumen: 'Las piezas de un reporte de Power BI.',
        para: 'Presentar un dashboard.',
        estructura: '**data model** · **fact table** / **dimension table** · **star schema**\n**Power Query** (limpieza) · **DAX** · **calculated column**\n**visual** · **slicer** (segmentador) · **drill down** · **refresh**',
        ojo: '*refresh* es actualizar los datos; *update* es cambiar el reporte.',
        ejemplos: ['Use a slicer for the year.', 'The dashboard refreshes every morning at 6 a.m.'],
      },
    ],
    ejemplo: {
      enunciado: 'Guía a tu jefe: comparte pantalla, muestra el segmentador de año y profundiza por región.',
      pasos: ['Let me **share my screen**.', 'Señala: Here you can use the **slicer** to choose the year.', 'Profundizar → you can **drill down** by region.'],
      resultado: 'Let me share my screen. Here you can use the slicer to choose the year, and you can drill down by region.',
      porque: 'Son las frases fijas de una demo: share my screen, use the slicer, drill down by.',
    },
  },
  {
    id: 'd05',
    level: 'A2',
    title: 'Business metrics and KPIs',
    titleEs: 'Métricas de negocio y KPIs',
    words: 'KPI, benchmark, target, revenue, profit, margin, expense, ROI, churn, retention, conversion rate, customer lifetime value, average order value, active users, cohort, segment, funnel, headcount, sales pipeline',
    phrases: `Our churn rate went down from 8% to 5%.
The conversion rate is 3.5%.
This KPI measures customer satisfaction.
A KPI is a metric that shows if we are reaching a goal.
Which metrics are most important for you?
We are on track to hit our target.`,
    porque: 'Los gerentes no piden tablas, piden métricas: revenue, churn, conversion rate. Tienes que nombrarlas y explicar qué mide cada una.',
    antes: ['Nombrar 15 métricas de negocio en inglés.', 'Explicar qué mide un KPI.', 'Reportar el valor de una métrica y su cambio.'],
    pista: 'Revenue = ingresos; profit = ganancia (revenue − expenses). Rate = tasa (en %).',
    fichas: [
      {
        grupo: 'Dinero',
        titulo: 'Revenue, profit, margin',
        resumen: 'No es lo mismo vender que ganar.',
        para: 'Reportar resultados financieros.',
        estructura: '**revenue** — ingresos (ventas) · **expense** — gasto\n**profit** = revenue − expenses · **margin** — margen (%)\n**ROI** — retorno de la inversión · **target** — meta · **benchmark** — referencia',
        ojo: '*revenue* es incontable: *Revenue was 2 million* (no "revenues were").',
        ejemplos: ['Profit increased this quarter.', 'We hit our target.'],
      },
      {
        grupo: 'Clientes',
        titulo: 'Churn, retention, conversion',
        resumen: 'Las métricas de clientes más pedidas.',
        para: 'Analizar el comportamiento de clientes.',
        estructura: '**churn** — abandono · **retention** — retención\n**conversion rate** — tasa de conversión · **active users** — usuarios activos\n**cohort** · **segment** · **funnel** — embudo · **AOV** · **CLV**',
        ojo: 'Para cambios de tasas usa *went up / went down from … to …*.',
        ejemplos: ['Our churn rate went down from 8% to 5%.', 'The conversion rate is 3.5%.'],
      },
    ],
    ejemplo: {
      enunciado: 'Reporta: "La retención subió de 70% a 76% y estamos bien encaminados para cumplir la meta."',
      pasos: ['Subió de … a … → **went up from** 70% **to** 76%.', 'Retención → **retention**.', 'Bien encaminados → **on track to hit our target**.'],
      resultado: 'Retention **went up from** 70% **to** 76%, and we are **on track** to hit our **target**.',
      porque: 'went up / went down from … to … es la forma estándar de reportar un cambio de métrica.',
    },
  },
  {
    id: 'd06',
    level: 'A2',
    title: 'Basic statistics',
    titleEs: 'Estadística básica',
    words: 'sum, median, mode, minimum, maximum, standard deviation, distribution, correlation, causation, sample size, percentage, percentage point, ratio, hypothesis, statistically significant, A/B test, summary statistics',
    phrases: `Correlation doesn't mean causation.
The sample is too small to draw conclusions.
What question are we trying to answer?`,
    porque: 'En entrevistas te preguntan la diferencia entre media y mediana, o correlación y causalidad. Tienes que poder explicarlo en inglés simple.',
    antes: ['Nombrar medidas descriptivas en inglés.', 'Diferenciar percentage y percentage point.', 'Explicar por qué correlación no es causalidad.'],
    pista: 'average / mean = promedio; median = valor del medio; mode = el más repetido.',
    fichas: [
      {
        grupo: 'Medidas',
        titulo: 'Mean, median, mode',
        resumen: 'Las medidas de tendencia central y dispersión.',
        para: 'Describir una distribución.',
        estructura: '**average / mean** — promedio · **median** — mediana · **mode** — moda\n**minimum** · **maximum** · **standard deviation** — desviación estándar\n**distribution** · **summary statistics** — estadísticas descriptivas',
        ojo: 'Si hay outliers, la *median* describe mejor el centro que el *average*.',
        ejemplos: ['The median is 45.', 'Start with summary statistics.'],
      },
      {
        grupo: 'Conclusiones',
        titulo: 'Correlation, causation, significance',
        resumen: 'Para no sacar conclusiones equivocadas.',
        para: 'Advertir los límites de un análisis.',
        estructura: '**correlation** — correlación · **causation** — causalidad\n**sample size** — tamaño de muestra · **hypothesis** · **A/B test**\n**statistically significant** — estadísticamente significativo\n10% → 12% = 2 **percentage points** (no 2 percent)',
        ojo: 'De 10% a 12% subió 2 *percentage points*, pero 20 *percent*.',
        ejemplos: ['Correlation doesn\'t mean causation.', 'The sample is too small to draw conclusions.'],
      },
    ],
    ejemplo: {
      enunciado: 'Explica: la conversión pasó de 4% a 5%.',
      pasos: ['Diferencia absoluta: 5 − 4 = 1 → **one percentage point**.', 'Diferencia relativa: 1/4 = 25% → **25 percent**.', 'Dilo completo.'],
      resultado: 'Conversion went up by **one percentage point**, which is a **25 percent** increase.',
      porque: 'Percentage point es la resta entre porcentajes; percent es el cambio relativo.',
    },
  },
  {
    id: 'd07',
    level: 'A2',
    title: 'Describing charts and trends',
    titleEs: 'Describir gráficos y tendencias',
    words: 'decline, increase by, decrease by, peak, remain stable, fluctuate, seasonality, year over year, month over month, quarter over quarter, year to date, forecast, fiscal year, bar chart, line chart, pie chart, scatter plot, histogram, x-axis, y-axis, label, legend',
    phrases: `Sales increased by 15% in the second quarter.
Revenue peaked in March and dropped in April.
As you can see in this chart, sales are growing.
Why did sales drop in April?`,
    porque: 'Describir un gráfico es la tarea más típica de un analista en una reunión. Con 10 verbos de tendencia puedes explicar casi cualquier gráfico.',
    antes: ['Nombrar tipos de gráficos y sus partes.', 'Describir tendencias con increase, decrease, peak, remain stable.', 'Usar by para la cantidad del cambio.'],
    pista: 'Sube: increase / grow / go up. Baja: decrease / decline / drop. Máximo: peak. Igual: remain stable.',
    fichas: [
      {
        grupo: 'Tendencias',
        titulo: 'Verbos de tendencia',
        resumen: 'Para contar qué hizo una línea en el tiempo.',
        para: 'Describir un gráfico de líneas.',
        estructura: '↑ **increase / grow / go up** · ↓ **decrease / decline / drop**\n▲ **peak** (llegar al máximo) · → **remain stable** · ↕ **fluctuate**\nincrease **by** 10% (cuánto) · increase **to** 500 (hasta dónde)',
        ojo: '*by* = la diferencia; *to* = el valor final. *Sales increased by 10% to 500 units.*',
        ejemplos: ['Revenue peaked in March and dropped in April.', 'Prices remained stable.'],
      },
      {
        grupo: 'Gráficos',
        titulo: 'Tipos de gráfico y sus partes',
        resumen: 'Los nombres de lo que muestras.',
        para: 'Presentar un dashboard.',
        estructura: '**bar chart** · **line chart** · **pie chart** · **scatter plot** · **histogram**\n**x-axis** / **y-axis** · **label** — etiqueta · **legend** — leyenda\n**year over year (YoY)** · **month over month (MoM)** · **year to date (YTD)**',
        ojo: '*chart* se pronuncia "chart" (como "chárt"), no "cart".',
        ejemplos: ['As you can see in this chart, sales are growing.', 'Revenue grew 8% year over year.'],
      },
    ],
    ejemplo: {
      enunciado: 'Describe un gráfico de líneas: las ventas subieron 20% hasta junio, llegaron al máximo en julio y luego se mantuvieron estables.',
      pasos: ['Subieron 20% → **increased by** 20%.', 'Máximo en julio → **peaked in** July.', 'Estables → **remained stable**.'],
      resultado: 'As you can see in this line chart, sales **increased by** 20% until June, **peaked in** July and then **remained stable**.',
      porque: 'Un verbo de tendencia por tramo, en pasado, con by para la cantidad.',
    },
  },
  {
    id: 'd08',
    level: 'A2',
    title: 'Presenting findings',
    titleEs: 'Presentar hallazgos',
    words: 'finding, recommendation, assumption, limitation, key takeaway, breakdown, storytelling, data visualization, stakeholder, requirement',
    phrases: `The main insight is that young customers buy more online.
Let me walk you through the results.
Based on the data, I recommend focusing on the north region.
To sum up, sales grew in all regions.
Who is the audience for this dashboard?
I'll prepare a summary for the team.`,
    porque: 'Tu valor como analista está en la recomendación, no en la tabla. Esta es la parte de la presentación que recuerdan los gerentes.',
    antes: ['Abrir, desarrollar y cerrar una presentación de resultados.', 'Dar una recomendación basada en datos.', 'Mencionar una limitación del análisis.'],
    pista: 'Estructura: Let me walk you through… → The main finding is… → Based on the data, I recommend… → To sum up…',
    fichas: [
      {
        grupo: 'La estructura',
        titulo: 'Abrir, hallazgo, recomendación, cierre',
        resumen: 'Cuatro frases que sirven para cualquier presentación.',
        para: 'Presentar resultados a stakeholders.',
        estructura: 'Abrir: **Let me walk you through** the results.\nHallazgo: **The main finding is that** …\nRecomendación: **Based on the data, I recommend** + verbo-ing.\nCierre: **To sum up**, …',
        ojo: '*recommend* va con -ing o con that: *I recommend focusing…* (no "recommend to focus").',
        ejemplos: ['Let me walk you through the results.', 'To sum up, sales grew in all regions.'],
      },
      {
        grupo: 'Las palabras',
        titulo: 'Finding, assumption, limitation',
        resumen: 'El vocabulario para hablar de un análisis.',
        para: 'Ser honesto sobre lo que muestran los datos.',
        estructura: '**finding / insight** — hallazgo · **key takeaway** — conclusión principal\n**recommendation** · **assumption** — supuesto · **limitation** — limitación\n**breakdown** — desglose · **stakeholder** — parte interesada',
        ojo: 'Mencionar una *limitation* da confianza: muestra que conoces tus datos.',
        ejemplos: ['One limitation is the sample size.', 'The key takeaway is that churn is falling.'],
      },
    ],
    ejemplo: {
      enunciado: 'Cierra una presentación: hallazgo (los clientes jóvenes compran más en línea) y recomendación (invertir en marketing digital).',
      pasos: ['Hallazgo → **The main finding is that** young customers buy more online.', 'Recomendación → **Based on the data, I recommend investing** in digital marketing.', 'Cierre → To sum up, …'],
      resultado: 'The main finding is that young customers buy more online. Based on the data, I recommend investing in digital marketing.',
      porque: 'Recommend + -ing, y "the main finding is that" introduce el resultado clave.',
    },
  },
  {
    id: 'd09',
    level: 'A2',
    title: 'Meetings, standups and emails',
    titleEs: 'Reuniones, standups y correos',
    words: 'standup, blocker, sprint, deliverable, ad hoc request, documentation, on track, behind schedule, time frame, real-time, scalable, cloud',
    phrases: `I'm working on a sales report.
Yesterday I analyzed the survey data.
Today I'm going to work on the dashboard.
I'm blocked by missing data.
Please find the report attached.
Let me know if you have any questions.
I'd like to schedule a quick call.
Sorry, I'm on mute.
You're breaking up. Can you repeat that?
I'll get back to you by the end of the day.`,
    porque: 'Cada día tendrás un standup y varios correos. Tienen frases fijas: si las dominas, el inglés de la rutina deja de dar miedo.',
    antes: ['Dar un standup: ayer, hoy y bloqueos.', 'Escribir un correo corto con adjunto y cierre.', 'Resolver problemas de una videollamada.'],
    pista: 'Standup: Yesterday I + pasado · Today I\'m going to + verbo · I\'m blocked by + problema.',
    fichas: [
      {
        grupo: 'Standup',
        titulo: 'Ayer, hoy y bloqueos',
        resumen: 'Tres tiempos verbales en tres frases.',
        para: 'Tu reunión diaria.',
        estructura: '**Yesterday I** finished / analyzed … (pasado)\n**Today I\'m going to** work on … (plan)\n**I\'m blocked by** … / No blockers. (bloqueo)',
        ojo: 'Si no tienes bloqueos, basta con *No blockers*.',
        ejemplos: ['Yesterday I analyzed the survey data.', 'I\'m blocked by missing data.'],
      },
      {
        grupo: 'Correos y llamadas',
        titulo: 'Frases fijas',
        resumen: 'Las que aparecen en casi todos los correos y llamadas.',
        para: 'Escribir y hablar sin traducir.',
        estructura: 'Adjunto: **Please find the report attached.**\nCierre: **Let me know if you have any questions.**\nTiempo: **I\'ll get back to you by** the end of the day.\nLlamada: **Sorry, I\'m on mute.** · **You\'re breaking up.**',
        ojo: 'No escribas "I send you the report attached"; usa *Please find … attached*.',
        ejemplos: ['Please find the report attached.', 'I\'d like to schedule a quick call.'],
      },
    ],
    ejemplo: {
      enunciado: 'Da tu standup: ayer terminaste el reporte de ventas, hoy vas a trabajar en el dashboard, estás bloqueado por falta de acceso.',
      pasos: ['Ayer → **Yesterday I finished** the sales report.', 'Hoy → **Today I\'m going to work on** the dashboard.', 'Bloqueo → **I\'m blocked by** missing access to the database.'],
      resultado: 'Yesterday I finished the sales report. Today I\'m going to work on the dashboard. I\'m blocked by missing access to the database.',
      porque: 'Pasado para ayer, going to para hoy y blocked by para el problema.',
    },
  },
  {
    id: 'd10',
    level: 'A2',
    title: 'The job interview',
    titleEs: 'La entrevista de trabajo',
    words: '',
    phrases: `I'm interested in the data analyst position.
I have two years of experience with Excel.
I'm learning Python to automate my reports.
In my last project, I built a sales dashboard.
I'm a detail-oriented person.
I work well with deadlines.
I'm comfortable working remotely.
I'm available to start in two weeks.
Great question. Let me check and get back to you.
Thank you for the opportunity.`,
    porque: 'Es la meta de todo el curso: una entrevista para un puesto remoto con una empresa de EE.UU. Aquí juntas presentación, experiencia, fortalezas y cierre.',
    antes: ['Responder "Tell me about yourself" en 60 segundos.', 'Contar un proyecto en pasado.', 'Hablar de tus fortalezas y tu disponibilidad.', 'Cerrar la entrevista con cortesía.'],
    pista: 'Presente para quién eres, pasado para tu experiencia y futuro o going to para lo que buscas.',
    fichas: [
      {
        grupo: 'Las respuestas',
        titulo: 'Tell me about yourself',
        resumen: 'Presente → pasado → futuro, en 60 a 90 segundos.',
        para: 'La primera pregunta de toda entrevista.',
        estructura: 'Presente: I\'m a data analyst based in Lima. I work with …\nPasado: In my last project, I **built** … / I **have** two years of experience **with** …\nFuturo: I\'m looking for a remote position where I can …',
        ojo: '*experience with* una herramienta: *two years of experience with Excel*.',
        ejemplos: ['I have two years of experience with Excel.', 'In my last project, I built a sales dashboard.'],
      },
      {
        grupo: 'Las respuestas',
        titulo: 'Fortalezas, disponibilidad y cierre',
        resumen: 'Frases cortas y seguras.',
        para: 'Cerrar bien la entrevista.',
        estructura: 'Fortalezas: I\'m **detail-oriented**. I **work well with** deadlines.\nRemoto: I\'m **comfortable working remotely**.\nDisponibilidad: I\'m **available to start in** two weeks.\nNo sabes: **Great question. Let me check and get back to you.**\nCierre: **Thank you for the opportunity.**',
        ojo: 'Si no entiendes una pregunta, pide que la repitan: es mejor que responder otra cosa.',
        ejemplos: ['I\'m comfortable working remotely.', 'Thank you for the opportunity.'],
      },
    ],
    ejemplo: {
      enunciado: 'Responde "Tell me about yourself" en 3 frases.',
      pasos: ['Presente: I\'m a data analyst from Peru. I work with SQL, Excel and Power BI.', 'Pasado: In my last project, I **built** a sales dashboard for managers.', 'Futuro: Now I\'m **looking for** a remote position with a US company.'],
      resultado: 'I\'m a data analyst from Peru. I work with SQL, Excel and Power BI. In my last project, I built a sales dashboard for managers. Now I\'m looking for a remote position with a US company.',
      porque: 'El orden presente → pasado → futuro hace la respuesta clara y fácil de seguir.',
    },
    links: [{ href: '#/practice/interview', label: '🎤 Simulador de entrevista (20 preguntas con respuesta modelo)' }],
  },
]
