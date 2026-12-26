// THE WORD LIST. This is the file to edit when you want to change the lessons.
//
// A topic has lessons, and a lesson is a list of words between [ and ].
// Keep every lesson at 5 words or fewer.
//
// A word looks like this:
//   { es: "rojo", en: "red", color: "#e53935" }
//
//   es, en  the word in Spanish and in English (needed)
//   emoji   a picture (optional: leave it out when no picture is clear)
//   color   a color sample (optional)
//   also    other answers to accept when typing (optional)
//
// "sentence" is shown only after the learner finishes the whole topic.
// Do not change a topic's "id": saved progress uses it.

export const TOPICS = [
  {
    id: 'greetings', emoji: '👋', es: 'Saludos', en: 'Greetings',
    sentence: { es: 'Gracias, adiós.', en: 'Thank you, goodbye.' },
    lessons: [
      [
        { es: 'hola', en: 'hello', emoji: '👋', also: { en: ['hi'] } },
        { es: 'gracias', en: 'thank you', also: { en: ['thanks'] } },
        { es: 'por favor', en: 'please', emoji: '🙏' },
        { es: 'adiós', en: 'goodbye', also: { en: ['bye', 'good bye'] } }
      ]
    ]
  },
  {
    id: 'colors', emoji: '🎨', es: 'Colores', en: 'Colors',
    sentence: { es: 'Es rojo.', en: 'It is red.' },
    lessons: [
      [
        { es: 'rojo', en: 'red', color: '#e53935' },
        { es: 'azul', en: 'blue', color: '#1e66f5' },
        { es: 'verde', en: 'green', color: '#2e9e44' }
      ],
      [
        { es: 'amarillo', en: 'yellow', color: '#ffd600' },
        { es: 'negro', en: 'black', color: '#000000' },
        { es: 'blanco', en: 'white', color: '#ffffff' }
      ]
    ]
  },
  {
    id: 'numbers', emoji: '🔢', es: 'Números', en: 'Numbers',
    sentence: { es: 'Tengo dos.', en: 'I have two.' },
    lessons: [
      [
        { es: 'uno', en: 'one', emoji: '1️⃣' },
        { es: 'dos', en: 'two', emoji: '2️⃣' },
        { es: 'tres', en: 'three', emoji: '3️⃣' },
        { es: 'cuatro', en: 'four', emoji: '4️⃣' },
        { es: 'cinco', en: 'five', emoji: '5️⃣' }
      ],
      [
        { es: 'seis', en: 'six', emoji: '6️⃣' },
        { es: 'siete', en: 'seven', emoji: '7️⃣' },
        { es: 'ocho', en: 'eight', emoji: '8️⃣' },
        { es: 'nueve', en: 'nine', emoji: '9️⃣' },
        { es: 'diez', en: 'ten', emoji: '🔟' }
      ]
    ]
  },
  {
    id: 'days', emoji: '📅', es: 'Días', en: 'Days',
    sentence: { es: 'Hoy es lunes.', en: 'Today is Monday.' },
    lessons: [
      [
        { es: 'lunes', en: 'Monday' },
        { es: 'martes', en: 'Tuesday' },
        { es: 'miércoles', en: 'Wednesday' },
        { es: 'jueves', en: 'Thursday' }
      ],
      [
        { es: 'viernes', en: 'Friday' },
        { es: 'sábado', en: 'Saturday' },
        { es: 'domingo', en: 'Sunday' }
      ]
    ]
  },
  {
    id: 'actions', emoji: '🏃', es: 'Acciones diarias', en: 'Everyday actions',
    sentence: { es: 'Yo cocino.', en: 'I cook.' },
    lessons: [
      [
        { es: 'cocinar', en: 'to cook', emoji: '🍳' },
        { es: 'caminar', en: 'to walk', emoji: '🚶' },
        { es: 'comer', en: 'to eat', emoji: '🍽️' },
        { es: 'beber', en: 'to drink', emoji: '🥤', also: { es: ['tomar'] } }
      ],
      [
        { es: 'dormir', en: 'to sleep', emoji: '😴' },
        { es: 'leer', en: 'to read', emoji: '📖' },
        { es: 'trabajar', en: 'to work', emoji: '💼' },
        { es: 'limpiar', en: 'to clean', emoji: '🧹' }
      ]
    ]
  },
  {
    id: 'family', emoji: '👪', es: 'Familia', en: 'Family',
    sentence: { es: 'Ella es mi madre.', en: 'She is my mother.' },
    lessons: [
      [
        { es: 'madre', en: 'mother', emoji: '👩', also: { es: ['mamá'], en: ['mom', 'mum'] } },
        { es: 'padre', en: 'father', emoji: '👨', also: { es: ['papá'], en: ['dad'] } },
        { es: 'hermano', en: 'brother' },
        { es: 'hermana', en: 'sister' }
      ],
      [
        { es: 'hijo', en: 'son' },
        { es: 'hija', en: 'daughter' },
        { es: 'abuelo', en: 'grandfather', emoji: '👴', also: { en: ['grandpa'] } },
        { es: 'abuela', en: 'grandmother', emoji: '👵', also: { en: ['grandma'] } }
      ]
    ]
  },
  {
    id: 'food', emoji: '🍎', es: 'Comida', en: 'Food',
    sentence: { es: 'Yo como pan.', en: 'I eat bread.' },
    lessons: [
      [
        { es: 'agua', en: 'water', emoji: '💧' },
        { es: 'pan', en: 'bread', emoji: '🍞' },
        { es: 'leche', en: 'milk', emoji: '🥛' },
        { es: 'huevo', en: 'egg', emoji: '🥚' }
      ],
      [
        { es: 'manzana', en: 'apple', emoji: '🍎' },
        { es: 'arroz', en: 'rice', emoji: '🍚' },
        { es: 'pollo', en: 'chicken', emoji: '🍗' },
        { es: 'queso', en: 'cheese', emoji: '🧀' }
      ]
    ]
  },
  {
    id: 'home', emoji: '🏠', es: 'En casa', en: 'At home',
    sentence: { es: 'Esta es mi casa.', en: 'This is my house.' },
    lessons: [
      [
        { es: 'casa', en: 'house', emoji: '🏠', also: { en: ['home'] } },
        { es: 'puerta', en: 'door', emoji: '🚪' },
        { es: 'ventana', en: 'window', emoji: '🪟' },
        { es: 'mesa', en: 'table' }
      ],
      [
        { es: 'silla', en: 'chair', emoji: '🪑' },
        { es: 'cama', en: 'bed', emoji: '🛏️' },
        { es: 'cocina', en: 'kitchen' },
        { es: 'baño', en: 'bathroom', emoji: '🛁' }
      ]
    ]
  }
];
