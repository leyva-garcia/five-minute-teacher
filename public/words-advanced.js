// THE "ADVANCED" LESSONS: idioms and difficult grammar. Edit this file to change them.
//
// It works exactly like words-intermediate.js. The notes are there and in words-beginner.js.

export const TOPICS = [
  {
    id: 'a-regrets', emoji: '🔮', es: 'Lamentar y suponer', en: 'Regrets and guesses',
    sentence: { es: 'Si hubiera salido antes, no habría perdido el autobús.', en: 'If I had left earlier, I would not have missed the bus.' },
    question: { es: '¿Qué habrías hecho de otra manera este año?', en: 'What would you have done differently this year?' },
    lessons: [
      [
        { es: 'Si lo hubiera sabido, te habría llamado.', en: 'If I had known, I would have called you.', also: { es: ['Si lo hubiera sabido, te hubiera llamado', 'Si lo hubiese sabido, te habría llamado', 'Si lo hubiese sabido, te hubiera llamado', 'Si hubiera sabido, te habría llamado', 'Si hubiera sabido, te hubiera llamado', 'Te habría llamado si lo hubiera sabido', 'Te hubiera llamado si lo hubiera sabido'], en: ['Had I known, I would have called you', 'I would have called you if I had known', 'If I had known, I would have called'] },
          fix: { es: 'Si lo habría sabido, te habría llamado.', en: 'If I would have known, I would have called you.' },
          tip: { es: 'After "si", use "hubiera", never "habría".', en: 'Después de "if" va "had known". "Would have" va solo en la otra parte.' } },
        { es: 'Ojalá hubiera estudiado más.', en: 'I wish I had studied more.', also: { es: ['Ojalá hubiese estudiado más', 'Me hubiera gustado estudiar más', 'Me habría gustado estudiar más'], en: ['If only I had studied more'] },
          fix: { es: 'Ojalá había estudiado más.' },
          tip: { es: 'Regret about the past: "ojalá" + "hubiera" + participle.', en: 'Para lamentar algo del pasado: "I wish" + "had" + participio.' } },
        { es: 'Deberías haberme avisado.', en: 'You should have told me.', also: { es: ['Me deberías haber avisado', 'Tendrías que haberme avisado', 'Me tendrías que haber avisado', 'Debiste avisarme', 'Deberías haberme dicho', 'Me deberías haber dicho'], en: ['You should have let me know', 'You should have warned me', 'You ought to have told me'] },
          fix: { en: 'You should had told me.' },
          tip: { es: 'A reproach: "deberías haber" + participle.', en: 'Después de "should" siempre va "have", no "had".' } },
        { es: 'Me arrepiento de haberlo dicho.', en: 'I regret saying it.', also: { es: ['Me arrepiento de haber dicho eso', 'Lamento haberlo dicho'], en: ['I regret having said it', 'I regret saying that', 'I regret having said that'] },
          fix: { es: 'Me arrepiento haberlo dicho.' },
          tip: { es: '"Arrepentirse" always takes "de".', en: '"Regret saying" es arrepentirse. "Regret to say" es lamentar decir.' } }
      ],
      [
        { es: 'Debe de haber perdido el autobús.', en: 'He must have missed the bus.', emoji: '🚌', also: { es: ['Debe haber perdido el autobús', 'Debe haber perdido el ómnibus', 'Debe de haber perdido el ómnibus', 'Debe haber perdido el bus', 'Debe de haber perdido el bus', 'Habrá perdido el autobús', 'Habrá perdido el ómnibus'], en: ['She must have missed the bus'] },
          fix: { en: 'He must had missed the bus.' },
          tip: { es: 'A guess about the past: "debe haber" + participle.', en: 'Deducción sobre el pasado: "must have" + participio.' } },
        { es: 'No puede haber sido ella.', en: "It can't have been her.", also: { es: ['No pudo haber sido ella', 'No puede ser que haya sido ella'], en: ["It couldn't have been her"] },
          tip: { en: 'Si estás seguro de que no: "can\'t have", no "mustn\'t have".' } },
        { es: 'Puede que llueva esta noche.', en: 'It might rain tonight.', emoji: '🌧️', also: { es: ['Puede que esta noche llueva', 'Quizás llueva esta noche', 'Quizá llueva esta noche', 'Tal vez llueva esta noche', 'Es posible que llueva esta noche', 'Capaz que llueve esta noche'], en: ['It may rain tonight', "Maybe it'll rain tonight", 'It could rain tonight', "Perhaps it'll rain tonight"] },
          fix: { es: 'Puede que llueve esta noche.', en: 'It might to rain tonight.' },
          tip: { es: '"Puede que" always takes the subjunctive: "llueva".', en: 'Después de "might" va el verbo solo, sin "to".' } },
        { es: 'Ya habrá llegado a casa.', en: 'He will have arrived home by now.', also: { es: ['Ya debe haber llegado a casa', 'Ya debe de haber llegado a casa'], en: ['She will have arrived home by now', 'He will have got home by now', 'He will have gotten home by now', 'She will have got home by now', 'He must have arrived home by now', 'He must have got home by now', 'He must be home by now'] },
          tip: { es: 'The future "habrá" can express a guess.', en: '"By now" significa "a esta altura".' } }
      ]
    ]
  },
  {
    id: 'a-doubts', emoji: '🤔', es: 'Dudas y deseos', en: 'Doubts and wishes',
    sentence: { es: 'No creo que haya alguien que lo sepa todo.', en: "I don't think there is anyone who knows everything." },
    question: { es: '¿Qué te gustaría que cambiara en tu ciudad?', en: 'What would you like to change in your city?' },
    lessons: [
      [
        { es: 'No creo que sea una buena idea.', en: "I don't think it's a good idea.", also: { es: ['No me parece una buena idea', 'No me parece que sea una buena idea', 'No creo que sea buena idea'], en: ["I don't think that it's a good idea", "I don't believe it's a good idea"] },
          fix: { es: 'No creo que es una buena idea.', en: "I don't think is a good idea." },
          tip: { es: '"No creo que" expresses doubt, so it takes "sea".', en: 'El verbo siempre necesita sujeto: it is.' } },
        { es: 'Te llamaré cuando llegue a casa.', en: "I'll call you when I get home.", emoji: '📞', also: { es: ['Te llamo cuando llegue a casa', 'Te voy a llamar cuando llegue a casa', 'Cuando llegue a casa, te llamo', 'Cuando llegue a casa, te llamaré', 'Cuando llegue a casa, te voy a llamar'], en: ["When I get home, I'll call you", "I'll call you when I arrive home"] },
          fix: { es: 'Te llamaré cuando llego a casa.', en: "I'll call you when I'll get home." },
          tip: { es: '"Cuando" about the future takes "llegue".', en: 'Después de "when" no va "will": when I get home.' } },
        { es: 'Le pedí que esperara.', en: 'I asked him to wait.', also: { es: ['Le pedí que esperase', 'Le pedí a él que esperara'], en: ['I asked her to wait'] },
          fix: { en: 'I asked him that he waited.' },
          tip: { es: '"Pedir que" in the past takes "esperara".', en: 'Se dice "ask someone to do something".' } },
        { es: 'Me sugirió que me postulara al trabajo.', en: 'She suggested that I apply for the job.', also: { es: ['Ella me sugirió que me postulara al trabajo', 'Me sugirió que me postulara para el trabajo', 'Me sugirió postularme al trabajo', 'Me sugirió postularme para el trabajo', 'Me sugirió que solicitara el trabajo'], en: ['She suggested I apply for the job', 'She suggested applying for the job', 'She suggested that I should apply for the job', 'She suggested I should apply for the job', 'He suggested that I apply for the job', 'He suggested I apply for the job', 'She suggested that I applied for the job'] },
          tip: { es: '"Sugerir que" in the past takes "postulara".', en: 'No se dice "suggest me to". Usa "suggest that I apply".' } }
      ],
      [
        { es: 'Busco a alguien que hable japonés.', en: "I'm looking for someone who speaks Japanese.", also: { es: ['Estoy buscando a alguien que hable japonés', 'Busco alguien que hable japonés'], en: ["I'm looking for somebody who speaks Japanese", "I'm looking for someone that speaks Japanese", "I'm looking for someone who can speak Japanese"] },
          fix: { es: 'Busco a alguien que habla japonés.' },
          tip: { es: 'You do not know this person yet, so use "hable".', en: '"Someone" es singular: speaks.' } },
        { es: 'Me alegra que hayas venido.', en: "I'm glad you came.", also: { es: ['Me alegro de que hayas venido', 'Me alegro que hayas venido', 'Me alegra que vinieras', 'Me alegro de que vinieras'], en: ["I'm glad that you came", "I'm happy you came", "I'm happy that you came", "I'm glad you've come"] },
          fix: { es: 'Me alegra que has venido.' },
          tip: { es: 'Feelings + "que" take the subjunctive: "hayas".', en: 'Después de "glad" no hace falta "that".' } },
        { es: 'Por mucho que lo intente, no puedo.', en: "However hard I try, I can't do it.", also: { es: ['Por más que lo intente, no puedo', 'Por más que lo intento, no puedo', 'Por mucho que lo intento, no puedo', 'Por más que intente, no puedo'], en: ["No matter how hard I try, I can't do it", "However hard I try, I can't", "No matter how hard I try, I can't"] },
          fix: { en: "However I try hard, I can't do it." },
          tip: { es: '"Por mucho que" means "no matter how much".', en: '"However" va pegado a "hard": however hard I try.' } },
        { es: 'Hagas lo que hagas, no mires.', en: "Whatever you do, don't look.", emoji: '🙈', also: { es: ['Haga lo que haga, no mire'], en: ["No matter what you do, don't look"] },
          fix: { es: 'Haces lo que haces, no mires.', en: "Whatever do you do, don't look." },
          tip: { es: 'Say the subjunctive twice: "hagas lo que hagas".', en: 'No es una pregunta: whatever you do.' } }
      ]
    ]
  },
  {
    id: 'a-causes', emoji: '🔧', es: 'Quién lo hizo', en: 'Who did it',
    sentence: { es: 'Se me rompió el teléfono y me lo van a arreglar.', en: 'My phone broke and I am getting it fixed.' },
    question: { es: '¿Qué cosas prefieres que haga otra persona por ti?', en: 'What do you prefer to have done by someone else?' },
    lessons: [
      [
        { es: 'Me van a arreglar el auto mañana.', en: "I'm getting my car fixed tomorrow.", emoji: '🚗', also: { es: ['Mañana me van a arreglar el auto', 'Me arreglan el auto mañana', 'Mañana me arreglan el auto', 'Me van a arreglar el coche mañana', 'Mañana me van a arreglar el coche', 'Me van a arreglar el carro mañana'], en: ["I'm having my car fixed tomorrow", "I'm going to have my car fixed tomorrow", "I'm going to get my car fixed tomorrow", "They're going to fix my car tomorrow", "They're fixing my car tomorrow", "I'm having my car repaired tomorrow"] },
          fix: { en: "I'm getting fixed my car tomorrow." },
          tip: { es: 'Spanish says "they are going to fix the car for me".', en: 'Otra persona lo hace: "get" + cosa + "fixed".' } },
        { es: 'Me corté el pelo ayer.', en: 'I had my hair cut yesterday.', emoji: '💇', also: { es: ['Ayer me corté el pelo', 'Me corté el cabello ayer', 'Ayer me corté el cabello', 'Me cortaron el pelo ayer', 'Ayer me cortaron el pelo'], en: ['I got my hair cut yesterday', 'I got a haircut yesterday', 'I had a haircut yesterday', 'Yesterday I had my hair cut', 'I cut my hair yesterday'] },
          fix: { es: 'Corté mi pelo ayer.' },
          tip: { es: 'With your body, say "me ... el pelo", not "mi pelo".', en: '"I had my hair cut": lo hizo el peluquero. "I cut my hair": lo hiciste tú.' } },
        { es: 'Me hizo esperar una hora.', en: 'He made me wait for an hour.', also: { es: ['Él me hizo esperar una hora', 'Me hizo esperar por una hora', 'Me hizo esperar durante una hora', 'Me tuvo esperando una hora'], en: ['He made me wait an hour', 'She made me wait for an hour', 'She made me wait an hour', 'He kept me waiting for an hour', 'He made me wait for one hour'] },
          fix: { en: 'He made me to wait for an hour.' },
          tip: { en: '"Make someone do": sin "to".' } },
        { es: 'Logré convencerla.', en: 'I managed to convince her.', also: { es: ['La logré convencer', 'Conseguí convencerla', 'La conseguí convencer', 'Pude convencerla'], en: ['I managed to persuade her', 'I succeeded in convincing her', 'I was able to convince her'] },
          fix: { es: 'Logré a convencerla.', en: 'I managed convincing her.' },
          tip: { es: '"Lograr" goes straight to the next verb, with no "a".', en: 'Se dice "manage to" y el verbo.' } }
      ],
      [
        { es: 'Se dice que es millonario.', en: "He's said to be a millionaire.", also: { es: ['Dicen que es millonario', 'Se dice que él es millonario'], en: ["It's said that he's a millionaire", "They say he's a millionaire", "People say he's a millionaire", "They say that he's a millionaire"] },
          fix: { en: "He's said to be millionaire." },
          tip: { es: '"Se dice que" = "people say that".', en: 'En inglés hace falta "a": a millionaire.' } },
        { es: 'Se me cayó el teléfono.', en: 'I dropped my phone.', emoji: '📱', also: { es: ['Se me cayó el celular', 'Se me cayó el móvil', 'Dejé caer el teléfono'], en: ['I dropped the phone', 'My phone fell'] },
          fix: { es: 'Me cayó el teléfono.', en: 'I fell my phone.' },
          tip: { es: 'Accidents use "se me": it fell, and it happened to me.', en: '"Fall" es caerse. "Drop" es dejar caer algo.' } },
        { es: 'La puerta se cerró de golpe.', en: 'The door slammed shut.', emoji: '🚪', also: { es: ['Se cerró la puerta de golpe', 'Se cerró de golpe la puerta', 'La puerta se cerró de un golpe'], en: ['The door slammed', 'The door suddenly shut', 'The door slammed closed'] } },
        { es: 'Me robaron la billetera.', en: 'My wallet was stolen.', also: { es: ['Me robaron la cartera', 'Me han robado la billetera', 'Me han robado la cartera'], en: ['They stole my wallet', 'Someone stole my wallet', 'Somebody stole my wallet', 'I had my wallet stolen', 'My wallet has been stolen', 'My wallet got stolen'] },
          fix: { es: 'Fui robado la billetera.', en: 'I was stolen my wallet.' },
          tip: { es: 'Spanish says "they stole the wallet from me".', en: 'La billetera es el sujeto: my wallet was stolen.' } }
      ]
    ]
  },
  {
    id: 'a-patterns', emoji: '🧩', es: 'Verbos que van juntos', en: 'Verbs that go together',
    sentence: { es: 'Dejé de fumar, pero me cuesta concentrarme.', en: 'I stopped smoking, but I find it hard to concentrate.' },
    question: { es: '¿Qué costumbre te gustaría dejar?', en: 'What habit would you like to give up?' },
    lessons: [
      [
        { es: 'Estoy acostumbrado a madrugar.', en: "I'm used to waking up early.", also: { es: ['Estoy acostumbrada a madrugar', 'Estoy acostumbrado a levantarme temprano', 'Estoy acostumbrada a levantarme temprano', 'Estoy acostumbrado a despertarme temprano', 'Estoy acostumbrada a despertarme temprano'], en: ["I'm used to getting up early", "I'm accustomed to waking up early"] },
          fix: { en: "I'm used to wake up early." },
          tip: { es: '"Madrugar" means "to get up very early".', en: '"Be used to" (estar acostumbrado) lleva -ing.' } },
        { es: 'No vale la pena discutir.', en: "It's not worth arguing.", also: { es: ['No merece la pena discutir'], en: ["There's no point in arguing", "There's no point arguing", "It isn't worth arguing", "It's not worth arguing about"] },
          fix: { en: "It's not worth to argue." },
          tip: { es: '"Discutir" means "to argue", not "to discuss calmly".', en: '"Worth" va seguido del verbo con -ing.' } },
        { es: 'No puedo evitar reírme.', en: "I can't help laughing.", emoji: '😂', also: { es: ['No puedo evitar reír', 'No puedo evitar la risa'], en: ["I can't help but laugh", "I can't stop myself laughing"] },
          fix: { es: 'No puedo evitar riéndome.', en: "I can't help to laugh." },
          tip: { es: 'After another verb use "reírme", not the -ing form.', en: '"Can\'t help" + -ing: no poder evitar algo.' } },
        { es: 'Me cuesta concentrarme.', en: 'I find it hard to concentrate.', also: { es: ['Me resulta difícil concentrarme', 'Se me hace difícil concentrarme', 'Me es difícil concentrarme'], en: ['I find it difficult to concentrate', 'I find it hard to focus', "It's hard for me to concentrate", 'I have trouble concentrating', 'I struggle to concentrate', 'I have a hard time concentrating'] },
          tip: { es: '"Costar" is "to cost", but also "to be hard for someone".', en: 'No olvides "it": I find it hard.' } }
      ],
      [
        { es: 'Terminé pagando yo.', en: 'I ended up paying.', also: { es: ['Terminé pagando', 'Acabé pagando yo', 'Acabé pagando', 'Al final pagué yo'], en: ['I wound up paying', 'In the end I paid'] },
          fix: { es: 'Terminé a pagar yo.', en: 'I ended up to pay.' },
          tip: { es: '"Terminar" + "-ando" or "-iendo" = "end up doing".', en: '"End up" va con -ing.' } },
        { es: 'Dejé de fumar hace un año.', en: 'I stopped smoking a year ago.', emoji: '🚭', also: { es: ['Hace un año que dejé de fumar', 'Hace un año dejé de fumar', 'Dejé el cigarrillo hace un año'], en: ['I quit smoking a year ago', 'I gave up smoking a year ago', 'I stopped smoking one year ago', 'I quit smoking one year ago'] },
          fix: { es: 'Dejé fumar hace un año.', en: 'I stopped to smoke a year ago.' },
          tip: { es: '"Dejar de" is "to stop". "Dejar" alone is "to let".', en: '"Stop smoking" es dejar de fumar. "Stop to smoke" es parar para fumar.' } },
        { es: 'Estaba a punto de salir.', en: 'I was about to leave.', also: { es: ['Estaba a punto de irme', 'Estaba por salir', 'Estaba por irme'], en: ['I was just about to leave', 'I was about to go out', 'I was about to go'] },
          tip: { es: '"A punto de" + verb: something will happen very soon.', en: '"Be about to": estar a punto de.' } },
        { es: 'Volví a cometer el mismo error.', en: 'I made the same mistake again.', also: { es: ['Cometí el mismo error otra vez', 'Cometí el mismo error de nuevo', 'Otra vez cometí el mismo error', 'De nuevo cometí el mismo error'], en: ['I made the same mistake once more', 'Again, I made the same mistake', 'I made the same error again'] },
          fix: { es: 'Volví a hacer el mismo error.', en: 'I did the same mistake again.' },
          tip: { es: 'Mistakes go with "cometer". "Volver a" means "again".', en: 'Se dice "make a mistake", no "do".' } }
      ]
    ]
  },
  {
    id: 'a-linking', emoji: '🔗', es: 'Unir ideas', en: 'Linking ideas',
    sentence: { es: 'Aunque llovía, salimos, por lo tanto llegamos mojados.', en: 'Although it was raining, we went out, so we arrived wet.' },
    question: { es: 'Describe una opinión sobre la que cambiaste de idea.', en: 'Describe an opinion you have changed your mind about.' },
    lessons: [
      [
        { es: 'Salimos a pesar de la lluvia.', en: 'We went out despite the rain.', emoji: '☔', also: { es: ['A pesar de la lluvia, salimos', 'Salimos pese a la lluvia'], en: ['Despite the rain, we went out', 'We went out in spite of the rain', 'In spite of the rain, we went out'] },
          fix: { es: 'Salimos a pesar la lluvia.', en: 'We went out despite of the rain.' },
          tip: { es: 'It is always "a pesar de".', en: 'Es "despite" sin "of", o "in spite of".' } },
        { es: 'Aunque era tarde, seguimos hablando.', en: 'Although it was late, we kept talking.', also: { es: ['Seguimos hablando aunque era tarde', 'Aunque era tarde, continuamos hablando'], en: ['Even though it was late, we kept talking', 'Though it was late, we kept talking', 'Although it was late, we kept on talking', 'Although it was late, we continued talking', 'We kept talking although it was late', 'We kept talking even though it was late'] },
          fix: { es: 'Aunque era tarde, seguimos hablar.', en: 'Although it was late, but we kept talking.' },
          tip: { es: '"Seguir" + "-ando" or "-iendo" = "keep doing".', en: 'Con "although" no se usa "but".' } },
        { es: 'No solo canta, sino que también baila.', en: 'Not only does she sing, but she also dances.', emoji: '💃', also: { es: ['Ella no solo canta, sino que también baila', 'No solo canta, sino que además baila', 'No solamente canta, sino que también baila'], en: ['She not only sings but also dances', 'She not only sings, but she also dances', 'Not only does he sing, but he also dances', 'He not only sings but also dances', 'Not only does she sing, she also dances'] },
          fix: { es: 'No solo canta, pero también baila.' },
          tip: { es: 'After "no solo", use "sino que", not "pero".', en: 'Después de "not only" se usa el orden de pregunta: does she sing.' } },
        { es: 'Cuanto más leo, más aprendo.', en: 'The more I read, the more I learn.', emoji: '📚', also: { es: ['Mientras más leo, más aprendo', 'Entre más leo, más aprendo'] },
          fix: { en: 'More I read, more I learn.' },
          tip: { es: '"Cuanto más ..., más ...": the more, the more.', en: 'Las dos partes llevan "the".' } }
      ],
      [
        { es: 'Es la mujer cuyo hijo trabaja conmigo.', en: "She's the woman whose son works with me.", also: { es: ['Ella es la mujer cuyo hijo trabaja conmigo', 'Esa es la mujer cuyo hijo trabaja conmigo'], en: ["That's the woman whose son works with me", 'This is the woman whose son works with me'] },
          fix: { es: 'Es la mujer que su hijo trabaja conmigo.', en: "She's the woman that her son works with me." },
          tip: { es: '"Whose" is "cuyo", and it agrees with "hijo".', en: '"Cuyo" es "whose". "Who\'s" es "who is".' } },
        { es: 'Lleva un paraguas por si llueve.', en: 'Take an umbrella in case it rains.', emoji: '☂️', also: { es: ['Llévate un paraguas por si llueve', 'Lleve un paraguas por si llueve', 'Lleva paraguas por si llueve', 'Llevá paraguas por si llueve'], en: ['Bring an umbrella in case it rains', 'Take an umbrella just in case it rains'] },
          fix: { en: 'Take an umbrella in case it will rain.' },
          tip: { es: '"Por si" = "in case".', en: 'Después de "in case" no va "will".' } },
        { es: 'Por lo tanto, cancelamos el viaje.', en: 'Therefore, we canceled the trip.', also: { es: ['Por eso cancelamos el viaje', 'Así que cancelamos el viaje', 'Por lo tanto, hemos cancelado el viaje', 'Por tanto, cancelamos el viaje'], en: ['Therefore, we cancelled the trip', 'So we canceled the trip', 'So we cancelled the trip', 'As a result, we canceled the trip', 'As a result, we cancelled the trip'] },
          tip: { en: '"Therefore" es formal. Al hablar se usa "so".' } },
        { es: 'En cuanto lo sepa, te aviso.', en: "As soon as I know, I'll tell you.", also: { es: ['Te aviso en cuanto lo sepa', 'Apenas lo sepa, te aviso', 'Te aviso apenas lo sepa', 'Tan pronto como lo sepa, te aviso', 'En cuanto lo sepa, te avisaré', 'En cuanto lo sepa, te digo'], en: ["I'll tell you as soon as I know", "As soon as I know, I'll let you know", "I'll let you know as soon as I know"] },
          fix: { es: 'En cuanto lo sé, te aviso.', en: "As soon as I'll know, I'll tell you." },
          tip: { es: '"En cuanto" about the future takes "sepa".', en: 'Después de "as soon as" no va "will".' } }
      ]
    ]
  },
  {
    id: 'a-idioms', emoji: '🎭', es: 'Expresiones', en: 'Idioms',
    sentence: { es: 'El examen fue pan comido.', en: 'The exam was a piece of cake.' },
    question: { es: '¿Qué expresión de tu idioma te gusta más? Explícala.', en: 'What is your favorite expression in your language? Explain it.' },
    lessons: [
      [
        { es: 'Me costó un ojo de la cara.', en: 'It cost me an arm and a leg.', emoji: '💸', also: { es: ['Me costó un riñón', 'Costó un ojo de la cara'], en: ['It cost an arm and a leg'] },
          fix: { es: 'Me costó un brazo y una pierna.', en: 'It cost me an eye of the face.' },
          tip: { es: 'In Spanish it costs "an eye from your face".', en: 'En inglés cuesta "un brazo y una pierna".' } },
        { es: 'Es pan comido.', en: "It's a piece of cake.", emoji: '🍰', also: { es: ['Eso es pan comido', 'Está chupado'], en: ["That's a piece of cake"] },
          fix: { es: 'Es un pedazo de pastel.', en: "It's eaten bread." },
          tip: { es: 'Very easy things are "eaten bread".', en: 'Algo muy fácil es "un pedazo de torta".' } },
        { es: 'Me estás tomando el pelo.', en: "You're pulling my leg.", also: { es: ['Estás tomándome el pelo', 'Me está tomando el pelo', 'Me tomas el pelo', 'Me tomás el pelo'], en: ["You're kidding me", "You're teasing me", "You're having me on"] },
          tip: { es: 'Spanish "takes your hair" instead of pulling your leg.', en: 'En inglés te "tiran de la pierna".' } },
        { es: 'Se me hace agua la boca.', en: 'My mouth is watering.', emoji: '🤤', also: { es: ['Se me hace la boca agua', 'Me hace agua la boca'], en: ['It makes my mouth water', "It's making my mouth water"] } }
      ],
      [
        { es: 'Más vale tarde que nunca.', en: 'Better late than never.', also: { es: ['Mejor tarde que nunca'], en: ["It's better late than never"] },
          fix: { es: 'Mejor tarde de nunca.', en: 'Better late that never.' },
          tip: { es: 'To compare, use "que".', en: 'Para comparar se usa "than", no "that".' } },
        { es: 'De tal palo, tal astilla.', en: 'Like father, like son.', also: { en: ['Like mother, like daughter', "The apple doesn't fall far from the tree", "He's a chip off the old block"] },
          tip: { es: 'Literally: "from such a stick, such a splinter".', en: 'Literalmente: "como el padre, como el hijo".' } },
        { es: 'No hay mal que por bien no venga.', en: 'Every cloud has a silver lining.', emoji: '🌤️', also: { en: ["There's a silver lining to every cloud"] },
          tip: { es: 'Something good can come from something bad.', en: 'Literalmente: "toda nube tiene un borde de plata".' } },
        { es: 'Matar dos pájaros de un tiro.', en: 'To kill two birds with one stone.', emoji: '🐦', also: { en: ['Kill two birds with one stone', 'Killing two birds with one stone'] },
          fix: { es: 'Matar dos pájaros con una piedra.', en: 'To kill two birds of a shot.' },
          tip: { es: 'In Spanish it is "one shot", not "one stone".', en: 'En inglés es "con una piedra", no "de un tiro".' } }
      ]
    ]
  },
  {
    id: 'a-debate', emoji: '🗣️', es: 'Debatir', en: 'Debating',
    sentence: { es: 'Dicho esto, hasta cierto punto tienes razón.', en: 'That said, to some extent you are right.' },
    question: { es: '¿Es mejor trabajar por cuenta propia o para una empresa? ¿Por qué?', en: 'Is it better to work for yourself or for a company? Why?' },
    lessons: [
      [
        { es: 'Cambié de opinión.', en: 'I changed my mind.', also: { es: ['Cambié de idea', 'He cambiado de opinión', 'He cambiado de idea'], en: ["I've changed my mind"] },
          fix: { es: 'Cambié mi mente.', en: 'I changed of opinion.' },
          tip: { es: 'Say "cambiar de opinión", never "mi mente".', en: 'En inglés cambias "tu mente": my mind.' } },
        { es: 'Hasta cierto punto, tienes razón.', en: "To some extent, you're right.", also: { es: ['Hasta cierto punto, tenés razón', 'Hasta cierto punto, tiene razón', 'Tienes razón hasta cierto punto', 'Tenés razón hasta cierto punto'], en: ["To a certain extent, you're right", "Up to a point, you're right", "You're right to some extent", "You're right up to a point", "You're right to a certain extent"] },
          fix: { en: "To some extent, you've reason." },
          tip: { en: 'Tener razón es "to be right".' } },
        { es: 'No tiene nada que ver con eso.', en: 'It has nothing to do with that.', also: { es: ['Eso no tiene nada que ver'], en: ["It doesn't have anything to do with that", "It's nothing to do with that"] },
          fix: { es: 'No tiene nada que hacer con eso.', en: 'It has nothing to see with that.' },
          tip: { es: 'Spanish says "nothing to see": "nada que ver".', en: 'En inglés se dice "nada que hacer": to do with.' } },
        { es: 'Hay que tenerlo en cuenta.', en: 'We have to take it into account.', also: { es: ['Hay que tomarlo en cuenta', 'Tenemos que tenerlo en cuenta', 'Debemos tenerlo en cuenta', 'Tenemos que tomarlo en cuenta'], en: ['It must be taken into account', 'We need to take it into account', 'You have to take it into account', 'We must take it into account', 'It has to be taken into account', 'We have to bear it in mind', 'We have to keep it in mind'] },
          tip: { es: '"Hay que" is for everyone: "one must".', en: '"Take into account": tener en cuenta.' } }
      ],
      [
        { es: 'Al fin y al cabo, es tu decisión.', en: "At the end of the day, it's your decision.", also: { es: ['A fin de cuentas, es tu decisión', 'Después de todo, es tu decisión', 'Es tu decisión, al fin y al cabo', 'Al fin y al cabo, es su decisión'], en: ["After all, it's your decision", "In the end, it's your decision", "At the end of the day, it's your choice", "It's your decision, after all"] },
          tip: { en: 'No habla del final del día: resume lo más importante.' } },
        { es: 'No estoy del todo convencido.', en: "I'm not entirely convinced.", also: { es: ['No estoy del todo convencida', 'No estoy completamente convencido', 'No estoy completamente convencida', 'No estoy totalmente convencido', 'No estoy totalmente convencida'], en: ["I'm not completely convinced", "I'm not totally convinced", "I'm not fully convinced", "I'm not quite convinced"] },
          tip: { es: 'A polite way to disagree.', en: 'Una forma amable de no estar de acuerdo.' } },
        { es: 'Que yo sepa, no hay problema.', en: "As far as I know, there's no problem.", also: { es: ['Por lo que sé, no hay problema', 'Que yo sepa, no hay ningún problema', 'Hasta donde sé, no hay problema'], en: ["As far as I know, there isn't a problem", 'As far as I know, there are no problems', "There's no problem, as far as I know"] },
          fix: { es: 'Que yo sé, no hay problema.', en: "How far I know, there's no problem." },
          tip: { es: 'This fixed phrase uses the subjunctive: "sepa".', en: 'La expresión fija es "as far as I know".' } },
        { es: 'Dicho esto, hay excepciones.', en: 'That said, there are exceptions.', also: { es: ['Dicho eso, hay excepciones', 'Habiendo dicho esto, hay excepciones'], en: ['Having said that, there are exceptions', 'That being said, there are exceptions'] },
          fix: { es: 'Dicho esto, son excepciones.', en: 'That said, there is exceptions.' },
          tip: { es: '"Hay" never changes: one or many.', en: 'Con plural se dice "there are".' } }
      ]
    ]
  },
  {
    id: 'a-office', emoji: '📈', es: 'En la empresa', en: 'At the company',
    sentence: { es: 'Aplazaron la reunión porque se nos acabó el tiempo.', en: 'They put off the meeting because we ran out of time.' },
    question: { es: '¿Cómo te organizas cuando tienes poco tiempo?', en: 'How do you get organized when you have little time?' },
    lessons: [
      [
        { es: 'Aplazaron la reunión.', en: 'They put off the meeting.', also: { es: ['Pospusieron la reunión', 'Postergaron la reunión', 'Han aplazado la reunión'], en: ['They put the meeting off', 'They postponed the meeting', 'The meeting was postponed', 'The meeting was put off'] },
          tip: { es: 'You will also hear "postergaron" and "pospusieron".', en: '"Put off" es aplazar. "Put" no cambia en pasado.' } },
        { es: 'Me hice cargo del proyecto.', en: 'I took charge of the project.', also: { es: ['Me encargué del proyecto', 'Asumí el proyecto', 'Me ocupé del proyecto'], en: ['I took over the project', 'I took on the project', 'I took responsibility for the project'] },
          fix: { es: 'Me hice cargo el proyecto.', en: 'I took charge the project.' },
          tip: { es: '"Hacerse cargo" needs "de": "del proyecto".', en: 'Se dice "take charge of".' } },
        { es: 'Se nos acabó el tiempo.', en: 'We ran out of time.', emoji: '⏰', also: { es: ['Nos quedamos sin tiempo', 'Se nos terminó el tiempo'], en: ["We've run out of time", 'Our time ran out', 'Our time is up'] },
          fix: { es: 'Nos acabó el tiempo.', en: 'We ran out the time.' },
          tip: { es: 'Use "se nos": the time ran out on us.', en: '"Run out of" algo: quedarse sin algo.' } },
        { es: 'Estoy al tanto del problema.', en: "I'm aware of the problem.", also: { es: ['Soy consciente del problema', 'Estoy consciente del problema', 'Conozco el problema'], en: ['I know about the problem'] },
          fix: { es: 'Estoy al tanto el problema.', en: "I'm aware about the problem." },
          tip: { es: 'It is always "al tanto de".', en: 'Se dice "aware of", no "aware about".' } }
      ],
      [
        { es: 'Cumplimos con el plazo.', en: 'We met the deadline.', emoji: '✅', also: { es: ['Cumplimos el plazo', 'Cumplimos con la fecha límite', 'Hemos cumplido con el plazo', 'Cumplimos con los plazos'], en: ['We made the deadline', "We've met the deadline"] },
          fix: { es: 'Encontramos el plazo.', en: 'We accomplished the deadline.' },
          tip: { es: 'You do not "meet" a deadline. You "fulfill" it.', en: 'Con "deadline" se usa "meet".' } },
        { es: 'Ganarse la vida no es fácil.', en: "Making a living isn't easy.", also: { es: ['No es fácil ganarse la vida'], en: ["It isn't easy to make a living", "It's not easy to make a living", "Earning a living isn't easy", "It's not easy to earn a living"] },
          fix: { es: 'Ganándose la vida no es fácil.', en: "Make a living isn't easy." },
          tip: { es: 'As a subject, use "ganarse", not the -ing form.', en: 'Como sujeto, el verbo lleva -ing: making.' } },
        { es: 'Dio en el clavo.', en: 'She hit the nail on the head.', emoji: '🔨', also: { es: ['Ella dio en el clavo', 'Diste en el clavo'], en: ['He hit the nail on the head', 'You hit the nail on the head'] },
          tip: { es: 'Someone who "hits the nail" says exactly the right thing.', en: 'Decir exactamente lo correcto.' } },
        { es: 'Yo me encargo.', en: "I'll take care of it.", also: { es: ['Me encargo yo', 'Yo me ocupo', 'Me ocupo yo', 'Yo me hago cargo', 'Me encargo de eso'], en: ["I'll handle it", "I'll deal with it", "I'll see to it"] },
          tip: { es: 'A quick way to say "leave it to me".', en: '"Take care of" también significa cuidar a alguien.' } }
      ]
    ]
  }
];
