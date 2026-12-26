// THE "BEGINNER" LESSONS: common words and short phrases. Edit this file to change them.
//
// It works like words.js: a topic has lessons, and a lesson is a list of items
// between [ and ]. Keep every lesson at 5 items or fewer.
//
//   { es: 'Tengo hambre.', en: 'I am hungry.' }
//
//   es, en    the phrase in Spanish and in English (needed)
//   emoji     a picture (optional)
//   also      other correct answers. Add one when a student writes a good answer
//             that the app does not know. "don't" and "do not" already count as equal.
//   tip       one short explanation (optional):
//               tip.es  about the Spanish, so write it in English
//               tip.en  about the English, so write it in Spanish
//
// "sentence" is shown when the learner finishes the topic. "question" is what they
// can answer to their teacher at the end of the topic.
// Do not change a topic's "id". If you change the Spanish text ("es") of an item,
// only that item starts again for students who already learned it.
// Use "double quotes" around a text that has an apostrophe: "I don't know."

export const TOPICS = [
  {
    id: 'b-about-me', emoji: '🙋', es: 'Sobre mí', en: 'About me',
    sentence: { es: 'Me llamo Ana y vivo en Montevideo.', en: 'My name is Ana and I live in Montevideo.' },
    question: { es: '¿Cómo te llamas y dónde vives?', en: 'What is your name and where do you live?' },
    lessons: [
      [
        { es: 'Me llamo Ana.', en: 'My name is Ana.', also: { es: ['Mi nombre es Ana', 'Soy Ana'], en: ["I'm Ana"] },
          tip: { es: '"Me llamo" means "I call myself".' } },
        { es: 'Vivo en Montevideo.', en: 'I live in Montevideo.',
          tip: { es: '"Vivo" already says "I", so you do not need "yo".', en: 'En inglés siempre se dice "I": I live.' } },
        { es: 'Tengo veinte años.', en: 'I am twenty years old.',
          also: { es: ['Tengo 20 años'], en: ["I'm twenty", "I'm 20", "I'm 20 years old"] },
          tip: { es: 'In Spanish you "have" years: use "tengo".', en: 'En inglés la edad va con "am", no con "have".' } },
        { es: 'Soy de Uruguay.', en: 'I am from Uruguay.', also: { en: ['I come from Uruguay'] } }
      ],
      [
        { es: '¿Cómo te llamas?', en: 'What is your name?',
          also: { es: ['Cómo te llamás', 'Cómo se llama', 'Cómo se llama usted', 'Cuál es tu nombre', 'Cuál es su nombre'] },
          tip: { es: 'In Uruguay you will hear "¿Cómo te llamás?".' } },
        { es: '¿Dónde vives?', en: 'Where do you live?', also: { es: ['Dónde vivís', 'Dónde vive', 'En dónde vives'] },
          tip: { es: 'In Uruguay you will hear "¿Dónde vivís?".', en: 'Las preguntas en presente necesitan "do".' } },
        { es: '¿De dónde eres?', en: 'Where are you from?', also: { es: ['De dónde sos', 'De dónde es'], en: ['Where do you come from'] },
          tip: { en: 'En inglés "from" va al final.' } },
        { es: 'Mucho gusto.', en: 'Nice to meet you.', emoji: '🤝',
          also: { es: ['Encantado', 'Encantada', 'Un gusto'], en: ['Pleased to meet you', 'Good to meet you'] } }
      ]
    ]
  },
  {
    id: 'b-feelings', emoji: '😊', es: 'Cómo me siento', en: 'How I feel',
    sentence: { es: 'Estoy cansado y tengo hambre.', en: 'I am tired and I am hungry.' },
    question: { es: '¿Cómo estás hoy?', en: 'How are you today?' },
    lessons: [
      [
        { es: 'Tengo hambre.', en: 'I am hungry.', emoji: '🍽️',
          tip: { es: 'In Spanish you "have" hunger.', en: 'En inglés no "tienes" hambre: "estás" hambriento.' } },
        { es: 'Tengo sed.', en: 'I am thirsty.', emoji: '🥤',
          tip: { es: 'In Spanish you "have" thirst.', en: 'Se usa "am", no "have".' } },
        { es: 'Tengo frío.', en: 'I am cold.', emoji: '🥶',
          tip: { es: 'Use "tengo" for you, and "hace frío" for the weather.', en: 'Se usa "am", no "have".' } },
        { es: 'Tengo sueño.', en: 'I am sleepy.', emoji: '🥱' }
      ],
      [
        { es: 'Estoy cansado.', en: 'I am tired.', also: { es: ['Estoy cansada'] },
          tip: { es: 'A man says "cansado". A woman says "cansada".' } },
        { es: 'Estoy feliz.', en: 'I am happy.', emoji: '😊', also: { es: ['Estoy contento', 'Estoy contenta', 'Soy feliz'] } },
        { es: 'Estoy enfermo.', en: 'I am sick.', emoji: '🤒', also: { es: ['Estoy enferma'], en: ["I'm ill"] },
          tip: { es: 'A man says "enfermo". A woman says "enferma".' } },
        { es: 'Me duele la cabeza.', en: 'My head hurts.', emoji: '🤕', also: { en: ['I have a headache', "I've got a headache"] },
          tip: { es: 'Say "la cabeza" (the head), not "mi cabeza".', en: 'En inglés se dice "my head": mi cabeza.' } }
      ]
    ]
  },
  {
    id: 'b-weather-time', emoji: '⛅', es: 'El tiempo y la hora', en: 'Weather and time',
    sentence: { es: 'Son las tres y hace sol.', en: "It is three o'clock and it is sunny." },
    question: { es: '¿Qué tiempo hace hoy?', en: 'What is the weather like today?' },
    lessons: [
      [
        { es: 'Hace frío hoy.', en: 'It is cold today.', emoji: '❄️', also: { es: ['Hoy hace frío'], en: ['Today it is cold'] },
          tip: { es: 'For the weather, say "hace".', en: 'Para el clima siempre se usa "it".' } },
        { es: 'Hace calor.', en: 'It is hot.', emoji: '🥵', tip: { es: 'For the weather, say "hace".' } },
        { es: 'Está lloviendo.', en: 'It is raining.', emoji: '🌧️', also: { es: ['Llueve'] } },
        { es: 'Hace sol.', en: 'It is sunny.', emoji: '☀️', also: { es: ['Está soleado', 'Hay sol'] } }
      ],
      [
        { es: '¿Qué hora es?', en: 'What time is it?', emoji: '🕒', also: { en: ["What's the time"] } },
        { es: 'Son las tres.', en: "It is three o'clock.",
          also: { es: ['Son las 3'], en: ['It is three', "It is 3 o'clock", 'It is 3'] },
          tip: { es: 'Use "son las" for every hour, but "es la una" for one o\'clock.', en: 'La hora siempre va con "it is".' } },
        { es: 'Hasta mañana.', en: 'See you tomorrow.', also: { es: ['Nos vemos mañana'], en: ['Until tomorrow'] } },
        { es: 'Hoy es viernes.', en: 'Today is Friday.', also: { en: ['It is Friday today', 'Today it is Friday'] },
          tip: { en: 'Los días llevan mayúscula en inglés: Friday.' } }
      ]
    ]
  },
  {
    id: 'b-restaurant', emoji: '☕', es: 'En el restaurante', en: 'At the restaurant',
    sentence: { es: 'Quiero un café y un vaso de agua, por favor.', en: 'I want a coffee and a glass of water, please.' },
    question: { es: '¿Qué te gusta comer?', en: 'What do you like to eat?' },
    lessons: [
      [
        { es: 'Quiero un café.', en: 'I want a coffee.', emoji: '☕', also: { es: ['Quisiera un café'], en: ['I want coffee', "I'd like a coffee"] } },
        { es: 'La cuenta, por favor.', en: 'The check, please.', emoji: '🧾',
          also: { es: ['Por favor, la cuenta'], en: ['The bill, please', 'Please, the check'] },
          tip: { en: 'En Estados Unidos se dice "check". En Inglaterra, "bill".' } },
        { es: 'Un vaso de agua.', en: 'A glass of water.', emoji: '💧' },
        { es: 'Está muy rico.', en: 'It is very tasty.', emoji: '😋',
          also: { es: ['Está muy rica', 'Es muy rico', 'Está muy bueno'], en: ['It is delicious', 'It is very good'] },
          tip: { es: 'Use "está" for how food tastes now.' } }
      ],
      [
        { es: '¿Cuánto cuesta?', en: 'How much does it cost?', emoji: '💵',
          also: { es: ['Cuánto sale', 'Cuánto vale', 'Cuánto es'], en: ['How much is it'] },
          tip: { es: 'In Uruguay you will also hear "¿Cuánto sale?".' } },
        { es: '¿Qué quieres comer?', en: 'What do you want to eat?', also: { es: ['Qué querés comer', 'Qué quiere comer'] } },
        { es: 'No como carne.', en: 'I do not eat meat.', emoji: '🥩',
          tip: { es: 'Put "no" before the verb. That is all.', en: 'Para decir "no" se usa "do not" o "don\'t".' } },
        { es: 'Me gusta el pescado.', en: 'I like fish.', emoji: '🐟',
          tip: { es: 'Keep "el": "me gusta el pescado".', en: 'En inglés no se dice "the" aquí: I like fish.' } }
      ]
    ]
  },
  {
    id: 'b-city', emoji: '🏙️', es: 'En la ciudad', en: 'In the city',
    sentence: { es: 'La parada está a la derecha.', en: 'The stop is on the right.' },
    question: { es: '¿Qué hay cerca de tu casa?', en: 'What is near your house?' },
    lessons: [
      [
        { es: '¿Dónde está el baño?', en: 'Where is the bathroom?', emoji: '🚻', also: { en: ['Where is the restroom', 'Where is the toilet'] },
          tip: { es: 'Use "está" to say where things are.' } },
        { es: 'Está cerca.', en: 'It is near.', also: { es: ['Queda cerca'], en: ['It is close', 'It is nearby'] } },
        { es: 'Está lejos.', en: 'It is far.', also: { es: ['Queda lejos'], en: ['It is far away'] } },
        { es: 'A la derecha.', en: 'On the right.', emoji: '➡️', also: { en: ['To the right'] } }
      ],
      [
        { es: 'A la izquierda.', en: 'On the left.', emoji: '⬅️', also: { en: ['To the left'] } },
        { es: 'la calle', en: 'the street', also: { en: ['the road'] } },
        { es: 'la parada de autobús', en: 'the bus stop', emoji: '🚏', also: { es: ['la parada de ómnibus', 'la parada de bus', 'la parada del autobús'] },
          tip: { es: 'In Uruguay a bus is "ómnibus".' } },
        { es: 'Necesito un taxi.', en: 'I need a taxi.', emoji: '🚕', also: { en: ['I need a cab'] } }
      ]
    ]
  },
  {
    id: 'b-routine', emoji: '⏰', es: 'Mi día', en: 'My day',
    sentence: { es: 'Siempre me despierto temprano.', en: 'I always wake up early.' },
    question: { es: '¿Qué haces todos los días?', en: 'What do you do every day?' },
    lessons: [
      [
        { es: 'Me despierto temprano.', en: 'I wake up early.', emoji: '⏰', also: { es: ['Me levanto temprano'], en: ['I get up early'] },
          tip: { es: 'Do not forget "me": "me despierto".' } },
        { es: 'Trabajo en una oficina.', en: 'I work in an office.', emoji: '🏢', also: { en: ['I work at an office'] },
          tip: { en: 'Se dice "an office" porque empieza con sonido de vocal.' } },
        { es: 'Estudio en casa.', en: 'I study at home.', emoji: '📚' },
        { es: 'Me acuesto tarde.', en: 'I go to bed late.', emoji: '🌙', also: { es: ['Me voy a la cama tarde'], en: ['I go to sleep late'] } }
      ],
      [
        { es: 'todos los días', en: 'every day', emoji: '📅', also: { es: ['cada día'], en: ['everyday'] } },
        { es: 'a veces', en: 'sometimes', also: { es: ['algunas veces'], en: ['at times'] } },
        { es: 'siempre', en: 'always' },
        { es: 'nunca', en: 'never', also: { es: ['jamás'] } }
      ]
    ]
  },
  {
    id: 'b-people', emoji: '👥', es: 'La gente', en: 'People',
    sentence: { es: 'Mi mejor amigo tiene un perro.', en: 'My best friend has a dog.' },
    question: { es: '¿Con quién vives?', en: 'Who do you live with?' },
    lessons: [
      [
        { es: 'Tengo dos hermanos.', en: 'I have two brothers.', also: { es: ['Tengo 2 hermanos'], en: ["I've got two brothers", 'I have two siblings', 'I have 2 brothers'] } },
        { es: 'Mi madre es alta.', en: 'My mother is tall.', also: { es: ['Mi mamá es alta'], en: ['My mom is tall', 'My mum is tall'] },
          tip: { es: 'For a man say "alto". For a woman say "alta".' } },
        { es: 'Ella tiene un perro.', en: 'She has a dog.', emoji: '🐶', also: { es: ['Tiene un perro'], en: ["She's got a dog"] },
          tip: { en: 'Con "he" y "she" se dice "has", no "have".' } },
        { es: 'Él no tiene hijos.', en: 'He does not have children.',
          also: { es: ['No tiene hijos'], en: ['He does not have any children', 'He does not have kids', 'He does not have any kids', 'He has no children', 'He has no kids'] },
          tip: { en: 'Con "he" y "she" se usa "does not", y después "have".' } }
      ],
      [
        { es: 'mi mejor amigo', en: 'my best friend', also: { es: ['mi mejor amiga'] } },
        { es: 'los niños', en: 'the children', also: { es: ['los chicos', 'los hijos'], en: ['the kids'] },
          tip: { en: '"Child" es uno. "Children" son dos o más.' } },
        { es: 'el vecino', en: 'the neighbor', also: { es: ['la vecina'], en: ['the neighbour'] } },
        { es: 'la gente', en: 'the people', also: { es: ['las personas'], en: ['people'] },
          tip: { es: '"La gente" is one group: "la gente es", not "son".', en: '"People" es plural: people are.' } }
      ]
    ]
  },
  {
    id: 'b-describing', emoji: '🐘', es: 'Cómo es', en: 'Describing things',
    sentence: { es: 'Mi casa es pequeña, pero es nueva.', en: 'My house is small, but it is new.' },
    question: { es: '¿Cómo es tu casa?', en: 'What is your house like?' },
    lessons: [
      [
        { es: 'grande', en: 'big', emoji: '🐘', also: { en: ['large'] } },
        { es: 'pequeño', en: 'small', emoji: '🐜', also: { es: ['pequeña', 'chico', 'chica'], en: ['little'] } },
        { es: 'nuevo', en: 'new', emoji: '✨', also: { es: ['nueva'] } },
        { es: 'viejo', en: 'old', also: { es: ['vieja', 'antiguo', 'antigua'] } }
      ],
      [
        { es: 'El problema es grande.', en: 'The problem is big.', also: { en: ['It is a big problem'] },
          tip: { es: 'Say "el problema", even though it ends in -a.' } },
        { es: 'Mi casa es pequeña.', en: 'My house is small.', emoji: '🏠', also: { es: ['Mi casa es chica'], en: ['My home is small'] },
          tip: { es: '"Casa" is feminine, so say "pequeña".' } },
        { es: 'Me gustan los gatos.', en: 'I like cats.', emoji: '🐱',
          tip: { es: 'Cats are plural, so say "gustan", not "gusta".', en: 'En inglés no se dice "the" aquí: I like cats.' } },
        { es: 'Estoy de acuerdo contigo.', en: 'I agree with you.', also: { es: ['Estoy de acuerdo con vos', 'Estoy de acuerdo con usted'] },
          tip: { es: 'In Spanish you "are" in agreement.', en: '"Agree" ya es un verbo. No lleva "am".' } }
      ]
    ]
  }
];
