// THE "INTERMEDIATE" LESSONS: useful sentences. Edit this file to change them.
//
// It works like words-beginner.js (read the notes there first), plus one more thing:
//
//   fix    the same sentence with a typical mistake (optional). The learner corrects it.
//            fix.es  a mistake in Spanish, for people learning Spanish
//            fix.en  a mistake in English, for people learning English
//          Without "fix", the learner translates the sentence instead.
//
// Keep a mix of both in every lesson.

export const TOPICS = [
  {
    id: 'i-past', emoji: '⏪', es: 'El pasado', en: 'The past',
    sentence: { es: 'Antes vivía en el campo, pero ayer me mudé a la ciudad.', en: 'I used to live in the country, but yesterday I moved to the city.' },
    question: { es: 'Cuéntame de un viaje que salió mal.', en: 'Tell me about a trip that went wrong.' },
    lessons: [
      [
        { es: 'Ayer vi una película muy buena.', en: 'Yesterday I saw a very good movie.',
          also: { es: ['Vi una película muy buena ayer', 'Ayer miré una película muy buena'], en: ['I saw a very good movie yesterday', 'Yesterday I watched a very good movie', 'I watched a very good movie yesterday', 'Yesterday I saw a really good movie', 'Yesterday I saw a very good film', 'I saw a very good film yesterday'] },
          fix: { en: 'Yesterday I have seen a very good movie.' },
          tip: { en: 'Con un momento terminado, como "yesterday", se usa el pasado simple.' } },
        { es: 'Me olvidé de llamarte.', en: 'I forgot to call you.', also: { es: ['Olvidé llamarte', 'Se me olvidó llamarte'], en: ['I forgot to phone you', 'I forgot to ring you'] },
          fix: { es: 'Me olvidé a llamarte.' },
          tip: { es: '"Olvidarse" needs "de" before the next verb.', en: 'Después de "forget" va "to" y el verbo.' } },
        { es: 'No fui a trabajar el lunes.', en: "I didn't go to work on Monday.", also: { es: ['El lunes no fui a trabajar', 'No fui al trabajo el lunes', 'El lunes no fui al trabajo'], en: ["On Monday I didn't go to work", "I didn't go to work Monday"] },
          fix: { en: "I didn't went to work on Monday." },
          tip: { es: 'With days, say "el lunes": no "en".', en: 'Después de "didn\'t" va el verbo sin cambios: go.' } },
        { es: 'Perdí las llaves.', en: 'I lost my keys.', also: { es: ['Perdí mis llaves', 'Se me perdieron las llaves'], en: ['I lost the keys', 'I have lost my keys'] },
          tip: { es: 'Spanish often says "las llaves" when it is clear they are yours.' } }
      ],
      [
        { es: 'De niño, iba a la playa todos los veranos.', en: 'As a child, I went to the beach every summer.',
          also: { es: ['De niña, iba a la playa todos los veranos', 'Cuando era niño, iba a la playa todos los veranos', 'Cuando era niña, iba a la playa todos los veranos', 'De niño, iba a la playa cada verano'], en: ['When I was a child, I went to the beach every summer', 'As a child, I used to go to the beach every summer', 'When I was a child, I used to go to the beach every summer', 'When I was a kid, I went to the beach every summer'] },
          fix: { es: 'De niño, fui a la playa todos los veranos.' },
          tip: { es: 'A repeated habit in the past takes "iba", not "fui".' } },
        { es: 'Antes vivía en el campo.', en: 'I used to live in the country.', also: { es: ['Vivía en el campo antes', 'Vivía en el campo', 'Solía vivir en el campo'], en: ['I used to live in the countryside', 'Before, I lived in the country'] },
          fix: { en: 'I was used to live in the country.' },
          tip: { en: '"Used to" y el verbo: algo que era verdad antes y ya no.' } },
        { es: 'Estaba cocinando cuando llamaste.', en: 'I was cooking when you called.', also: { es: ['Cuando llamaste, estaba cocinando', 'Cocinaba cuando llamaste', 'Estaba cocinando cuando me llamaste'], en: ['When you called, I was cooking', 'I was cooking when you called me', 'I was cooking when you phoned'] },
          fix: { en: 'I cooking when you called.' },
          tip: { es: '"Estaba" sets the scene. "Llamaste" is what happened.', en: 'Falta "was": I was cooking.' } },
        { es: 'No conocía a nadie.', en: "I didn't know anybody.", also: { en: ["I didn't know anyone", 'I knew nobody', 'I knew no one'] },
          fix: { es: 'No conocía a alguien.', en: "I didn't know nobody." },
          tip: { es: 'Spanish uses two negatives: "no" and "nadie".', en: 'En inglés se usa una sola negación: didn\'t + anybody.' } }
      ]
    ]
  },
  {
    id: 'i-so-far', emoji: '⏳', es: 'Hasta ahora', en: 'So far',
    sentence: { es: 'Llevo tres años trabajando aquí y nunca llegué tarde.', en: 'I have been working here for three years and I have never been late.' },
    question: { es: '¿Cuánto hace que estudias español?', en: 'How long have you been studying English?' },
    lessons: [
      [
        { es: 'Vivo aquí desde 2019.', en: "I've lived here since 2019.", also: { es: ['Vivo acá desde 2019', 'Desde 2019 vivo aquí', 'Vivo aquí desde el 2019'], en: ["I've been living here since 2019"] },
          fix: { en: 'I live here since 2019.' },
          tip: { es: 'Spanish uses the present, "vivo", because it is still true.', en: 'Algo que empezó antes y continúa usa "have lived".' } },
        { es: 'Llevo tres años trabajando aquí.', en: "I've been working here for three years.",
          also: { es: ['Llevo tres años trabajando acá', 'Hace tres años que trabajo aquí', 'Hace tres años que trabajo acá', 'Trabajo aquí desde hace tres años', 'Trabajo acá desde hace tres años', 'Llevo 3 años trabajando aquí'], en: ["I've worked here for three years", "I've been working here for 3 years", "I've worked here for 3 years"] },
          fix: { es: 'Llevo tres años trabajar aquí.' },
          tip: { es: '"Llevar" + time + "-ando" or "-iendo" says how long.', en: 'Para la duración se usa "for": for three years.' } },
        { es: 'Ya terminé el trabajo.', en: "I've already finished the work.", also: { es: ['Ya he terminado el trabajo', 'Ya acabé el trabajo'], en: ['I already finished the work', "I've already finished the job", "I've finished the work already"] } },
        { es: '¿Alguna vez comiste sushi?', en: 'Have you ever eaten sushi?', emoji: '🍣', also: { es: ['Alguna vez has comido sushi', 'Has comido sushi alguna vez', 'Comiste sushi alguna vez', 'Comiste alguna vez sushi'], en: ['Have you ever had sushi', 'Did you ever eat sushi'] },
          fix: { en: 'Have you ever ate sushi?' },
          tip: { en: 'Después de "have" va "eaten", no "ate".' } }
      ],
      [
        { es: 'Todavía no comí.', en: "I haven't eaten yet.", also: { es: ['Todavía no he comido', 'Aún no comí', 'Aún no he comido', 'No comí todavía', 'No he comido todavía'], en: ["I still haven't eaten", "I didn't eat yet"] },
          fix: { en: "I haven't eaten already." },
          tip: { en: '"Yet" va en frases negativas. "Already" es "ya".' } },
        { es: 'Acabo de llegar.', en: "I've just arrived.", also: { es: ['Recién llego', 'Recién llegué'], en: ['I just arrived', 'I just got here', "I've just got here", "I've just gotten here"] },
          fix: { es: 'Acabo llegar.' },
          tip: { es: '"Acabar de" + verb: something that happened a moment ago.', en: '"Just" va entre "have" y el verbo.' } },
        { es: 'Hace mucho que no te veo.', en: "I haven't seen you for a long time.", also: { es: ['Hace mucho tiempo que no te veo', 'No te veo hace mucho', 'No te veo desde hace mucho', 'No te veo hace mucho tiempo', 'No te veo desde hace mucho tiempo'], en: ["I haven't seen you in a long time"] },
          fix: { en: "I don't see you for a long time." },
          tip: { es: '"Hace" + time + "que": how long it has been.', en: 'Desde antes hasta ahora: "haven\'t seen".' } },
        { es: 'Nunca estuve en México.', en: "I've never been to Mexico.", emoji: '🇲🇽', also: { es: ['Nunca he estado en México', 'Jamás estuve en México', 'No estuve nunca en México', 'Nunca fui a México', 'Nunca he ido a México'], en: ['I have never visited Mexico'] },
          fix: { en: "I've never be to Mexico." },
          tip: { en: 'Después de "have" va "been", no "be".' } }
      ]
    ]
  },
  {
    id: 'i-future', emoji: '⏩', es: 'Planes y condiciones', en: 'Plans and conditions',
    sentence: { es: 'Si tuviera más dinero, viajaría en enero.', en: 'If I had more money, I would travel in January.' },
    question: { es: '¿Qué vas a hacer el fin de semana?', en: 'What are you going to do this weekend?' },
    lessons: [
      [
        { es: 'Voy a viajar en enero.', en: "I'm going to travel in January.", also: { es: ['En enero voy a viajar', 'Viajaré en enero', 'En enero viajaré'], en: ['I will travel in January', "In January I'm going to travel", "I'm traveling in January", "I'm travelling in January"] },
          fix: { es: 'Voy viajar en enero.', en: 'I going to travel in January.' },
          tip: { es: 'Say "voy a" + verb.', en: 'Falta "am": I\'m going to.' } },
        { es: 'Espero verte pronto.', en: 'I hope to see you soon.', also: { en: ['I hope I see you soon', "I hope I'll see you soon"] },
          fix: { es: 'Espero a verte pronto.', en: 'I hope see you soon.' },
          tip: { es: '"Espero" goes straight to the next verb, with no "a".', en: 'Después de "hope" va "to" y el verbo.' } },
        { es: 'Te llamo mañana.', en: "I'll call you tomorrow.", also: { es: ['Te llamaré mañana', 'Mañana te llamo', 'Mañana te llamaré', 'Te voy a llamar mañana', 'Mañana te voy a llamar'], en: ["Tomorrow I'll call you", "I'm going to call you tomorrow"] },
          tip: { es: 'Spanish often uses the present for promises.', en: 'Para una promesa se usa "will": I\'ll call you.' } },
        { es: '¿Qué vas a hacer mañana?', en: 'What are you going to do tomorrow?', also: { es: ['Qué va a hacer mañana', 'Qué harás mañana', 'Mañana qué vas a hacer'], en: ['What will you do tomorrow', 'What are you doing tomorrow'] },
          fix: { en: 'What you are going to do tomorrow?' },
          tip: { en: 'En las preguntas, "are" va antes de "you".' } }
      ],
      [
        { es: 'Si llueve, me quedo en casa.', en: "If it rains, I'll stay home.", emoji: '🌧️', also: { es: ['Si llueve, me quedaré en casa', 'Si llueve, me voy a quedar en casa', 'Me quedo en casa si llueve', 'Me quedaré en casa si llueve'], en: ["If it rains, I'll stay at home", "I'll stay home if it rains", "I'll stay at home if it rains", "If it rains, I'm staying home"] },
          fix: { en: "If it will rain, I'll stay home." },
          tip: { es: 'After "si", use the present: "si llueve".', en: 'Después de "if" no va "will": if it rains.' } },
        { es: 'Si tuviera tiempo, viajaría más.', en: 'If I had time, I would travel more.', also: { es: ['Si tuviese tiempo, viajaría más', 'Viajaría más si tuviera tiempo', 'Viajaría más si tuviese tiempo'], en: ['If I had the time, I would travel more', 'I would travel more if I had time', 'I would travel more if I had the time'] },
          fix: { es: 'Si tendría tiempo, viajaría más.', en: 'If I would have time, I would travel more.' },
          tip: { es: 'After "si" for something imagined, use "tuviera".', en: 'Situación imaginaria: "if" y pasado, después "would".' } },
        { es: 'Yo que tú, hablaría con ella.', en: 'If I were you, I would talk to her.', also: { es: ['Yo que vos, hablaría con ella', 'Yo en tu lugar, hablaría con ella', 'En tu lugar, hablaría con ella', 'Si fuera tú, hablaría con ella', 'Si yo fuera tú, hablaría con ella', 'Si fuera vos, hablaría con ella'], en: ['If I was you, I would talk to her', 'If I were you, I would speak to her', 'If I were you, I would talk with her', 'I would talk to her if I were you'] },
          tip: { es: '"Yo que tú" is a quick way to say "if I were you".', en: 'Para dar un consejo: "If I were you, I would...".' } },
        { es: 'Depende del precio.', en: 'It depends on the price.', also: { en: ['That depends on the price', 'Depends on the price'] },
          fix: { es: 'Depende en el precio.', en: 'It depends of the price.' },
          tip: { es: 'Spanish says "depender de". And "de" + "el" = "del".', en: 'Se dice "depend on", no "depend of".' } }
      ]
    ]
  },
  {
    id: 'i-favors', emoji: '🤲', es: 'Pedir y contar', en: 'Asking and telling',
    sentence: { es: 'Quiero que me ayudes, por favor.', en: 'I want you to help me, please.' },
    question: { es: '¿Quién te ayuda cuando tienes un problema?', en: 'Who helps you when you have a problem?' },
    lessons: [
      [
        { es: '¿Me puedes ayudar?', en: 'Can you help me?', also: { es: ['Me podés ayudar', 'Puedes ayudarme', 'Podés ayudarme', 'Me puede ayudar', 'Puede ayudarme', 'Me ayudas', 'Me ayudás', 'Me podrías ayudar', 'Podrías ayudarme'], en: ['Could you help me', 'Will you help me'] },
          tip: { es: '"Me" goes before "puedes", or at the end: "ayudarme".' } },
        { es: '¿Me prestas tu cargador?', en: 'Can you lend me your charger?', emoji: '🔌', also: { es: ['Me prestás tu cargador', 'Me puedes prestar tu cargador', 'Me podés prestar tu cargador', 'Puedes prestarme tu cargador', 'Podés prestarme tu cargador', 'Me presta su cargador', 'Me puede prestar su cargador'], en: ['Could you lend me your charger', 'Can I borrow your charger', 'Could I borrow your charger', 'Will you lend me your charger', 'May I borrow your charger'] },
          fix: { en: 'Can you borrow me your charger?' },
          tip: { en: '"Lend" es prestar. "Borrow" es pedir prestado.' } },
        { es: 'Gracias por tu ayuda.', en: 'Thank you for your help.', also: { es: ['Gracias por su ayuda', 'Gracias por ayudarme', 'Gracias por la ayuda'], en: ['Thanks for your help', 'Thank you for helping me', 'Thanks for helping me'] },
          fix: { es: 'Gracias para tu ayuda.', en: 'Thank you by your help.' },
          tip: { es: 'You thank someone "por" something, not "para".', en: 'Se dice "thank you for".' } },
        { es: '¿Te importa si abro la ventana?', en: 'Do you mind if I open the window?', emoji: '🪟', also: { es: ['Te molesta si abro la ventana', 'Le importa si abro la ventana', 'Le molesta si abro la ventana', 'Te importa que abra la ventana', 'Te molesta que abra la ventana'], en: ['Would you mind if I opened the window', 'Is it OK if I open the window'] },
          tip: { en: 'Aquí la respuesta amable es "No, not at all".' } }
      ],
      [
        { es: 'Ella me explicó el problema.', en: 'She explained the problem to me.', also: { es: ['Me explicó el problema', 'Ella me ha explicado el problema'] },
          fix: { en: 'She explained me the problem.' },
          tip: { en: 'Se dice "explain something to someone".' } },
        { es: 'Quiero que vengas a la fiesta.', en: 'I want you to come to the party.', emoji: '🎉', also: { es: ['Quiero que tú vengas a la fiesta', 'Quiero que venga a la fiesta', 'Quiero que vos vengas a la fiesta'] },
          fix: { es: 'Quiero que vienes a la fiesta.', en: 'I want that you come to the party.' },
          tip: { es: 'When you want someone else to act, use "vengas".', en: 'Se dice "I want you to...", sin "that".' } },
        { es: 'Le dije que no podía ir.', en: "I told him that I couldn't go.", also: { es: ['Le dije que yo no podía ir', 'Le dije a él que no podía ir'], en: ["I told him I couldn't go", "I told her that I couldn't go", "I told her I couldn't go"] },
          fix: { en: "I said him that I couldn't go." },
          tip: { es: '"Le" can mean "him" or "her".', en: 'Se dice "tell someone". "Say" no lleva persona directa.' } },
        { es: 'Busco un apartamento.', en: "I'm looking for an apartment.", emoji: '🏢', also: { es: ['Estoy buscando un apartamento', 'Busco apartamento', 'Busco un departamento', 'Estoy buscando un departamento'], en: ["I'm looking for a flat", "I'm searching for an apartment"] },
          fix: { es: 'Busco para un apartamento.' },
          tip: { es: '"Buscar" already means "look for". Do not add "para".', en: '"Look for" es buscar. "Look at" es mirar.' } }
      ]
    ]
  },
  {
    id: 'i-work', emoji: '💼', es: 'El trabajo', en: 'Work',
    sentence: { es: 'Me ofrecieron un trabajo mejor y renuncié.', en: 'They offered me a better job and I quit.' },
    question: { es: '¿Qué cambiarías de tu trabajo o de tus estudios?', en: 'What would you change about your job or your studies?' },
    lessons: [
      [
        { es: 'Espero tener noticias tuyas.', en: 'I look forward to hearing from you.', also: { es: ['Espero noticias tuyas', 'Espero tu respuesta', 'Espero saber de ti', 'Quedo a la espera de tu respuesta', 'Espero tener noticias suyas'], en: ["I'm looking forward to hearing from you"] },
          fix: { en: 'I look forward to hear from you.' },
          tip: { es: 'A friendly way to end a letter or an email.', en: 'Después de "look forward to" va el verbo con -ing.' } },
        { es: 'Tengo una reunión a las diez.', en: 'I have a meeting at ten.', emoji: '🕙', also: { es: ['Tengo una reunión a las 10', 'A las diez tengo una reunión'], en: ["I have a meeting at ten o'clock", 'I have a meeting at 10', "I've got a meeting at ten"] },
          fix: { es: 'Tengo una reunión a diez.', en: 'I have a meeting at the ten.' },
          tip: { es: 'Hours need "las": "a las diez".', en: 'La hora no lleva "the": at ten.' } },
        { es: 'Soy bueno para resolver problemas.', en: "I'm good at solving problems.", also: { es: ['Soy buena para resolver problemas', 'Soy bueno resolviendo problemas', 'Soy buena resolviendo problemas', 'Se me da bien resolver problemas'], en: ["I'm good at fixing problems"] },
          fix: { en: "I'm good in solving problems." },
          tip: { en: 'Se dice "good at", y después el verbo con -ing.' } },
        { es: 'Estoy buscando trabajo.', en: "I'm looking for a job.", also: { es: ['Busco trabajo', 'Estoy buscando un trabajo', 'Busco un trabajo', 'Estoy buscando empleo'], en: ["I'm looking for work", "I'm job hunting"] },
          tip: { en: 'Se dice "a job" o "work", pero no "a work".' } }
      ],
      [
        { es: 'Trabajo de profesor.', en: 'I work as a teacher.', also: { es: ['Trabajo de profesora', 'Trabajo como profesor', 'Trabajo como profesora', 'Soy profesor', 'Soy profesora', 'Trabajo de maestro', 'Trabajo de maestra', 'Trabajo como maestro', 'Trabajo como maestra'], en: ["I'm a teacher"] },
          fix: { es: 'Trabajo como un profesor.', en: 'I work as teacher.' },
          tip: { es: 'Do not say "un" before a job.', en: 'Los trabajos llevan "a": a teacher.' } },
        { es: 'Necesito mejorar mi inglés.', en: 'I need to improve my English.', also: { es: ['Tengo que mejorar mi inglés'], en: ['I have to improve my English', 'I need to get better at English'] },
          fix: { es: 'Necesito a mejorar mi inglés.', en: 'I need improve my English.' },
          tip: { es: '"Necesito" goes straight to the next verb.', en: 'Después de "need" va "to" y el verbo.' } },
        { es: 'Me ofrecieron un trabajo.', en: 'They offered me a job.', also: { es: ['Ellos me ofrecieron un trabajo', 'Me ofrecieron un empleo', 'Me han ofrecido un trabajo'], en: ['I was offered a job', "They've offered me a job", "I've been offered a job"] },
          tip: { es: 'You do not need to say who: "ofrecieron" is enough.' } },
        { es: 'Renuncié el mes pasado.', en: 'I quit last month.', also: { es: ['El mes pasado renuncié', 'Dejé el trabajo el mes pasado'], en: ['I resigned last month', 'I quit my job last month', 'Last month I quit'] },
          fix: { en: 'I quit the last month.' },
          tip: { es: 'Say "el mes pasado", with "el".', en: '"Last month" no lleva "the".' } }
      ]
    ]
  },
  {
    id: 'i-opinions', emoji: '💬', es: 'Sentimientos y opiniones', en: 'Feelings and opinions',
    sentence: { es: 'Creo que extrañas a tu familia.', en: 'I think you miss your family.' },
    question: { es: '¿Qué es lo que más te gusta del lugar donde vives?', en: 'What do you like most about the place where you live?' },
    lessons: [
      [
        { es: 'Extraño a mi familia.', en: 'I miss my family.', also: { es: ['Echo de menos a mi familia'], en: ["I'm missing my family"] },
          fix: { es: 'Extraño mi familia.', en: 'I miss to my family.' },
          tip: { es: 'Use "a" before people: "extraño a mi familia".', en: '"Miss" no lleva "to".' } },
        { es: 'Me interesa la historia.', en: "I'm interested in history.", also: { es: ['Estoy interesado en la historia', 'Estoy interesada en la historia'], en: ['History interests me'] },
          fix: { en: "I'm interesting in history." },
          tip: { es: 'It works like "me gusta": history interests me.', en: '"Interested" es lo que sientes. "Interesting" es cómo es algo.' } },
        { es: 'Me aburrí en la fiesta.', en: 'I was bored at the party.', emoji: '🥱', also: { es: ['Estaba aburrido en la fiesta', 'Estaba aburrida en la fiesta', 'Estuve aburrido en la fiesta', 'Estuve aburrida en la fiesta'], en: ['I got bored at the party'] },
          fix: { es: 'Aburrí en la fiesta.', en: 'I was boring at the party.' },
          tip: { es: '"Me aburrí" needs "me".', en: '"Bored" es aburrido de sentir. "Boring" es que aburre.' } },
        { es: 'No me di cuenta.', en: "I didn't realize.", also: { es: ['No me había dado cuenta'], en: ["I didn't realise", "I didn't notice", "I didn't realize it"] },
          tip: { es: '"Darse cuenta" is "to realize". "Realizar" is "to carry out".', en: '"Realize" es darse cuenta, no "realizar".' } }
      ],
      [
        { es: 'Creo que tienes razón.', en: "I think you're right.", also: { es: ['Creo que tenés razón', 'Creo que tiene razón', 'Pienso que tienes razón', 'Pienso que tenés razón'], en: ["I think that you're right", "I believe you're right"] },
          fix: { es: 'Creo que eres correcto.', en: 'I think you have reason.' },
          tip: { es: 'In Spanish you "have" reason: "tienes razón".', en: 'Tener razón es "to be right".' } },
        { es: 'A mí también me gusta.', en: 'I like it too.', also: { es: ['También me gusta', 'Me gusta también', 'A mí me gusta también'], en: ['I also like it', 'I like it as well'] },
          fix: { en: 'I like too.' },
          tip: { en: '"Like" necesita decir qué te gusta: I like it.' } },
        { es: 'Me da igual.', en: "I don't mind.", also: { es: ['No me importa', 'Me da lo mismo'], en: ["It's all the same to me", "I don't care", "It doesn't matter to me"] },
          tip: { en: '"I don\'t mind" es amable. "I don\'t care" suena más fuerte.' } },
        { es: 'Prefiero quedarme en casa.', en: 'I prefer to stay at home.', emoji: '🏠', also: { en: ['I prefer to stay home', 'I prefer staying at home', 'I prefer staying home', 'I would rather stay home', 'I would rather stay at home'] },
          fix: { es: 'Prefiero a quedarme en casa.', en: 'I prefer stay at home.' },
          tip: { es: '"Prefiero" goes straight to the next verb.', en: 'Después de "prefer" va "to" y el verbo.' } }
      ]
    ]
  },
  {
    id: 'i-travel', emoji: '✈️', es: 'Viajes', en: 'Travel',
    sentence: { es: 'El vuelo se atrasó y perdimos el tren.', en: 'The flight was delayed and we missed the train.' },
    question: { es: '¿Qué lugar vale la pena visitar en tu país?', en: 'What place is worth visiting in your country?' },
    lessons: [
      [
        { es: 'Perdimos el avión.', en: 'We missed the plane.', emoji: '✈️', also: { es: ['Perdimos el vuelo'], en: ['We missed the flight', 'We missed our flight', 'We missed our plane'] },
          fix: { en: 'We lost the plane.' },
          tip: { es: '"Perder" means both "to lose" and "to miss" a plane.', en: 'Perder un avión es "miss". "Lose" es no encontrar algo.' } },
        { es: 'Quisiera reservar una habitación.', en: 'I would like to book a room.', emoji: '🛏️', also: { es: ['Me gustaría reservar una habitación', 'Quiero reservar una habitación', 'Querría reservar una habitación'], en: ['I would like to reserve a room', 'I want to book a room'] },
          fix: { en: 'I would like book a room.' },
          tip: { es: '"Quisiera" is more polite than "quiero".', en: 'Se dice "would like to" y el verbo.' } },
        { es: '¿Cuánto se tarda en llegar?', en: 'How long does it take to get there?', also: { es: ['Cuánto tiempo se tarda en llegar', 'Cuánto se demora en llegar', 'Cuánto tiempo se demora en llegar', 'Cuánto demora en llegar'], en: ['How long does it take to arrive', 'How long does it take to get here'] },
          fix: { en: 'How long it takes to get there?' },
          tip: { en: 'La pregunta necesita "does": how long does it take.' } },
        { es: 'El vuelo se atrasó.', en: 'The flight was delayed.', also: { es: ['El vuelo se retrasó', 'Se atrasó el vuelo', 'Se retrasó el vuelo', 'Retrasaron el vuelo', 'Atrasaron el vuelo'], en: ['The flight got delayed'] } }
      ],
      [
        { es: '¿Cómo llego al centro?', en: 'How do I get downtown?', also: { es: ['Cómo puedo llegar al centro', 'Cómo voy al centro', 'Cómo se llega al centro'], en: ['How do I get to the center', 'How do I get to the centre', 'How do I get to the city center', 'How do I get to the city centre', 'How can I get downtown', 'How do I get to downtown'] },
          fix: { es: '¿Cómo llego a el centro?', en: 'How I get downtown?' },
          tip: { es: '"A" + "el" always becomes "al".', en: 'La pregunta necesita "do": how do I get.' } },
        { es: 'Vale la pena visitarlo.', en: "It's worth visiting.", also: { es: ['Merece la pena visitarlo', 'Vale la pena visitarla'], en: ["It's worth a visit"] },
          fix: { en: "It's worth to visit." },
          tip: { en: '"Worth" va con el verbo en -ing.' } },
        { es: 'Nos perdimos en la ciudad.', en: 'We got lost in the city.', emoji: '🗺️', also: { en: ['We were lost in the city', 'We lost our way in the city'] },
          fix: { es: 'Perdimos en la ciudad.' },
          tip: { es: '"Perderse" is "to get lost", so it needs "nos".', en: 'Perderse es "get lost".' } },
        { es: 'Fuimos a la playa en auto.', en: 'We went to the beach by car.', emoji: '🚗', also: { es: ['Fuimos en auto a la playa', 'Fuimos a la playa en coche', 'Fuimos en coche a la playa', 'Fuimos a la playa en carro', 'Fuimos en carro a la playa'], en: ['We drove to the beach'] },
          tip: { es: 'Use "en" for transport: "en auto", "en tren".', en: 'Para el transporte se usa "by": by car.' } }
      ]
    ]
  },
  {
    id: 'i-comparing', emoji: '⚖️', es: 'Comparar y contar', en: 'Comparing and counting',
    sentence: { es: 'Este es más barato, pero no tan bueno como aquel.', en: 'This one is cheaper, but not as good as that one.' },
    question: { es: '¿Prefieres la ciudad o el campo? ¿Por qué?', en: 'Do you prefer the city or the country? Why?' },
    lessons: [
      [
        { es: 'Ella es más alta que yo.', en: 'She is taller than me.', also: { es: ['Es más alta que yo'], en: ['She is taller than I am', 'She is taller than I'] },
          fix: { es: 'Ella es más alta que mí.', en: 'She is more tall than me.' },
          tip: { es: 'After "que", use "yo", not "mí".', en: 'Las palabras cortas llevan -er: taller.' } },
        { es: 'Es el mejor día de mi vida.', en: "It's the best day of my life.", also: { es: ['Este es el mejor día de mi vida', 'Hoy es el mejor día de mi vida'], en: ['This is the best day of my life'] },
          fix: { es: 'Es el más bueno día de mi vida.', en: "It's the better day of my life." },
          tip: { es: '"The best" is "el mejor", not "el más bueno".', en: '"Better" es mejor que otro. "The best" es el mejor de todos.' } },
        { es: 'Este es tan caro como ese.', en: 'This one is as expensive as that one.', also: { es: ['Este es tan caro como aquel', 'Esta es tan cara como esa'], en: ['This is as expensive as that', 'This is as expensive as that one'] },
          fix: { es: 'Este es tan caro que ese.' },
          tip: { es: 'To say things are equal: "tan ... como".', en: 'Para decir que son iguales: "as ... as".' } },
        { es: 'Es más barato de lo que pensaba.', en: "It's cheaper than I thought.", also: { es: ['Es más barata de lo que pensaba', 'Es más barato de lo que creía', 'Es más barato de lo que yo pensaba'] },
          fix: { en: "It's more cheap than I thought." },
          tip: { es: 'Before a verb, say "de lo que", not just "que".', en: 'Las palabras cortas llevan -er: cheaper.' } }
      ],
      [
        { es: 'Hay demasiada gente.', en: 'There are too many people.', also: { es: ['Hay demasiadas personas'], en: ["There's too many people"] },
          fix: { es: 'Hay demasiado gente.', en: 'There are too much people.' },
          tip: { es: '"Gente" is feminine, so say "demasiada".', en: 'Con cosas que se cuentan se usa "many".' } },
        { es: 'No tengo suficiente dinero.', en: "I don't have enough money.", emoji: '💸', also: { es: ['No tengo dinero suficiente', 'No tengo bastante dinero', 'No tengo suficiente plata'], en: ["I haven't got enough money"] },
          tip: { en: '"Enough" va antes de la cosa: enough money.' } },
        { es: 'Casi nunca veo televisión.', en: 'I hardly ever watch television.', emoji: '📺', also: { es: ['Casi nunca miro televisión', 'Casi nunca veo la televisión', 'Casi nunca miro la televisión', 'Casi nunca veo la tele', 'Casi nunca miro la tele', 'Casi nunca veo tele', 'Casi nunca miro tele'], en: ['I hardly ever watch TV', 'I almost never watch television', 'I almost never watch TV', 'I rarely watch television', 'I rarely watch TV'] },
          fix: { en: "I don't hardly ever watch television." },
          tip: { en: '"Hardly ever" ya es negativo. No lleva "don\'t".' } },
        { es: 'Casi todos mis amigos hablan inglés.', en: 'Almost all my friends speak English.', also: { es: ['Casi todos mis amigos saben inglés', 'Casi todas mis amigas hablan inglés'], en: ['Almost all of my friends speak English', 'Nearly all my friends speak English', 'Nearly all of my friends speak English'] },
          fix: { es: 'Casi todo mis amigos hablan inglés.', en: 'Almost all my friends speaks English.' },
          tip: { es: '"Amigos" is plural, so say "todos".', en: '"Friends" es plural, así que el verbo no lleva -s.' } }
      ]
    ]
  }
];
