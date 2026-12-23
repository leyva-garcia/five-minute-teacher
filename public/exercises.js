// Built-in exercises. They work offline and without any AI.
// Explanations are in the student's own language.
//   ['fix',  sentence with a mistake, [accepted answers], why]
//   ['say',  sentence to translate,   [accepted answers], why]
//   ['open', question to answer]
const EXERCISES = {
  en: {
    beginner: [
      ['fix', 'She have two brothers.', ['She has two brothers.', "She's got two brothers."], 'Con he, she e it, "have" cambia a "has".'],
      ['fix', 'I am agree with you.', ['I agree with you.'], '"Agree" ya es un verbo. No lleva "am".'],
      ['fix', 'I have 25 years.', ['I am 25 years old.', 'I am 25.'], 'En inglés la edad va con el verbo "to be": I am 25.'],
      ['fix', 'He don\'t like coffee.', ["He doesn't like coffee."], 'Con he, she e it, la negación es "doesn\'t".'],
      ['say', 'Trabajo en una oficina.', ['I work in an office.', 'I work at an office.'], 'Se dice "an office" porque "office" empieza con sonido vocálico.'],
      ['say', '¿Dónde vives?', ['Where do you live?'], 'Las preguntas en presente necesitan "do" antes del sujeto.'],
      ['say', 'Tengo hambre.', ['I am hungry.'], 'En inglés no "tienes" hambre: "estás" hambriento, I am hungry.'],
      ['say', 'Hoy hace frío.', ["It's cold today.", 'It is cold today.', "Today it's cold.", 'Today it is cold.'], 'Para el clima siempre se usa "it": It\'s cold.'],
      ['open', 'What do you do on Sundays?'],
      ['open', 'Who do you live with?']
    ],
    intermediate: [
      ['fix', 'I live here since 2019.', ['I have lived here since 2019.', 'I have been living here since 2019.'], 'Algo que empezó en el pasado y continúa usa "have lived" o "have been living".'],
      ['fix', 'Yesterday I have seen a great movie.', ['Yesterday I saw a great movie.', 'I saw a great movie yesterday.'], 'Con un momento terminado, como "yesterday", se usa el pasado simple.'],
      ['fix', 'I look forward to hear from you.', ['I look forward to hearing from you.'], 'Después de "look forward to" va el verbo con -ing.'],
      ['fix', 'She explained me the problem.', ['She explained the problem to me.'], '"Explain" necesita "to" antes de la persona: explain something to someone.'],
      ['say', 'Llevo tres años trabajando aquí.', ['I have been working here for three years.', 'I have worked here for three years.', 'I have been working here for 3 years.', 'I have worked here for 3 years.'], 'Para la duración se usa "for": for three years.'],
      ['say', 'Si tuviera tiempo, viajaría más.', ['If I had time, I would travel more.', "If I had time, I'd travel more.", 'If I had the time, I would travel more.', 'I would travel more if I had time.'], 'Situación imaginaria: "if" + pasado, y después "would".'],
      ['say', 'Me olvidé de llamarte.', ['I forgot to call you.'], '"Forget to" + verbo: algo que no hiciste.'],
      ['say', '¿Me puedes prestar tu cargador?', ['Can you lend me your charger?', 'Could you lend me your charger?', 'Can I borrow your charger?', 'Could I borrow your charger?'], '"Lend" es prestar y "borrow" es pedir prestado.'],
      ['open', 'Tell me about a trip that went wrong.'],
      ['open', 'What would you change about your job or your studies?']
    ],
    advanced: [
      ['fix', 'If I would have known, I would have called you.', ['If I had known, I would have called you.', 'If I had known, I would have called.', "If I'd known, I would have called you."], 'Después de "if" va "had known". "Would have" va solo en la otra parte.'],
      ['fix', 'I am used to wake up early.', ['I am used to waking up early.'], '"Be used to" (estar acostumbrado) lleva -ing.'],
      ['fix', 'She suggested me to apply for the job.', ['She suggested that I apply for the job.', 'She suggested I apply for the job.', 'She suggested applying for the job.'], '"Suggest" no lleva persona + "to". Usa "suggest that I apply".'],
      ['fix', 'Despite of the rain, we went out.', ['Despite the rain, we went out.', 'In spite of the rain, we went out.'], 'Es "despite" sin "of", o "in spite of".'],
      ['say', 'Ojalá hubiera estudiado más.', ['I wish I had studied more.', "I wish I'd studied more.", 'If only I had studied more.'], 'Para lamentar algo del pasado: "I wish" + "had" + participio.'],
      ['say', 'Me van a arreglar el auto mañana.', ['I am getting my car fixed tomorrow.', 'I am having my car fixed tomorrow.', 'I am going to have my car fixed tomorrow.', 'I am going to get my car fixed tomorrow.', 'They are going to fix my car tomorrow.'], 'Cuando otra persona hace el trabajo: "have" o "get" something fixed.'],
      ['say', 'No vale la pena discutir.', ["It's not worth arguing.", "It isn't worth arguing.", 'It is not worth arguing.', "There's no point in arguing.", "There's no point arguing."], '"Worth" va seguido del verbo con -ing.'],
      ['say', 'Debe de haber perdido el autobús.', ['He must have missed the bus.', 'She must have missed the bus.'], 'Deducción sobre el pasado: "must have" + participio.'],
      ['open', 'Describe an opinion you have changed your mind about.'],
      ['open', 'Is it better to work for yourself or for a company? Why?']
    ]
  },
  es: {
    beginner: [
      ['fix', 'Yo soy cansado hoy.', ['Yo estoy cansado hoy.', 'Estoy cansado hoy.', 'Yo estoy cansada hoy.', 'Estoy cansada hoy.', 'Hoy estoy cansado.', 'Hoy estoy cansada.'], 'How you feel right now takes "estar", not "ser".'],
      ['fix', 'La problema es grande.', ['El problema es grande.'], '"Problema" is masculine, even though it ends in -a.'],
      ['fix', 'Me gusta los gatos.', ['Me gustan los gatos.'], 'The verb agrees with what you like. Cats are plural, so "gustan".'],
      ['fix', 'Ella es treinta años.', ['Ella tiene treinta años.', 'Tiene treinta años.'], 'In Spanish you "have" years: use "tener" for age.'],
      ['say', 'I live in Montevideo.', ['Vivo en Montevideo.', 'Yo vivo en Montevideo.'], '"Vivo" already says "I", so "yo" is optional.'],
      ['say', 'I am hungry.', ['Tengo hambre.', 'Yo tengo hambre.'], 'You "have" hunger in Spanish: "tengo hambre".'],
      ['say', 'What is your name?', ['¿Cómo te llamas?', '¿Cómo te llamás?', '¿Cómo se llama?', '¿Cómo se llama usted?', '¿Cuál es tu nombre?', '¿Cuál es su nombre?'], 'Literally "what do you call yourself?". In Uruguay you will hear "¿Cómo te llamás?".'],
      ['say', 'The coffee is very good.', ['El café está muy bueno.', 'El café es muy bueno.', 'El café está muy rico.'], 'Use "está" for how it tastes now, "es" for coffee that is good in general.'],
      ['open', '¿Qué haces los domingos?'],
      ['open', '¿Con quién vives?']
    ],
    intermediate: [
      ['fix', 'Cuando era niño, fui a la playa todos los veranos.', ['Cuando era niño, iba a la playa todos los veranos.'], 'A repeated habit in the past takes the imperfect: "iba".'],
      ['fix', 'Gracias para tu ayuda.', ['Gracias por tu ayuda.'], 'You thank someone "por" something.'],
      ['fix', 'Estoy buscando a un apartamento.', ['Estoy buscando un apartamento.', 'Busco un apartamento.'], 'The personal "a" is only for people and pets.'],
      ['fix', 'Quiero que tú vienes a la fiesta.', ['Quiero que tú vengas a la fiesta.', 'Quiero que vengas a la fiesta.'], 'When you want someone else to act, use the subjunctive: "vengas".'],
      ['say', 'I have been living here for two years.', ['Llevo dos años viviendo aquí.', 'Llevo dos años viviendo acá.', 'Hace dos años que vivo aquí.', 'Hace dos años que vivo acá.', 'Vivo aquí desde hace dos años.', 'Vivo acá desde hace dos años.'], '"Llevar" + time + -ando/-iendo says how long something has been going on.'],
      ['say', 'I miss my family.', ['Extraño a mi familia.', 'Echo de menos a mi familia.'], '"Extraño a" in Latin America, "echo de menos a" in Spain. Both need the "a".'],
      ['say', 'I forgot the keys.', ['Me olvidé las llaves.', 'Me olvidé de las llaves.', 'Olvidé las llaves.', 'Se me olvidaron las llaves.'], '"Se me olvidaron" is very common: it sounds like the keys slipped your mind.'],
      ['say', 'Can you help me?', ['¿Me puedes ayudar?', '¿Me podés ayudar?', '¿Puedes ayudarme?', '¿Podés ayudarme?', '¿Me puede ayudar?', '¿Puede ayudarme?'], '"Me" goes before "puedes" or on the end of "ayudar". In Uruguay: "¿Me podés ayudar?".'],
      ['open', 'Cuéntame de un viaje que salió mal.'],
      ['open', '¿Qué es lo que más te gusta del lugar donde vives?']
    ],
    advanced: [
      ['fix', 'Si tendría tiempo, iría contigo.', ['Si tuviera tiempo, iría contigo.', 'Si tuviese tiempo, iría contigo.'], 'After "si" for an imagined situation, use "tuviera", never the conditional.'],
      ['fix', 'No creo que es una buena idea.', ['No creo que sea una buena idea.'], '"No creo que" expresses doubt, so it takes the subjunctive.'],
      ['fix', 'Te llamaré cuando llego a casa.', ['Te llamaré cuando llegue a casa.'], '"Cuando" about the future takes the subjunctive: "llegue".'],
      ['fix', 'Es la mujer que su hijo trabaja conmigo.', ['Es la mujer cuyo hijo trabaja conmigo.'], '"Whose" is "cuyo", and it agrees with what is owned: "cuyo hijo".'],
      ['say', 'I wish I had studied more.', ['Ojalá hubiera estudiado más.', 'Ojalá hubiese estudiado más.', 'Me hubiera gustado estudiar más.'], 'Regret about the past: "ojalá" + "hubiera" + participle.'],
      ['say', 'It is not worth arguing.', ['No vale la pena discutir.', 'No merece la pena discutir.'], '"Discutir" means to argue, not to discuss calmly.'],
      ['say', 'He must have missed the bus.', ['Debe de haber perdido el autobús.', 'Debe haber perdido el autobús.', 'Debe haber perdido el ómnibus.', 'Debe de haber perdido el ómnibus.', 'Debe haber perdido el bus.', 'Habrá perdido el autobús.'], 'A guess about the past: "debe haber" + participle. In Uruguay a bus is "ómnibus".'],
      ['say', 'I asked him to wait.', ['Le pedí que esperara.', 'Le pedí que esperase.'], '"Pedir que" in the past takes the past subjunctive: "esperara".'],
      ['open', 'Describe una opinión sobre la que cambiaste de idea.'],
      ['open', '¿Es mejor trabajar por cuenta propia o para una empresa? ¿Por qué?']
    ]
  }
};
