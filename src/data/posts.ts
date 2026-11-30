// Bookcubers — social-feed posts for the Gallery page.
// Each post groups gallery media from one real event/activity, newest first.
import type { GalleryType } from "./gallery";

export interface PostMedia {
  src: string;
  type: GalleryType;
}

export interface GalleryPost {
  id: string;
  category: string; // must match a galleryCategories id
  title_en: string;
  title_es: string;
  caption_en: string;
  caption_es: string;
  location_en: string;
  location_es: string;
  date_en: string;
  date_es: string;
  media: PostMedia[];
  credit?: string | null;
  source_url?: string; // original post (e.g. LinkedIn), shown as a link
  pinned?: boolean;
}

const img = (src: string): PostMedia => ({ src, type: "image" });
const vid = (src: string): PostMedia => ({ src, type: "video" });

export const galleryPosts: GalleryPost[] = [
  {
    id: "manus-level-up-for-good-2026",
    category: "education",
    title_en: "Level Up for Good: 33 young people built 9 social impact games with AI",
    title_es: "Level Up for Good: 33 jóvenes crearon 9 videojuegos de impacto social con IA",
    caption_en:
      "On Thursday 27 November, at the Library of UAGRM's International Relations programme, 33 young people worked in teams to build 9 social impact video games without writing a single line of code. It was \"Level Up for Good: Build a Social Impact Game with Manus\", the workshop our president, Carlos Olivera, organised as a Manus Fellow in Santa Cruz, as part of Impact Arcades, the GivingTuesday and Games for Change initiative. We opened with an uncomfortable question: is artificial intelligence a friend or a threat? Then we looked at the difference between a chatbot, which answers, and an agent, which acts. You bring the idea; Manus brings the hands. Each team chose a real problem in Santa Cruz, decided what kind of game it wanted and built it with an AI agent, prompt by prompt, one change at a time. At the end, every game was tested on a phone and shown on screen to the whole room. Thank you to everyone who gave up a Thursday afternoon to build something for their city. This was the first of our workshops; more are coming. The workshop was organised independently: Manus provided credits and resources for participants, and it is not an official Manus event.",
    caption_es:
      "El jueves 27 de noviembre, en la Biblioteca de la Carrera de Relaciones Internacionales de la UAGRM, 33 jóvenes crearon en equipos 9 videojuegos con propósito social, sin escribir una sola línea de código. Fue \"Level Up for Good: Build a Social Impact Game with Manus\", el taller que nuestro presidente, Carlos Olivera, organizó como Manus Fellow en Santa Cruz, dentro de Impact Arcades, la iniciativa de GivingTuesday y Games for Change. Arrancamos con una pregunta incómoda: ¿la inteligencia artificial es amiga o amenaza? Después vimos la diferencia entre un chatbot, que responde, y un agente, que hace. Tú pones la idea; Manus pone las manos. Cada equipo eligió un problema real de Santa Cruz, decidió qué tipo de juego quería y lo construyó con un agente de IA, prompt por prompt, un cambio a la vez. Al final, cada juego se probó en el celular y se mostró en pantalla frente a toda la sala. Gracias a cada persona que dedicó su jueves por la tarde a construir algo para su ciudad. Este fue el primero de nuestros talleres; se vienen más. El taller fue organizado de forma independiente: Manus aportó créditos y recursos para las y los participantes, y no es un evento oficial de Manus.",
    location_en: "Library of International Relations, UAGRM · Santa Cruz, Bolivia",
    location_es: "Biblioteca de Relaciones Internacionales, UAGRM · Santa Cruz, Bolivia",
    date_en: "November 27, 2026",
    date_es: "27 de noviembre de 2026",
    media: [
      img("/gallery/manus-level-up-for-good-bookcubers-1.jpg"),
      img("/gallery/manus-level-up-for-good-bookcubers-2.jpg"),
      vid("/gallery/manus-level-up-for-good-bookcubers-video-1.mp4"),
      img("/gallery/manus-level-up-for-good-bookcubers-3.jpg"),
      img("/gallery/manus-level-up-for-good-bookcubers-4.jpg"),
      vid("/gallery/manus-level-up-for-good-bookcubers-video-2.mp4"),
      img("/gallery/manus-level-up-for-good-bookcubers-5.jpg"),
      img("/gallery/manus-level-up-for-good-bookcubers-6.jpg"),
      vid("/gallery/manus-level-up-for-good-bookcubers-video-3.mp4"),
      img("/gallery/manus-level-up-for-good-bookcubers-7.jpg"),
      img("/gallery/manus-level-up-for-good-bookcubers-8.jpg"),
      vid("/gallery/manus-level-up-for-good-bookcubers-video-4.mp4"),
    ],
    credit: null,
  },
  {
    id: "iyambae-lanzamiento-watson-2026",
    category: "community",
    title_en: "We launched Iyambae, our Basecamp for the Watson Institute's Enlight Fellowship",
    title_es: "Lanzamos Iyambae, nuestro Basecamp del Enlight Fellowship del Watson Institute",
    caption_en:
      "On Tuesday 17 November we launched Iyambae at the International Relations building of UAGRM, together with CJIAL (Latin American Youth Council on Artificial Intelligence) and Nabbu. It was the Basecamp of Cristhian Vargas, our treasurer and the first Bolivian selected for the 2026 Enlight Fellowship. That programme is run by the Watson Institute (United States, 3,600+ alumni in 81 countries) and the Enlight Foundation for young leaders building youth mental wellbeing solutions. Iyambae means \"without an owner\" in Guarani, and that is the idea: your story is yours. It is a storytelling platform born in Charagua, Bolivia's first autonomous Indigenous government. There is no mental health service there, and city services never arrive because of distance and language. So we run storytelling workshops in Guarani and Spanish, and we train young people themselves as facilitators. Whoever was listened to becomes the one who listens. The platform works offline and records nothing without prior consent. It protects identity with anonymous codes and takes stories as audio, a guided questionnaire or drawings, which can also be turned into braille. At the launch we opened a new door for university students. Each student gets a private space to make sense of what they are living and turn their story into a motivation letter, an interview or their professional profile. With Nabbu, our scholarship app, that story goes out to find opportunities. Iyambae builds your story; Nabbu finds where to tell it. Thank you to UAGRM's International Relations programme for hosting us, to CJIAL for joining, and to the Watson Institute and the Enlight Foundation for their trust. Onward!",
    caption_es:
      "El martes 17 de noviembre presentamos Iyambae en el edificio de la Carrera de Relaciones Internacionales de la UAGRM, junto a CJIAL (Consejo Juvenil de Inteligencia Artificial en Latinoamérica) y Nabbu. Fue el Basecamp de Cristhian Vargas, nuestro tesorero y el primer boliviano seleccionado en el Enlight Fellowship 2026. Ese programa lo organizan el Watson Institute (Estados Unidos, con más de 3.600 alumni en 81 países) y la Enlight Foundation para líderes jóvenes que crean soluciones de bienestar mental. Iyambae significa \"sin dueño\" en guaraní, y esa es la idea: tu historia es tuya. Es una plataforma de storytelling que nació en Charagua, el primer gobierno indígena autónomo de Bolivia. Allí no hay ningún servicio de salud mental, y los de la ciudad no llegan por la distancia ni por el idioma. Por eso hacemos talleres de narración en guaraní y en español, y formamos a los mismos jóvenes como facilitadores. El que fue escuchado se convierte en el que escucha. La plataforma funciona sin internet y no graba nada sin consentimiento previo. Protege la identidad con códigos anónimos y acepta historias en audio, en cuestionario o en dibujo, que también pueden pasarse a braille. En el lanzamiento abrimos una nueva puerta, la universitaria. Ahí cada estudiante tiene un espacio privado para ordenar lo que vive y convertir su historia en una carta de motivación, una entrevista o su perfil profesional. Con Nabbu, nuestra app de becas, esa historia sale a buscar oportunidades. Iyambae construye tu historia; Nabbu encuentra dónde contarla. Gracias a la Carrera de Relaciones Internacionales de la UAGRM por abrirnos su casa, a CJIAL por sumarse y al Watson Institute y la Enlight Foundation por la confianza. ¡Seguimos!",
    location_en: "International Relations, UAGRM · Santa Cruz, Bolivia",
    location_es: "Relaciones Internacionales, UAGRM · Santa Cruz, Bolivia",
    date_en: "November 17, 2026",
    date_es: "17 de noviembre de 2026",
    media: [
      img("/gallery/iyambae-lanzamiento-watson-bookcubers-1.jpg"),
      vid("/gallery/iyambae-lanzamiento-watson-bookcubers-video-2.mp4"),
      img("/gallery/iyambae-lanzamiento-watson-bookcubers-2.jpg"),
      vid("/gallery/iyambae-lanzamiento-watson-bookcubers-video-1.mp4"),
      img("/gallery/iyambae-lanzamiento-watson-bookcubers-3.jpg"),
      img("/gallery/iyambae-lanzamiento-watson-bookcubers-4.jpg"),
      img("/gallery/iyambae-lanzamiento-watson-bookcubers-5.jpg"),
    ],
    credit: null,
  },
  {
    id: "rightsx-summit-2026",
    category: "global",
    title_en: "Bookcubers will collaborate with the RightsX Summit 2026 and support Panel B",
    title_es: "Bookcubers colaborará con el RightsX Summit 2026 y apoyará el Panel B",
    caption_en:
      "On 9 November, we took part in a meeting with UN Human Rights and the committee of the RightsX Summit 2026, which takes place on 18 and 19 November in Geneva and online. As an NGO, we will be collaborating with the Summit, and on Thursday 19 November we will support Panel B, \"Building the future\", contributing our expertise in agentic AI and civic platforms, the field behind the civic tools we build in Bolivia, such as JOPÓI. Our president, Carlos Olivera, represented us at the meeting. RightsX is a global platform for human rights innovation that brings together governments, the UN system, civil society, the private sector and innovators. The 2026 Summit, a catalytic initiative of the Global Alliance for Human Rights, runs over two days. On 18 November, an online Solutions Festival of interactive roundtables on practical challenges for human rights in the digital age, with sessions such as WITNESS on protecting rights when anything can be faked and Access Now on internet shutdowns with no end. On 19 November, a hybrid high-level day at the Palais des Nations with keynotes, panels and lightning talks. Panel B, from 11:20 to 12:30 Geneva time (6:20 to 7:30 a.m. in Bolivia), asks how data, technology and emerging capabilities can enable a future-ready human rights system, with Danielle Bell, Anwar Mahfoudh, Anita Gurumurthy, Sara Wahedi and Daniel Odongo. Programme and registration: rightsx.ohchr.org",
    caption_es:
      "El 9 de noviembre participamos en una reunión con Derechos Humanos de la ONU y el comité del RightsX Summit 2026, que se realiza el 18 y 19 de noviembre en Ginebra y en línea. Como ONG, vamos a colaborar con el Summit, y el jueves 19 de noviembre apoyaremos el Panel B, \"Building the future\" (Construyendo el futuro), aportando nuestra experiencia en IA agéntica y plataformas cívicas, el campo detrás de las herramientas cívicas que construimos en Bolivia, como JOPÓI. Nos representó en la reunión nuestro presidente, Carlos Olivera. RightsX es una plataforma global para la innovación en derechos humanos que reúne a gobiernos, el sistema de la ONU, la sociedad civil, el sector privado e innovadores. El Summit 2026, una iniciativa catalizadora de la Global Alliance for Human Rights, dura dos días. El 18 de noviembre, un Solutions Festival en línea con mesas redondas interactivas sobre desafíos prácticos de los derechos humanos en la era digital, con sesiones como la de WITNESS sobre cómo proteger los derechos cuando todo puede falsificarse y la de Access Now sobre los apagones de internet que no terminan. El 19 de noviembre, una jornada de alto nivel híbrida en el Palacio de las Naciones con discursos centrales, paneles y charlas relámpago. El Panel B, de 11:20 a 12:30 hora de Ginebra (de 6:20 a 7:30 de la mañana en Bolivia), se pregunta cómo los datos, la tecnología y las capacidades emergentes pueden habilitar un sistema de derechos humanos preparado para el futuro, con Danielle Bell, Anwar Mahfoudh, Anita Gurumurthy, Sara Wahedi y Daniel Odongo. Programa e inscripción: rightsx.ohchr.org",
    location_en: "RightsX Summit 2026 · Geneva and online",
    location_es: "RightsX Summit 2026 · Ginebra y en línea",
    date_en: "November 2026",
    date_es: "Noviembre 2026",
    media: [
      img("/gallery/rightsx-summit-2026-reunion-1.jpg"),
      img("/gallery/rightsx-summit-2026-reunion-2.jpg"),
      img("/gallery/rightsx-summit-2026-panel-b.jpg"),
    ],
    credit: null,
  },
  {
    id: "to-check-a-page-leave-it-2026",
    category: "education",
    title_en: "To check a page, you have to leave it",
    title_es: "Para verificar una página, hay que salir de ella",
    caption_en:
      "How many times have you forwarded a message without knowing who wrote it? Our president, Carlos Olivera, made this video for Bookcubers: under two minutes to learn the simple trick professional fact-checkers use, and to try it with your own family. Press play, and if it helps, share it with the person in your family who forwards everything (after checking, of course).",
    caption_es:
      "¿Cuántas veces reenviaste un mensaje sin saber quién lo escribió? Nuestro presidente, Carlos Olivera, hizo este video a nombre de Bookcubers: menos de dos minutos para aprender el truco simple que usan los verificadores profesionales y probarlo con tu propia familia. Dale play y, si te sirve, compartilo con ese familiar que reenvía todo (después de verificar, claro).",
    location_en: "Santa Cruz de la Sierra, Bolivia",
    location_es: "Santa Cruz de la Sierra, Bolivia",
    date_en: "October 2026",
    date_es: "Octubre 2026",
    media: [vid("/gallery/to-check-a-page-leave-it-carlos-olivera-bookcubers.mp4")],
  },
  {
    id: "ydn-minigrant-jopoi-impact-story-2026",
    category: "accessibility",
    title_en: "JOPÓI, a Youth Democracy Network Mini Grants impact story",
    title_es: "JOPÓI, historia de impacto de los Mini Grants de Youth Democracy Network",
    caption_en:
      "Youth Democracy Network has published the impact story of JOPÓI, the project we carried out in Bolivia with their Mini Grant. In Santa Cruz, only 2 of more than 430 departmental laws mention disability, and those laws are published as scanned PDFs that screen readers cannot open. So 15 young people with disabilities (10 with visual impairment and 5 with other disabilities) led an audit of their own Departmental Legislative Assembly: we built JOPÓI, a free app that reads laws aloud and turns them into braille and Easy Read; fellows with visual impairment took the legislators' seats while legislators followed a real bill blindfolded; and we took the session to Bolivia's largest public university, with 200 attendees. Afterwards, legislators rated their own Assembly 1.07 out of 5 for people with disabilities, and 14 of 15 gave the lowest possible score. The fellows documented 20 institutional barriers, and by August 4 in 10 were being solved on the spot, up from 1 in 10. More than 24,000 people watched the first session live, we taught ourselves to program and built JOPOBOT and INTERMUN, and a national deputy committed in writing to support INTERMUN. Thank you, Youth Democracy Network, for the opportunity, for your trust and for funding young people who decided to change how a parliament listens. This is a milestone that will mark generations of Bolivians with disabilities, and we are only just beginning.",
    caption_es:
      "Youth Democracy Network publicó la historia de impacto de JOPÓI, el proyecto que hicimos en Bolivia gracias a su Mini Grant. En Santa Cruz, solo 2 de más de 430 leyes departamentales mencionan la discapacidad, y esas leyes se publican como PDF escaneados que ningún lector de pantalla puede abrir. Por eso, 15 jóvenes con discapacidad (10 con discapacidad visual y 5 con otras discapacidades) lideraron una auditoría a su propia Asamblea Legislativa Departamental: creamos JOPÓI, una app gratuita que lee las leyes en voz alta y las convierte a braille y Lectura Fácil; las y los becarios con discapacidad visual ocuparon las curules mientras las y los asambleístas seguían un proyecto de ley real con los ojos vendados; y llevamos la sesión a la universidad pública más grande de Bolivia, con 200 asistentes. Después, las y los legisladores calificaron a su propia Asamblea con 1,07 sobre 5 en accesibilidad, y 14 de 15 dieron la nota más baja posible. Las y los becarios documentaron 20 barreras institucionales, y para agosto 4 de cada 10 se resolvían en el momento, cuando antes era 1 de cada 10. Más de 24.000 personas siguieron en vivo la primera sesión, aprendimos a programar por nuestra cuenta y construimos JOPOBOT e INTERMUN, y un diputado nacional comprometió por escrito su apoyo a INTERMUN. Gracias, Youth Democracy Network, por la oportunidad, por la confianza y por el financiamiento a jóvenes que decidieron cambiar la forma en que un parlamento escucha. Este es un hito que va a marcar a generaciones de bolivianas y bolivianos con discapacidad, y recién estamos comenzando.",
    location_en: "Departmental Legislative Assembly of Santa Cruz, Bolivia",
    location_es: "Asamblea Legislativa Departamental de Santa Cruz, Bolivia",
    date_en: "October 2026",
    date_es: "Octubre 2026",
    source_url:
      "https://www.linkedin.com/posts/youth-democracy-network_ydnminigrantshashtag-youthdemocracynetworkhashtag-activity-7519044363558227969-eqM2",
    media: [
      img("/gallery/ydn-minigrant-jopoi-bookcubers-1.jpg"),
      img("/gallery/ydn-minigrant-jopoi-bookcubers-2.jpg"),
      img("/gallery/ydn-minigrant-jopoi-bookcubers-3.jpg"),
      img("/gallery/ydn-minigrant-jopoi-bookcubers-4.jpg"),
      img("/gallery/ydn-minigrant-jopoi-bookcubers-5.jpg"),
    ],
  },
  {
    id: "global-youth-poster-2026",
    category: "global",
    title_en: "Your poster could hang inside the UN in Geneva",
    title_es: "Tu cartel puede colgar dentro de la ONU, en Ginebra",
    caption_en:
      "Our president Carlos Olivera is part of the Advisory Group of Youth4Rights, the youth branch of the Global Alliance for Human Rights, and from there the Global Youth Poster Competition was launched: a worldwide poster contest with one question, what does democracy mean to you? It is open to young people aged 15 to 25 from any country, Bolivia included, free, one poster per person, designed in vertical A0 format and submitted as a PDF through a Drive link in the official form. It must be your own work, made without artificial intelligence. The jury will select 10 posters to be exhibited at the Palais des Nations in Geneva on 16 and 17 November. Deadline: 31 October. The call is in English; if you need help with the requirements, message us and we will walk you through it. Official call: globalalliance.un.org/news-and-events/global-youth-poster-competition",
    caption_es:
      "Nuestro presidente, Carlos Olivera, forma parte del Grupo Asesor de Youth4Rights, la rama juvenil de la Global Alliance for Human Rights, y desde ahí se lanzó el Global Youth Poster Competition: un concurso mundial de carteles con una sola pregunta, ¿qué significa la democracia para vos? Es para jóvenes de 15 a 25 años de cualquier país, Bolivia incluida, gratis y con un solo cartel por persona, diseñado en formato A0 vertical y enviado en PDF pegando un enlace de Drive en el formulario oficial. Tiene que ser obra tuya, sin inteligencia artificial. El jurado elegirá 10 carteles que se exhibirán en el Palacio de las Naciones de Ginebra el 16 y 17 de noviembre. Cierra el 31 de octubre, no lo dejes para el último día. La convocatoria está en inglés; si necesitás ayuda con los requisitos, escribinos y te acompañamos. Convocatoria oficial: globalalliance.un.org/news-and-events/global-youth-poster-competition",
    location_en: "Youth4Rights · Global Alliance for Human Rights",
    location_es: "Youth4Rights · Global Alliance for Human Rights",
    date_en: "October 2026",
    date_es: "Octubre 2026",
    media: [vid("/gallery/global-youth-poster-competition-youth4rights-bookcubers.mp4")],
  },
  {
    id: "destacados-bolivia-2026",
    category: "community",
    title_en: "Our founder Carlos receives the DESTACADOS BOLIVIA 2026 International Award",
    title_es: "Nuestro fundador Carlos recibe el Galardón Internacional DESTACADOS BOLIVIA 2026",
    caption_en:
      "At a gala night at the Radisson hotel, the organizing committee and the Association for Education and Development (APED) honored Carlos Andrés Olivera Caballero in the category Youth Leadership: Great Contribution to the Development of Santa Cruz and Bolivia. The official document recognizes his work founding youth support initiatives, his constant commitment to education and volunteering, and his role representing Bolivian youth before international organizations. The committee described him as \"a humble person, an entrepreneur, a volunteer, truly outstanding, a great human being for our country.\" Those of us who work beside him at Bookcubers, the organization he founded in 2019 to democratize access to education and technology, know that is his true essence: leadership exercised as service. Congratulations, Carlos!",
    caption_es:
      "En una noche de gala en el hotel Radisson, la comisión organizadora y la Asociación Para la Educación y el Desarrollo (APED) reconocieron a Carlos Andrés Olivera Caballero en la categoría Liderazgo Juvenil: Gran Aporte al Desarrollo de Santa Cruz y Bolivia. El documento oficial destaca su labor al fundar iniciativas de apoyo juvenil, su trabajo constante en educación y voluntariado, y su rol como representante de la juventud boliviana ante organismos internacionales. El comité lo describió como \"una persona humilde, emprendedor, voluntario, muy destacado, un gran ser humano para nuestro país\". Quienes trabajamos a su lado en Bookcubers, la organización que fundó en 2019 para democratizar el acceso a la educación y la tecnología, sabemos que esa es su verdadera esencia: un liderazgo que se ejerce desde el servicio. ¡Felicidades, Carlos!",
    location_en: "Radisson Hotel, Santa Cruz, Bolivia",
    location_es: "Hotel Radisson, Santa Cruz, Bolivia",
    date_en: "October 2026",
    date_es: "Octubre 2026",
    media: [
      img("/gallery/galardon-destacados-bolivia-2026-carlos-olivera-bookcubers.jpg"),
      vid("/gallery/galardon-destacados-bolivia-2026-carlos-olivera-bookcubers-video.mp4"),
      img("/gallery/galardon-destacados-bolivia-2026-carlos-olivera-bookcubers-2.jpg"),
      img("/gallery/galardon-destacados-bolivia-2026-carlos-olivera-bookcubers-3.jpg"),
      img("/gallery/galardon-destacados-bolivia-2026-carlos-olivera-bookcubers-4.jpg"),
      vid("/gallery/galardon-destacados-bolivia-2026-carlos-olivera-bookcubers-video-2.mp4"),
      img("/gallery/galardon-destacados-bolivia-2026-carlos-olivera-bookcubers-5.jpg"),
      img("/gallery/galardon-destacados-bolivia-2026-carlos-olivera-bookcubers-6.jpg"),
      img("/gallery/galardon-destacados-bolivia-2026-carlos-olivera-bookcubers-7.jpg"),
    ],
  },
  {
    id: "datec-audits-2026",
    category: "ai-governance",
    title_en: "CJIAL audits how 9 companies use AI, at DATEC's AI Experience Center",
    title_es: "El CJIAL audita el uso de IA en 9 empresas, en el Centro de Experiencia en IA de DATEC",
    caption_en:
      "Together with DATEC and the Bolivia-Argentina Bilateral Chamber of Commerce, our CJIAL council launched an audit of how 9 private companies apply artificial intelligence. The companies opened their AI practices to us, and we are working with them so that AI never imposes burdens that threaten human rights or replaces people: it must remain a tool that supports workers, protects their integrity and expands economic and social equality of opportunity. The event counted on the presence of Martín Dockweiler, and the audit that began that day is still ongoing.",
    caption_es:
      "Junto a DATEC y la Cámara Bilateral de Comercio Bolivia-Argentina, nuestro consejo CJIAL inició una auditoría sobre cómo 9 empresas privadas aplican la inteligencia artificial. Las empresas nos abrieron sus prácticas de IA, y trabajamos con ellas para que la IA nunca imponga cargas que amenacen los derechos humanos ni reemplace a las personas: debe ser una herramienta que apoye a los trabajadores, proteja su integridad y amplíe la igualdad de oportunidades económicas y sociales. El evento contó con la presencia de Martín Dockweiler, y la auditoría que comenzó ese día sigue en curso.",
    location_en: "DATEC headquarters, Banco Mercantil Santa Cruz Tower",
    location_es: "Sede principal de DATEC, Torre Banco Mercantil Santa Cruz",
    date_en: "July 2026",
    date_es: "Julio 2026",
    media: [
      vid("/gallery/carlos-olivera-auditoria-ia-empresas-datec-bookcubers.mp4"),
      img("/gallery/auditoria-ia-empresas-datec-cjial-bookcubers.jpg"),
      img("/gallery/auditoria-ia-empresas-datec-cjial-bookcubers-2.jpg"),
      img("/gallery/auditoria-ia-empresas-datec-cjial-bookcubers-3.jpg"),
      img("/gallery/auditoria-ia-empresas-datec-cjial-bookcubers-4.jpg"),
    ],
  },
  {
    id: "ley-ia-gobernacion-2026",
    category: "ai-governance",
    title_en: "We presented the first AI Law to the Santa Cruz Government, and it was accepted",
    title_es: "Presentamos la primera Ley de IA a la Gobernación de Santa Cruz, y fue aceptada",
    caption_en:
      "We presented the first Artificial Intelligence Law proposal to the Government of Santa Cruz, a pioneering initiative in Latin America: AI applied with a human-rights approach, protecting individual liberties, reducing bureaucracy and safeguarding our culture. The proposal was accepted and is now under legislative treatment. At the table: the Government's chief legal advisor, assembly members Marcelo Villagra, Elimar García and María René Álvarez, the Government's head of technology Jorge Claure, and the Bookcubers team.",
    caption_es:
      "Presentamos la primera propuesta de Ley de Inteligencia Artificial a la Gobernación de Santa Cruz, una iniciativa pionera en Latinoamérica: IA aplicada con enfoque de derechos humanos, protegiendo las libertades individuales, reduciendo la burocracia y resguardando nuestra cultura. La propuesta fue aceptada y ahora está en tratamiento legislativo. En la mesa: el asesor jurídico de la Gobernación, los asambleístas Marcelo Villagra, Elimar García y María René Álvarez, el encargado de tecnología de la Gobernación Jorge Claure, y el equipo de Bookcubers.",
    location_en: "Government of Santa Cruz, Bolivia",
    location_es: "Gobernación de Santa Cruz, Bolivia",
    date_en: "June 2026",
    date_es: "Junio 2026",
    media: [
      img("/gallery/presentacion-ley-ia-gobernacion-santa-cruz-bookcubers.jpg"),
      img("/gallery/presentacion-ley-ia-gobernacion-santa-cruz-bookcubers-2.jpg"),
      img("/gallery/presentacion-ley-ia-gobernacion-santa-cruz-bookcubers-3.jpg"),
      img("/gallery/presentacion-ley-ia-gobernacion-santa-cruz-bookcubers-4.jpg"),
      img("/gallery/presentacion-ley-ia-gobernacion-santa-cruz-bookcubers-5.jpg"),
      img("/gallery/presentacion-ley-ia-gobernacion-santa-cruz-bookcubers-6.jpg"),
      img("/gallery/presentacion-ley-ia-gobernacion-santa-cruz-bookcubers-7.jpg"),
      img("/gallery/presentacion-ley-ia-gobernacion-santa-cruz-bookcubers-8.jpg"),
    ],
  },
  {
    id: "ylf-japan-2026",
    category: "global",
    pinned: true,
    title_en: "Carlos represents Bolivia at the UN Youth Leader Fund in Japan",
    title_es: "Carlos representa a Bolivia en el Youth Leader Fund de la ONU en Japón",
    caption_en:
      "Our president Carlos Andrés Olivera completed the UN Youth Leader Fund for a World without Nuclear Weapons (UNODA–UNITAR), working in Hiroshima and Nagasaki with young leaders from around the world. He is also co-author of the official Disarmament Handbook — his chapter brings AI and offline civic technology into peace advocacy.",
    caption_es:
      "Nuestro presidente Carlos Andrés Olivera culminó el Youth Leader Fund for a World without Nuclear Weapons de la ONU (UNODA–UNITAR), trabajando en Hiroshima y Nagasaki junto a jóvenes líderes de todo el mundo. Además es coautor del Manual Oficial de Desarme — su capítulo lleva la IA y la tecnología cívica offline a la incidencia por la paz.",
    location_en: "Hiroshima & Nagasaki, Japan",
    location_es: "Hiroshima y Nagasaki, Japón",
    date_en: "July 2026",
    date_es: "Julio 2026",
    media: [
      img("/gallery/co-japan-21.jpg"),
      img("/gallery/co-japan-16.jpg"),
      img("/gallery/co-japan-09.jpg"),
      img("/gallery/co-japan-10.jpg"),
      img("/gallery/co-japan-06.jpg"),
      img("/gallery/co-japan-07.jpg"),
      img("/gallery/co-japan-08.jpg"),
      img("/gallery/co-japan-12.jpg"),
      img("/gallery/co-japan-14.jpg"),
      img("/gallery/co-japan-17.jpg"),
      img("/gallery/co-japan-23.jpg"),
      img("/gallery/co-japan-27.jpg"),
      img("/gallery/co-japan-29.jpg"),
    ],
  },
  {
    id: "toyp-2026",
    category: "global",
    title_en: "TOYP Santa Cruz 2026 — Ten Outstanding Young Persons",
    title_es: "Premios TOYP Santa Cruz 2026 — Diez Jóvenes Sobresalientes",
    caption_en:
      "Carlos Olivera was honored at the TOYP Santa Cruz 2026 Awards (JCI Oriente) in the category Contribution to Children, World Peace or Human Rights — recognition of the impact our volunteers create every day.",
    caption_es:
      "Carlos Olivera fue galardonado en los Premios TOYP Santa Cruz 2026 (JCI Oriente) en la categoría Contribución a la Niñez, la Paz Mundial o los Derechos Humanos — un testimonio del impacto que nuestros voluntarios generan todos los días.",
    location_en: "UAGRM Mahatma Gandhi Auditorium, Santa Cruz",
    location_es: "Auditorio Mahatma Gandhi de la UAGRM, Santa Cruz",
    date_en: "July 3, 2026",
    date_es: "3 de julio de 2026",
    media: [
      img("/gallery/co-toyp-25.jpg"),
      img("/gallery/co-toyp-22.jpg"),
      img("/gallery/co-toyp-20.jpg"),
      img("/gallery/co-toyp-13.jpg"),
      img("/gallery/co-toyp-26.jpg"),
    ],
  },
  {
    id: "cjial-2026",
    category: "ai-governance",
    title_en: "CJIAL is born — Latin America's youth AI-governance council",
    title_es: "Nace el CJIAL — Consejo Juvenil de Inteligencia Artificial Latinoamericano",
    caption_en:
      "We officially launched CJIAL, a pioneering Latin American initiative for AI development and governance with human rights at its core. At the launch — hosted by UAGRM International Relations — we presented the first Youth Declaration on Artificial Intelligence, written entirely by our council.",
    caption_es:
      "Lanzamos oficialmente el CJIAL, una propuesta pionera en Latinoamérica para el desarrollo y la gobernanza de la IA con enfoque innegociable en Derechos Humanos. En la inauguración — en Relaciones Internacionales de la UAGRM — presentamos la primera Declaración Juvenil sobre Inteligencia Artificial, creada íntegramente por nuestro Consejo.",
    location_en: "UAGRM, Santa Cruz, Bolivia",
    location_es: "UAGRM, Santa Cruz, Bolivia",
    date_en: "2026",
    date_es: "2026",
    media: [
      img("/gallery/co-cjial-18.jpg"),
      img("/gallery/co-cjial-05.jpg"),
      img("/gallery/co-cjial-15.jpg"),
      img("/gallery/co-cjial-03.jpg"),
      img("/gallery/co-cjial-24.jpg"),
      img("/gallery/co-cjial-19.jpg"),
      img("/gallery/co-cjial-28.jpg"),
    ],
  },
  {
    id: "jopoi-2026",
    category: "accessibility",
    title_en: "JOPÓI — legislators experience accessibility barriers firsthand",
    title_es: "JOPÓI — asambleístas viven en carne propia las barreras de accesibilidad",
    caption_en:
      "First Mirror Session of the JOPÓI Project: we turned the Departmental Legislative Assembly into a space of democratic empathy. Legislators were blindfolded to experience the system's barriers, while 10 young people with visual disabilities and neurodivergent youth took the official seats. Broadcast live to 24,000+ people. Every insight feeds the Departmental Youth Declaration we aim to raise into law.",
    caption_es:
      "Primera Sesión Espejo del Proyecto JOPÓI: convertimos la Asamblea Legislativa Departamental en un espacio de empatía democrática. Los asambleístas fueron vendados para experimentar las barreras del sistema, mientras 10 jóvenes con discapacidad visual y jóvenes neurodivergentes ocuparon los curules oficiales. Transmitido en vivo a más de 24.000 personas. Cada aporte alimenta la Declaración Juvenil Departamental que buscamos elevar a rango de ley.",
    location_en: "Departmental Legislative Assembly, Santa Cruz",
    location_es: "Asamblea Legislativa Departamental, Santa Cruz",
    date_en: "2026",
    date_es: "2026",
    media: [
      img("/gallery/co-jopoi-01.jpg"),
      img("/gallery/co-jopoi-02.jpg"),
      img("/gallery/co-jopoi-04.jpg"),
    ],
  },
  {
    id: "cosp19-2026",
    category: "global",
    title_en: "Cristhian speaks at the United Nations — COSP19, New York",
    title_es: "Cristhian habla en las Naciones Unidas — COSP19, Nueva York",
    caption_en:
      "Our co-founder Cristhian Vargas represented Bolivia at the 19th Conference of States Parties to the CRPD (COSP19) at UN Headquarters in New York — bringing the voices of indigenous communities and persons with disabilities to the world's highest human-rights stage.",
    caption_es:
      "Nuestro co-founder Cristhian Vargas representó a Bolivia en la 19ª Conferencia de los Estados Parte de la CDPD (COSP19) en la sede de la ONU en Nueva York — llevando las voces de las comunidades indígenas y de las personas con discapacidad al máximo escenario de derechos humanos del mundo.",
    location_en: "United Nations Headquarters, New York",
    location_es: "Sede de las Naciones Unidas, Nueva York",
    date_en: "June 2026",
    date_es: "Junio 2026",
    media: [
      vid("/gallery/cristhian-vargas-cosp19-speech-united-nations.mp4"),
      img("/gallery/cristhian-vargas-cosp19-general-assembly-hall.jpg"),
      img("/gallery/cristhian-vargas-cosp19-united-nations-session.jpg"),
      img("/gallery/cristhian-vargas-cosp19-un-emblem-new-york.jpg"),
      img("/gallery/bookcubers-delegation-cosp19-united-nations-new-york.jpg"),
      img("/gallery/cristhian-vargas-cosp19-general-assembly-new-york.jpg"),
    ],
  },
  {
    id: "unesco-2025",
    category: "global",
    title_en: "UNESCO world champion in audiovisual production",
    title_es: "Campeón mundial UNESCO en producción audiovisual",
    caption_en:
      "Carlos Olivera was awarded as UNESCO world champion in audiovisual production — proof that stories told from Bolivia can win on the world stage.",
    caption_es:
      "Carlos Olivera fue premiado como campeón mundial UNESCO en producción audiovisual — prueba de que las historias contadas desde Bolivia pueden ganar en el escenario mundial.",
    location_en: "UNESCO Global Forum",
    location_es: "Foro Global de la UNESCO",
    date_en: "2025",
    date_es: "2025",
    media: [
      img("/gallery/carlos-olivera-siendo-premiado-campeon-mundial-unesco-en-produccion-au.jpg"),
      img("/gallery/carlos-olivera-siendo-premiado-campeon-mundial-unesco-en-produccion-au-2.jpg"),
      img("/gallery/carlos-olivera-siendo-premiado-campeon-mundial-unesco-en-produccion-au-3.jpg"),
    ],
  },
  {
    id: "unodc-tokyo",
    category: "global",
    title_en: "Co-chairing the 4th UNODC Global Youth Forum in Tokyo",
    title_es: "Co-chair en el 4º Global Youth Forum de la UNODC en Tokio",
    caption_en:
      "Carlos Olivera served as co-chair at the 4th UNODC Global Youth Forum in Tokyo, Japan — representing Latin American youth in global conversations on justice and crime prevention.",
    caption_es:
      "Carlos Olivera fue co-chair en el 4º Global Youth Forum de la UNODC en Tokio, Japón — representando a la juventud latinoamericana en las conversaciones globales sobre justicia y prevención del delito.",
    location_en: "Tokyo, Japan",
    location_es: "Tokio, Japón",
    date_en: "UNODC Global Youth Forum",
    date_es: "Global Youth Forum de la UNODC",
    media: [
      img("/gallery/carlos-olivera-fundador-de-bookcubers-como-co-chair-en-el-4-global-you.jpg"),
      img("/gallery/carlos-olivera-fundador-de-bookcubers-en-el-4-global-youth-forum-de-la.jpg"),
      img("/gallery/carlos-olivera-fundador-de-bookcubers-en-el-4-global-youth-forum-de-la-2.jpg"),
    ],
  },
  {
    id: "ldc3-un",
    category: "global",
    title_en: "Bolivia's delegate at the UN LDC3 Conference",
    title_es: "Delegado de Bolivia en la Conferencia LDC3 de la ONU",
    caption_en:
      "Carlos Olivera addressed the plenary session as Bolivia's delegate at the UN Conference on Least Developed Countries (LDC3) — watch his speech.",
    caption_es:
      "Carlos Olivera habló en la sesión plenaria como delegado de Bolivia en la Conferencia de la ONU sobre Países Menos Adelantados (LDC3) — mira su discurso.",
    location_en: "United Nations — LDC3",
    location_es: "Naciones Unidas — LDC3",
    date_en: "UN Plenary Session",
    date_es: "Sesión Plenaria de la ONU",
    media: [
      vid("/gallery/un-plenary-session-speech-ldc3-carlos-andres-olivera-caballero-bookcub.mp4"),
      img("/gallery/carlos-fundador-de-bookcubers-delegado-de-bolivia-en-ldc3-de-naciones-.jpg"),
    ],
  },
  {
    id: "youth-democracy",
    category: "global",
    title_en: "Indigenous digital sovereignty at the Youth Democracy Network",
    title_es: "Soberanía digital indígena en la Youth Democracy Network",
    caption_en:
      "Carlos took our flag to the Youth Democracy Network: technology governed by and for communities — including indigenous ones — is a democratic right.",
    caption_es:
      "Carlos llevó nuestra bandera a la Youth Democracy Network: la tecnología gobernada por y para las comunidades — incluidas las indígenas — es un derecho democrático.",
    location_en: "Youth Democracy Network",
    location_es: "Youth Democracy Network",
    date_en: "International forum",
    date_es: "Foro internacional",
    media: [
      img("/gallery/carlos-fundador-de-bookcubers-en-la-youth-democracy-network-promoviend.jpg"),
      img("/gallery/carlos-fundador-de-bookcubers-en-la-youth-democracy-network-promoviend-2.jpg"),
      img("/gallery/carlos-fundador-de-bookcubers-en-la-youth-democracy-network-promoviend-3.jpg"),
      img("/gallery/carlos-fundador-de-bookcubers-en-la-youth-democracy-network-promoviend-4.jpg"),
    ],
  },
  {
    id: "premio-joven",
    category: "global",
    title_en: "Premio Joven — Santa Cruz Government's highest youth honor",
    title_es: "Premio Joven — el galardón más importante de la Gobernación",
    caption_en:
      "Carlos and Fernando received the Premio Joven, the Santa Cruz Government's most important award, for their work in environment and youth development.",
    caption_es:
      "Carlos y Fernando recibieron el Premio Joven, el galardón más importante de la Gobernación de Santa Cruz, por su trabajo en medio ambiente y desarrollo juvenil.",
    location_en: "Santa Cruz, Bolivia",
    location_es: "Santa Cruz, Bolivia",
    date_en: "Gobernación de Santa Cruz",
    date_es: "Gobernación de Santa Cruz",
    media: [img("/gallery/carlos-y-fernando-miembros-de-bookcubers-recibiendo-el-premio-joven-ga.jpg")],
  },
  {
    id: "gengo-academy",
    category: "sovereignty",
    title_en: "Gengo Academy in action: Guaraní youth recovering their language",
    title_es: "Gengo Academy en acción: jóvenes guaraníes recuperando su lengua",
    caption_en:
      "Gengo Academy helps Guaraní youth in Charagua recover their own language, with an offline learning website and printed textbooks, funded by a U.S. State Department AEIF grant. The share of participants able to hold a basic conversation in Guaraní rose from 3% to 52%, measured before and after. Recognized publicly by the U.S. Embassy and the Municipal Government.",
    caption_es:
      "Gengo Academy ayuda a jóvenes guaraníes de Charagua a recuperar su propia lengua, con un sitio de aprendizaje que funciona sin internet y libros de texto impresos, con el financiamiento de un grant AEIF del Departamento de Estado de EE.UU. La proporción de participantes capaces de sostener una conversación básica en guaraní pasó del 3% al 52%, medida antes y después. Reconocida públicamente por la Embajada de EE.UU. y el Gobierno Municipal.",
    location_en: "Charagua, Bolivia",
    location_es: "Charagua, Bolivia",
    date_en: "Ongoing program",
    date_es: "Programa en curso",
    media: [
      vid("/gallery/video-de-gengo-academy-en-accion-bookcubers.mp4"),
      vid("/gallery/video-de-gengo-academy-en-accion-bookcubers-2.mp4"),
      vid("/gallery/video-de-gengo-academy-en-accion-bookcubers-3.mp4"),
      img("/gallery/u-s-embassy-post-on-gengo-academy.jpg"),
      img("/gallery/municipal-government-post-on-gengo-academy-bookcubers.jpg"),
    ],
    credit: null,
  },
  {
    id: "soberania-lomerio",
    category: "sovereignty",
    title_en: "Indigenous digital sovereignty in San Antonio de Lomerío",
    title_es: "Soberanía digital indígena en San Antonio de Lomerío",
    caption_en:
      "Our Indigenous Digital Sovereignty workshops reached the community of San Antonio de Lomerío (Zapocó) — because no community should be a spectator of the digital age.",
    caption_es:
      "Nuestros talleres de Soberanía Digital Indígena llegaron a la comunidad de San Antonio de Lomerío (Zapocó) — porque ninguna comunidad debería ser espectadora de la era digital.",
    location_en: "San Antonio de Lomerío, Bolivia",
    location_es: "San Antonio de Lomerío, Bolivia",
    date_en: "Community workshop",
    date_es: "Taller comunitario",
    media: [
      img("/gallery/actividad-de-soberania-digital-indigena-bookcubers-en-la-comunidad-san.jpg"),
      img("/gallery/actividad-de-soberania-digital-indigena-bookcubers-en-la-comunidad-san-2.jpg"),
    ],
  },
  {
    id: "zamuco-protocol",
    category: "territory",
    title_en: "The Zamuco Protocol — walking the Ayoreode Corridor",
    title_es: "The Zamuco Protocol — recorriendo el Corredor Ayoreode",
    caption_en:
      "With The Zamuco Protocol we accompany Ayoreode communities in defending their territory: field visits along the Ayoreode Corridor, community consultations on the TEJIDO, refurbished classrooms with UAGRM, and university recognition for our coordinator Fernando Aireyú Chajtur.",
    caption_es:
      "Con The Zamuco Protocol acompañamos a las comunidades ayoreode en la defensa de su territorio: recorridos por el Corredor Ayoreode, consultas comunitarias sobre el TEJIDO, salas refaccionadas junto a la UAGRM y el reconocimiento universitario a nuestro coordinador Fernando Aireyú Chajtur.",
    location_en: "Ayoreode Corridor, Bolivian Chaco",
    location_es: "Corredor Ayoreode, Chaco boliviano",
    date_en: "Ongoing program",
    date_es: "Programa en curso",
    media: [
      img("/gallery/fernando-y-voluntarios-de-bookcubers-recorriendo-el-corredor-ayoreode-.jpg"),
      img("/gallery/fernando-y-voluntarios-de-bookcubers-recorriendo-el-corredor-ayoreode--2.jpg"),
      img("/gallery/fernando-y-voluntarios-de-bookcubers-consultando-con-con-las-comunidad.jpg"),
      img("/gallery/fernando-y-voluntarios-de-bookcubers-consultando-con-con-las-comunidad-2.jpg"),
      img("/gallery/fernando-y-voluntarios-de-bookcubers-consultando-con-con-las-comunidad-3.jpg"),
      img("/gallery/fernando-chajtur-inaugurando-salas-refaccionadas-en-conjunto-con-la-ua.jpg"),
      img("/gallery/fernando-aireyu-chajtur-recibiendo-un-reconocimiento-de-la-uagrm-por-s.jpg"),
    ],
  },
  {
    id: "huertos-aula",
    category: "territory",
    title_en: "Classroom gardens — where ecology is learned by planting",
    title_es: "Huertos-aula — donde la ecología se aprende sembrando",
    caption_en:
      "Our classroom-garden program turns schoolyards into living labs: students learn ecology, food sovereignty and teamwork by planting. The community response made it to local media and social networks.",
    caption_es:
      "Nuestro programa de huertos-aula convierte los patios escolares en laboratorios vivos: los estudiantes aprenden ecología, soberanía alimentaria y trabajo en equipo sembrando. La respuesta de la comunidad llegó a medios locales y redes.",
    location_en: "Santa Cruz, Bolivia",
    location_es: "Santa Cruz, Bolivia",
    date_en: "Ongoing program",
    date_es: "Programa en curso",
    media: [
      img("/gallery/actividad-huertos-aula-bookcubers.jpg"),
      img("/gallery/actividad-huertos-aula-bookcubers-2.jpg"),
      img("/gallery/actividad-huertos-aula-bookcubers-3.jpg"),
      img("/gallery/post-en-redes-sobre-nuestros-huertos-aula-bookcubers.jpg"),
      img("/gallery/post-en-redes-sobre-nuestros-huertos-aula-bookcubers-2.jpg"),
    ],
  },
  {
    id: "escuela-aguarague",
    category: "education",
    title_en: "Itinerant School of the Aguaragüe",
    title_es: "Escuela Itinerante del Aguaragüe",
    caption_en:
      "Our Itinerant School travels to where the classroom doesn't reach: critical reading, environment and leadership for youth in the communities of the Aguaragüe.",
    caption_es:
      "Nuestra Escuela Itinerante viaja hasta donde el aula no llega: lectura crítica, medio ambiente y liderazgo para jóvenes en las comunidades del Aguaragüe.",
    location_en: "Aguaragüe, Bolivian Chaco",
    location_es: "Aguaragüe, Chaco boliviano",
    date_en: "Field program",
    date_es: "Programa de campo",
    media: [
      img("/gallery/actividad-escuela-itinerante-aguarague-bookcubers.jpg"),
      img("/gallery/actividad-escuela-itinerante-aguarague-bookcubers-2.jpg"),
      img("/gallery/actividad-escuela-itinerante-aguarague-bookcubers-3.jpg"),
      img("/gallery/actividad-escuela-itinerante-aguarague-bookcubers-4.jpg"),
    ],
  },
  {
    id: "media-literacy-lede",
    category: "education",
    title_en: "Media literacy with the LEDE method",
    title_es: "Alfabetización mediática con el método LEDE",
    caption_en:
      "Training young people to detect misinformation with our LEDE method — because critical reading is self-defense in the digital age.",
    caption_es:
      "Capacitamos a jóvenes para detectar desinformación con nuestro método LEDE — porque la lectura crítica es defensa personal en la era digital.",
    location_en: "Santa Cruz, Bolivia",
    location_es: "Santa Cruz, Bolivia",
    date_en: "Training workshop",
    date_es: "Taller de capacitación",
    media: [
      img("/gallery/actividad-de-capacitacion-en-media-literacy-y-el-metodo-lede-bookcuber.jpg"),
      img("/gallery/actividad-de-capacitacion-en-media-literacy-y-el-metodo-lede-bookcuber-2.jpg"),
      img("/gallery/actividad-de-capacitacion-en-media-literacy-y-el-metodo-lede-bookcuber-3.jpg"),
    ],
  },
  {
    id: "doble-helice",
    category: "education",
    title_en: "Creative double helix in the Deguí and Garay communities",
    title_es: "Doble hélice creativa en las comunidades Deguí y Garay",
    caption_en:
      "Creative workshops in the Deguí and Garay communities: art and science woven together so children create — not just repeat.",
    caption_es:
      "Talleres creativos en las comunidades Deguí y Garay: arte y ciencia entrelazados para que los niños creen — no solo repitan.",
    location_en: "Deguí & Garay communities, Bolivia",
    location_es: "Comunidades Deguí y Garay, Bolivia",
    date_en: "Community workshop",
    date_es: "Taller comunitario",
    media: [
      img("/gallery/actividad-de-doble-helice-creativa-bookcubers-en-la-comunidad-degui-y-.jpg"),
      img("/gallery/actividad-de-doble-helice-creativa-bookcubers-en-la-comunidad-degui-y--2.jpg"),
      img("/gallery/actividad-de-doble-helice-creativa-bookcubers-en-la-comunidad-degui-y--3.jpg"),
    ],
  },
  {
    id: "creatividad-estructural",
    category: "education",
    title_en: "Structural creativity workshops",
    title_es: "Talleres de creatividad estructural",
    caption_en:
      "Our structural-creativity workshops teach youth to build ideas the way engineers build bridges: with imagination and method.",
    caption_es:
      "Nuestros talleres de creatividad estructural enseñan a los jóvenes a construir ideas como los ingenieros construyen puentes: con imaginación y método.",
    location_en: "Santa Cruz, Bolivia",
    location_es: "Santa Cruz, Bolivia",
    date_en: "Workshop series",
    date_es: "Serie de talleres",
    media: [
      img("/gallery/actividad-de-creatividad-estructural-bookcubers-bookcubers.jpg"),
      img("/gallery/actividad-de-creatividad-estructural-bookcubers-bookcubers-2.jpg"),
      img("/gallery/actividad-de-creatividad-estructural-bookcubers-bookcubers-3.jpg"),
      img("/gallery/actividad-de-creatividad-estructural-bookcubers-bookcubers-4.jpg"),
    ],
  },
  {
    id: "jovenes-drafters",
    category: "education",
    title_en: "Training the Youth Drafters Platform",
    title_es: "Entrenando a la Plataforma de Jóvenes Drafters",
    caption_en:
      "Bookcubers trains the Youth Drafters Platform: young people learning to draft the documents, declarations and proposals that shape public decisions.",
    caption_es:
      "Bookcubers entrena a la Plataforma de Jóvenes Drafters: jóvenes que aprenden a redactar los documentos, declaraciones y propuestas que moldean las decisiones públicas.",
    location_en: "Santa Cruz, Bolivia",
    location_es: "Santa Cruz, Bolivia",
    date_en: "Training program",
    date_es: "Programa de formación",
    media: [
      img("/gallery/bookcubers-entrena-a-la-plataforma-de-jovenes-drafters-bookcubers.jpg"),
      img("/gallery/bookcubers-entrena-a-la-plataforma-de-jovenes-drafters-bookcubers-2.jpg"),
      img("/gallery/bookcubers-entrena-a-la-plataforma-de-jovenes-drafters-bookcubers-3.jpg"),
      img("/gallery/bookcubers-entrena-a-la-plataforma-de-jovenes-drafters-bookcubers-4.jpg"),
    ],
  },
  {
    id: "voluntarios-camiri",
    category: "community",
    title_en: "Growing our volunteer network in Camiri and Charagua",
    title_es: "Creciendo nuestra red de voluntarios en Camiri y Charagua",
    caption_en:
      "Bookcubers members recruiting new volunteers in the indigenous communities of Camiri and Charagua — the network that makes every program possible.",
    caption_es:
      "Miembros de Bookcubers captando nuevos voluntarios en las comunidades indígenas de Camiri y Charagua — la red que hace posible cada programa.",
    location_en: "Camiri & Charagua, Bolivia",
    location_es: "Camiri y Charagua, Bolivia",
    date_en: "Community outreach",
    date_es: "Trabajo comunitario",
    media: [
      img("/gallery/miembros-de-bookcubers-captando-nuevos-voluntarios-en-las-comunidades-.jpg"),
      img("/gallery/miembros-de-bookcubers-captando-nuevos-voluntarios-en-las-comunidades--2.jpg"),
      img("/gallery/miembros-de-bookcubers-captando-nuevos-voluntarios-en-las-comunidades--3.jpg"),
    ],
  },
];
