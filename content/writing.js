// Writing. Tareas y textos modelo originales.
export const TYPES={essay:'Essay',email:'Email',letter:'Letter',proposal:'Proposal',report:'Report',review:'Review'};
export const HELP={
essay:{plan:['Introducción: presenta el tema con tus palabras y anuncia de qué vas a hablar (2 o 3 frases).','Primer punto elegido: idea, razón y ejemplo.','Segundo punto elegido: idea, razón y ejemplo.','Conclusión: di cuál de los dos es más importante y por qué.'],
 fr:[['It is often argued that…','Se suele decir que…'],['One factor which cannot be ignored is…','Un factor que no se puede pasar por alto es…'],['While this is undoubtedly true, …','Aunque esto es sin duda cierto, …'],['Not only does this…, but it also…','Esto no solo…, sino que también…'],['On balance, I am convinced that…','En conjunto, estoy convencido de que…']],
 ojo:['Trata solo dos de los tres puntos. Tratar los tres te deja sin espacio para desarrollarlos.','Puedes usar las opiniones del enunciado, pero con tus palabras.','Registro formal: sin contracciones ni expresiones coloquiales.']},
email:{plan:['Saludo adecuado a la persona.','Frase de apertura: por qué escribes.','Un párrafo por cada cosa que te piden.','Cierre y despedida a juego con el saludo.'],
 fr:[['I’m writing to let you know about…','Te escribo para contarte…'],['It’s well worth considering…','Merece la pena plantearse…'],['If I were in your shoes, I’d…','Yo en tu lugar…'],['I’d be more than happy to…','Con mucho gusto…']],
 ojo:['Mira quién lee. No escribas igual a una amiga que a un ayuntamiento.','Responde a todas las preguntas del enunciado.']},
letter:{plan:['Saludo: «Dear Sir or Madam,» si no sabes el nombre; «Dear Ms Ortega,» si lo sabes.','Motivo de la carta en la primera frase.','Hechos o razones, un párrafo por idea.','Lo que pides o propones, y cierre formal.'],
 fr:[['I am writing in connection with…','Le escribo en relación con…'],['I was dismayed to discover that…','Me consternó descubrir que…'],['I would be grateful if you could…','Le agradecería que…'],['I look forward to receiving your reply.','Quedo a la espera de su respuesta.']],
 ojo:['«Yours faithfully» va con «Dear Sir or Madam»; «Yours sincerely», con el nombre de la persona.','Sin contracciones si la carta es formal.','Firme no es agresivo: explica los hechos y pide algo concreto.']},
proposal:{plan:['Título y apartados con encabezado.','Introducción: objetivo de la propuesta.','Situación actual y su problema.','Recomendaciones concretas.','Cierre: qué beneficio traerá.'],
 fr:[['The aim of this proposal is to…','El objetivo de esta propuesta es…'],['At present, …','En la actualidad, …'],['I would strongly recommend + -ing','Recomiendo encarecidamente…'],['Were this to be adopted, …','Si se adoptara esto, …'],['This would enable us to…','Esto nos permitiría…']],
 ojo:['Una propuesta mira al futuro y quiere convencer. Un informe describe y evalúa lo que ya hay.','Los encabezados ayudan al lector: úsalos.']},
report:{plan:['Título y apartados con encabezado.','Introducción: propósito y de dónde sale la información.','Resultados, agrupados por temas.','Conclusiones y recomendaciones.'],
 fr:[['The purpose of this report is to…','El propósito de este informe es…'],['The majority of those consulted felt that…','La mayoría de los consultados opinó que…'],['One recurring complaint concerned…','Una queja repetida fue…'],['In the light of the above, it is recommended that…','A la vista de lo anterior, se recomienda que…']],
 ojo:['Tono objetivo: datos y opiniones recogidas, no historias personales.','Puedes inventar datos razonables; en el examen es normal.']},
review:{plan:['Arranque que enganche y diga qué reseñas.','Descripción breve, sin contarlo todo.','Valoración con ejemplos: lo mejor y lo peor.','Recomendación: a quién le gustará.'],
 fr:[['What sets it apart is…','Lo que lo distingue es…'],['The only drawback is…','El único inconveniente es…'],['It is by no means perfect, but…','No es ni mucho menos perfecto, pero…'],['I would wholeheartedly recommend it to anyone who…','Lo recomiendo de corazón a quien…']],
 ojo:['Opina: una reseña que solo resume se queda corta.','Usa adjetivos precisos en vez de «good» o «interesting».']}};
export const CRIT=[['Content','Contenido','¿Has respondido a todo lo que se pide, sin irte por las ramas? ¿Queda informado el lector?'],['Communicative Achievement','Eficacia comunicativa','¿El tono y el formato son los de ese tipo de texto? ¿Mantiene la atención del lector?'],['Organisation','Organización','¿Los párrafos siguen un orden lógico? ¿Las ideas están bien enlazadas, sin abusar de conectores?'],['Language','Lengua','¿Hay variedad de vocabulario y de estructuras? ¿Los errores dificultan la lectura?']];
export default [
{id:'p-w1',part:'w1',type:'essay',set:'p',title:'Young people and the countryside',task:`Your class has watched a documentary about why young people leave rural areas. You have made the notes below.

**Ways of encouraging young people to live in the countryside**
• better internet connections
• cheaper housing
• cultural activities

**Some opinions expressed in the discussion**
“With fast internet you could work from a mountain top.”
“Nobody moves somewhere just because the rent is low.”
“If there's nothing to do on a Friday night, people will leave.”

Write an essay discussing **two** of the ways in your notes. You should **explain which way would be more effective, giving reasons** to support your answer. You may, if you wish, make use of the opinions expressed in the discussion, but you should use your own words as far as possible.`,
model:`In many countries, villages are losing their younger inhabitants at an alarming rate. Reversing this trend is far from simple, but improving internet access and offering a richer cultural life are two measures which deserve serious attention.

The most obvious reason why young adults leave is work. Until recently, a career in design, finance or programming meant moving to a city. That is no longer the case, provided that the connection is reliable. A friend of mine returned to her grandparents' village last year and now runs an online business from what used to be a barn. Had the village not been connected to a fast network, she would never have considered it. Good internet, in other words, turns a place where people spend their holidays into a place where they can earn a living.

Employment alone, however, does not make a home. Young people also need opportunities to meet, and in villages where the only bar closes at nine it is hardly surprising that they feel isolated. Concerts, sports clubs or a small film festival can give them a reason to stay at weekends. Such activities have a further advantage: they bring newcomers and older residents together.

Both approaches have their merits, but I am convinced that internet access should come first. Without a way of making a living, nobody will be there to attend the concerts, whereas people who have settled in a village for professional reasons will soon organise a cultural life of their own. Connect the countryside, and the rest is likely to follow.`},
{id:'p-w2e',part:'w2',type:'email',set:'p',title:'Advice for a friend',task:`You have received an email from an English friend.

*I've been offered a job in your country! It's a great opportunity, but I don't speak the language well and I won't know anybody. What do you think the hardest part will be? And how can I get to know people outside work?*

Write your **email** in reply, answering your friend's questions and giving advice.`,
model:`Hi Megan,

What fantastic news! You've been going on about working abroad for as long as I've known you, so I'm thrilled that it's finally happening.

You asked what the hardest part will be. To be honest, I doubt it'll be the language. You'll pick that up quicker than you think, especially if you resist the temptation to switch to English whenever you get stuck. What tends to catch newcomers out is the timetable. Lunch rarely starts before two, and nobody will dream of ringing you about dinner until nine. It sounds trivial, but for the first few weeks you'll feel permanently hungry and slightly out of step with everyone else. My advice is to give in and adapt straight away rather than fight it.

As for meeting people, whatever you do, don't wait to be invited. Colleagues here are friendly, but many of them have had the same group of friends since school, so it may take a while before they think of including you. If I were in your shoes, I'd join something that meets every week, such as a choir, a climbing club or a cookery course. Seeing the same faces regularly is what turns strangers into friends. It's also well worth finding a language exchange, since you'll be helping somebody as well as being helped.

Let me know when you're arriving. I'd be more than happy to meet you at the airport and show you round, and my sofa is yours until you find a flat.

Can't wait!

Laura`},
{id:'p-w2p',part:'w2',type:'proposal',set:'p',title:'An unused space',task:`The college where you study has a large room that is no longer used. The principal has invited students to send in **proposals** for how the space could be used.

Your proposal should describe what is currently missing at the college, suggest how the room could be used, and explain how students would benefit.

Write your **proposal**.`,
model:`A New Use for Room 12

Introduction
The aim of this proposal is to suggest how Room 12, which has been empty since the new laboratories were opened, could be put to good use. It is based on conversations with around thirty students from different courses.

What is currently missing
The college is well equipped for individual study, and the library is rightly popular. What students lack is somewhere to work together. Talking is not permitted in the library, while the cafeteria is so noisy that any serious discussion is out of the question. As a result, groups preparing presentations often end up meeting in corridors or giving up altogether.

Recommendations
I would strongly recommend turning Room 12 into a shared project space. This would involve:
• replacing the fixed desks with tables that can be moved
• installing two large screens and a whiteboard
• introducing a simple online booking system, managed by students themselves
Most of the furniture could be taken from the old computer room, which would keep costs to a minimum.

Benefits
Such a space would enable students to develop the teamwork skills that employers so frequently demand. It would also bring together people from different courses who at present hardly ever meet. Finally, it would relieve the pressure on the library, particularly in the weeks leading up to examinations.

Conclusion
Were this proposal to be adopted, an empty room would become one of the busiest in the building, at very little expense. I hope that the college will give it serious consideration.`},
{id:'p-w2i',part:'w2',type:'report',set:'p',title:'Public transport for visitors',task:`The local council wants to know how easy it is for visitors to use public transport in your town. You have been asked to write a **report**.

Your report should describe the current situation, identify the main problems visitors face, and recommend improvements.

Write your **report**.`,
model:`Public Transport for Visitors

Introduction
The purpose of this report is to assess how easily visitors can use public transport in the town and to suggest improvements. The information was gathered by interviewing forty tourists at the railway station and by making a number of journeys at different times of day.

Current situation
The bus network is extensive, and most of the principal sights lie within a few minutes' walk of a stop. The majority of those interviewed described the drivers as helpful and the vehicles as clean. Fares were also considered reasonable in comparison with those of similar towns.

Main problems
Two difficulties were mentioned repeatedly. The first concerns information. Timetables are displayed only in the local language, and several stops have no map at all, with the result that visitors are often unsure where to get off. The second is payment. Since tickets cannot be bought by card on board, almost a third of the tourists had been obliged to leave the bus in search of a cash machine. In addition, services to the castle, which is the most popular attraction, end at six o'clock, an hour before it closes.

Recommendations
In the light of these findings, it is recommended that the council should:
• provide maps and basic instructions in English at the twenty busiest stops
• introduce card payment on all vehicles
• extend the castle service until eight o'clock in summer

Conclusion
The network itself is sound. With relatively modest investment in information and payment, it could become a genuine asset to the town's tourist industry.`},
{id:'p-w2r',part:'w2',type:'review',set:'p',title:'A place that surprised you',task:`You see this announcement on an international travel website.

**Reviews wanted: places that surprised us**
Have you visited a museum, park or building that turned out to be very different from what you had expected? Write a **review** describing the place, explaining what surprised you, and saying who would enjoy a visit.

Write your **review**.`,
model:`The Museum of Broken Things

I should confess that I only went in because it was pouring with rain. A museum devoted to objects that no longer work hardly sounds like an unmissable attraction, and the entrance, squeezed between a bakery and a car park, did little to raise my hopes. Two hours later, the attendant had to ask me to leave.

The collection fills three small rooms. There are clocks without hands, a piano with eleven keys and a wedding dress which has been burnt by an iron. What sets the museum apart, however, is not the objects themselves but the cards beside them. Each one has been written by the former owner, and they range from the hilarious to the genuinely moving. I had come prepared to be amused for ten minutes; I had not expected to find myself wiping my eyes in front of a toaster.

It is by no means perfect. The lighting is poor, some of the translations are baffling, and there is nowhere to sit down. Anyone hoping for interactive screens will be disappointed. Yet this lack of polish is part of its charm. Whereas larger museums tell you what to admire, this one simply trusts you to be curious.

I would wholeheartedly recommend it to anyone who enjoys a good story, and particularly to couples, who will have plenty to talk about afterwards. Families with small children may find that so much reading tries their patience. Entry costs less than a coffee. Even if the sun is shining, go.`},
{id:'m1-w1',part:'w1',type:'essay',set:'m1',title:'Helping people to waste less food',task:`Your class has attended a talk about the amount of food that is thrown away. You have made the notes below.

**Ways of reducing food waste**
• education in schools
• laws for supermarkets
• changes to packaging

**Some opinions expressed in the discussion**
“Children teach their parents more than we think.”
“Shops will only change if they are forced to.”
“Huge packets are no use if you live alone.”

Write an essay discussing **two** of the ways in your notes. You should **explain which way would be more effective, giving reasons** to support your answer. You may, if you wish, make use of the opinions expressed in the discussion, but you should use your own words as far as possible.`,
model:`It is hard to justify throwing away food that is perfectly safe to eat, and yet most of us do so every week. Among the many solutions that have been put forward, teaching children about the problem and introducing stricter laws for supermarkets seem to me the most promising.

Schools are an ideal place to start. Habits acquired early in life tend to last, and children who learn to plan a meal or to use up leftovers are likely to continue doing so as adults. They may also influence those around them. Few parents can resist the pressure of a ten-year-old who has just discovered what happens to an uneaten sandwich. The drawback is that education takes time, and its results are difficult to measure.

Legislation, by contrast, can produce an immediate effect. Supermarkets decide what is placed on the shelves, how it is sold and what becomes of it at the end of the day. Were they obliged by law to donate unsold products to charities, large quantities of food would be saved almost overnight. Some companies already do this voluntarily, but as long as it remains a matter of choice, many others will find it cheaper to do nothing.

Although both measures are valuable, I believe that laws would be the more effective of the two. They reach every company at once, whereas education depends on the goodwill of individuals. Ideally, however, the two should go hand in hand, since a law is far more likely to be respected by people who understand the reasons behind it.`},
{id:'m1-w2a',part:'w2',type:'report',set:'m1',title:'A work placement programme',task:`You recently spent a month at an international company on a work placement programme. The organisers have asked you for a **report**.

Your report should describe what you did, evaluate how useful the experience was, and recommend changes to the programme for future participants.

Write your **report**.`},
{id:'m1-w2b',part:'w2',type:'review',set:'m1',title:'A series worth watching with others',task:`An international magazine is publishing a special issue on television and has asked readers for reviews.

**Is there a series that is better when you watch it with other people?**
Write a **review** describing the series, explaining what makes it suitable for watching in company, and saying whether you think it will still be popular in ten years' time.

Write your **review**.`},
{id:'m1-w2c',part:'w2',type:'letter',set:'m1',title:'A letter to a newspaper',task:`You have read an article in an English-language newspaper which claims that young adults today are less interested in helping their local community than previous generations.

Write a **letter** to the editor saying how far you agree with the article, describing something you have seen or done yourself, and suggesting how more young adults could be encouraged to take part.

Write your **letter**.`}
];
