// The lesson screens, for every level. The words are in words.js, words-beginner.js,
// words-intermediate.js and words-advanced.js, and the rules in lesson.js.
import {
  LEVELS, LESSONS, ALL_WORDS, shuffle, checkAnswer, diff, isSentence, pieces, makeOptions,
  buildLesson, buildReview, repeatLater, PERSONAL_LEVELS, cleanItems, personalLesson,
  recordAnswer, isLearned, isLessonDone, isTopicDone, pickReview,
} from './lesson.js';

/* ---------- Words on screen, in the language the learner already knows ---------- */
const TEXTS = {
  en: {
    lesson: 'Lesson', next: 'Next', back: 'Back', leave: 'Finish', go: 'Continue',
    review: 'Review older words', hear: 'Listen', newWord: 'New word',
    match: 'Tap a word. Then tap its meaning.', choose: 'Choose the correct word',
    listen: 'Listen. Then choose the meaning.', cantHear: "I can't hear it",
    type: 'Type this word in Spanish', check: 'Check',
    exact: 'Very good', spelling: 'Very good. It is written like this:', other: 'Good! In this lesson we use:',
    wrong: 'Almost! The correct answer is:', later: 'You will see this word again soon.',
    done: 'Well done!', topicDone: 'You finished this topic! Here is a short sentence:',
    nextLesson: 'Next lesson', home: 'Back to my notebook', learned: (a, b) => `${a} of ${b} words learned`,
    explain: 'Explain this word', wait: 'One moment…', noHelp: 'Help is not available right now. You can keep learning.',
    noVoice: 'This device has no Spanish voice, so there is no sound.',
    newPhrase: 'New phrase', matchPhrase: 'Tap a phrase. Then tap its meaning.', chooseSentence: 'Choose the correct sentence', explainPhrase: 'Explain this',
    learnedPhrases: (a, b) => `${a} of ${b} learned`, order: 'Put the words in order',
    fix: 'Fix the mistake', typeSentence: 'Say it in Spanish', answer: 'Your answer', skip: "I don't know",
    speak: 'Speak', listening: 'Listening…', noMic: 'The microphone did not work. Type your answer.',
    compare: 'Compare with this version', compareNote: 'Other versions can be right too. If in doubt, ask your teacher.',
    mineRight: 'Mine is right too', again: 'Practice it again',
    mine: 'Lessons about your interests', mineHint: 'Write what you like. AI makes a new lesson for you.',
    interests: 'Your interests', interestsHint: 'My job, football, travel', create: 'Create my lesson', creating: 'Making your lesson…',
    noLesson: 'The lesson could not be made. Try again, or choose one below.', tooMany: 'That is enough new lessons for today. You can repeat the ones you have.',
    toTeacher: 'Write to your teacher', toTeacherHint: 'Optional. Your answers to check go with it.', ask: 'What confuses you?', send: 'Send to my teacher',
  },
  es: {
    lesson: 'Lección', next: 'Siguiente', back: 'Atrás', leave: 'Terminar', go: 'Continuar',
    review: 'Repasar palabras anteriores', hear: 'Escuchar', newWord: 'Palabra nueva',
    match: 'Toca una palabra. Luego toca su significado.', choose: 'Elige la palabra correcta',
    listen: 'Escucha. Luego elige el significado.', cantHear: 'No puedo escuchar',
    type: 'Escribe esta palabra en inglés', check: 'Corregir',
    exact: 'Muy bien', spelling: 'Muy bien. Se escribe así:', other: '¡Bien! En esta lección usamos:',
    wrong: '¡Casi! La respuesta correcta es:', later: 'Pronto verás esta palabra otra vez.',
    done: '¡Muy bien!', topicDone: '¡Terminaste este tema! Aquí tienes una frase corta:',
    nextLesson: 'Siguiente lección', home: 'Volver a mi cuaderno', learned: (a, b) => `${a} de ${b} palabras aprendidas`,
    explain: 'Explicar esta palabra', wait: 'Un momento…', noHelp: 'La ayuda no está disponible ahora. Puedes seguir aprendiendo.',
    noVoice: 'Este dispositivo no tiene una voz en inglés, así que no hay sonido.',
    newPhrase: 'Frase nueva', matchPhrase: 'Toca una frase. Luego toca su significado.', chooseSentence: 'Elige la frase correcta', explainPhrase: 'Explicar esto',
    learnedPhrases: (a, b) => `${a} de ${b} aprendidas`, order: 'Ordena las palabras',
    fix: 'Corrige el error', typeSentence: 'Dilo en inglés', answer: 'Tu respuesta', skip: 'No lo sé',
    speak: 'Hablar', listening: 'Escuchando…', noMic: 'No se pudo usar el micrófono. Escribe tu respuesta.',
    compare: 'Compara con esta versión', compareNote: 'Puede haber otras formas correctas. Si dudas, pregúntale a tu profesor.',
    mineRight: 'La mía también está bien', again: 'Practicarla otra vez',
    mine: 'Lecciones sobre tus intereses', mineHint: 'Escribe lo que te gusta. La IA crea una lección nueva para ti.',
    interests: 'Tus intereses', interestsHint: 'Mi trabajo, fútbol, viajes', create: 'Crear mi lección', creating: 'Creando tu lección…',
    noLesson: 'No se pudo crear la lección. Prueba otra vez, o elige una de abajo.', tooMany: 'Ya creaste suficientes lecciones por hoy. Puedes repetir las que tienes.',
    toTeacher: 'Escríbele a tu profesor', toTeacherHint: 'Opcional. También se mandan tus respuestas para revisar.', ask: '¿Qué te confunde?', send: 'Mandar a mi profesor',
  },
};

let tools;                       // helpers from app.js, see setup()
let known = 'en', target = 'es'; // the language they speak, and the one they learn
let level = 'absolute';
let toReview = [];               // answers the teacher may want to see: { mine, right }
let steps = [], at = 0;          // the questions, and which one we are on
let current = null;              // the open lesson, or null during a review
const t = () => TEXTS[known];

const levelLessons = () => LESSONS.filter(l => l.level === level);
const simple = () => level === 'absolute';

// tools: { app, show, home, store, toast, send(question, results), explain(word), makeLesson(request), interests, canExplain() }
export function setup(given) { tools = given; }

/* ---------- Saved progress, one per language being learned ---------- */
function loadProgress() {
  const saved = tools.store.get('starter', {})?.[target];
  return { words: { ...saved?.words }, lessons: { ...saved?.lessons } };
}
let progress;
const save = () => tools.store.set('starter', { ...tools.store.get('starter', {}), [target]: progress });

function answered(word, good) {
  recordAnswer(progress, word, good);
  save();
  if (!good) repeatLater(steps, at, word);
}

/* ---------- AI lessons, saved on this device so they can be repeated for free ---------- */
const KEEP = 10; // the newest ones, for each language
const savedPersonal = () => tools.store.get('personal', {})[target] || [];
const personal = () => savedPersonal().filter(x => x.level === level).map(x => personalLesson(x, target));

async function createLesson(interests) {
  const before = savedPersonal();
  const made = await tools.makeLesson({
    level, interests, avoid: before.flatMap(x => x.items.map(o => o[target])).slice(0, 10),
  });
  const items = cleanItems(made.items, target);
  if (items.length < 3) throw new Error('Too few phrases');
  const lesson = { id: `p-${Date.now()}`, level, interests, question: made.question || '', items };
  tools.store.set('personal', { ...tools.store.get('personal', {}), [target]: [lesson, ...before].slice(0, KEEP) });
  return personalLesson(lesson, target);
}

function personalBox() {
  const lessons = personal(), ai = tools.canExplain();
  if (!ai && !lessons.length) return null;
  const box = make('section', 'topic', make('h2', '', `✨ ${t().mine}`));
  if (ai) {
    const input = make('input'), message = feedbackArea(), create = make('button', 'btn gap', t().create);
    Object.assign(input, { type: 'text', maxLength: 100, placeholder: t().interestsHint, autocomplete: 'off' });
    input.value = tools.store.get('interests', '') || tools.interests() || '';
    input.setAttribute('aria-label', t().interests);
    const form = make('form', '', make('p', 'soft', t().mineHint), input, create, message);
    form.onsubmit = async e => {
      e.preventDefault();
      const interests = input.value.trim();
      if (!interests) return input.focus();
      tools.store.set('interests', interests);
      create.disabled = input.disabled = true;
      create.textContent = t().creating;
      message.replaceChildren();
      try {
        const lesson = await createLesson(interests);
        if (form.isConnected) startLesson(lesson); // they may have opened another lesson
      } catch (err) {
        message.append(make('p', '', err.status === 429 ? t().tooMany : t().noLesson));
        create.disabled = input.disabled = false;
        create.textContent = t().create;
      }
    };
    box.append(form);
  }
  if (lessons.length) {
    box.append(make('div', 'options gap', ...lessons.map(lesson => button('btn plain',
      `${lesson.topic.es}${isLessonDone(progress, lesson) ? ' ✓' : ''}`, () => startLesson(lesson)))));
  }
  return box;
}

/* ---------- Speech ---------- */
const speech = window.speechSynthesis;
speech?.getVoices(); // ask early: browsers load their voices slowly
const voice = () => speech.getVoices().find(v => v.lang.toLowerCase().startsWith(target));
// False only when we are sure there is no voice for the language
const canSpeak = () => Boolean(speech) && (speech.getVoices().length === 0 || Boolean(voice()));

function say(text) {
  if (!canSpeak()) return;
  const u = new SpeechSynthesisUtterance(text);
  u.lang = target === 'es' ? 'es-MX' : 'en-US';
  u.voice = voice() || null;
  u.rate = ['absolute', 'beginner'].includes(level) ? 0.8 : 0.95; // slower for beginners
  speech.cancel();
  speech.speak(u);
}

/* ---------- Small helpers to build the page ---------- */
function make(tag, className, ...children) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  el.append(...children.filter(Boolean));
  return el;
}
function button(className, label, onClick) {
  const el = make('button', className, label);
  el.type = 'button';
  el.onclick = onClick;
  return el;
}
// Text in the language being learned, so screen readers pronounce it well
function foreign(tag, className, text) {
  const el = make(tag, className, text);
  el.lang = target;
  return el;
}
function picture(word) {
  if (word.color) {
    const el = make('span', 'swatch');
    el.style.background = word.color;
    return el;
  }
  return word.emoji ? make('span', 'emoji', word.emoji) : null;
}
const hearButton = text => (canSpeak()
  ? button('link', t().hear, () => say(text)) : make('p', 'soft', t().noVoice));
function feedbackArea() {
  const el = make('div', 'gap');
  el.setAttribute('aria-live', 'polite');
  return el;
}

function screen(...children) {
  stopListening();
  tools.show('');
  tools.app.append(...children.filter(Boolean));
  const title = tools.app.querySelector('h1');
  title.tabIndex = -1;
  title.focus({ preventScroll: true });
}

// A long sentence needs smaller letters than one word
const size = text => (text.length > 18 ? 'long' : '');
const tipLine = word => word.tip?.[target] && make('p', 'soft', word.tip[target]);

/* ---------- Optional AI help ---------- */
// Answers already received are saved on this device, so we never pay twice
const explained = () => tools.store.get('explained', {});

function explainBox(word) {
  // AI lessons already come with a tip, and the server only explains our own words
  if (!tools.canExplain() || word.personal) return null;
  const key = `${target} ${word.id}`;
  const answer = make('p', 'soft');
  answer.setAttribute('aria-live', 'polite');
  const ask = button('link', simple() ? t().explain : t().explainPhrase, async () => {
    ask.disabled = true;
    answer.textContent = t().wait;
    try {
      let text = explained()[key];
      if (!text) {
        text = await tools.explain(word.id);
        tools.store.set('explained', { ...explained(), [key]: text });
      }
      answer.textContent = text;
    } catch {
      answer.textContent = t().noHelp;
      ask.disabled = false; // let them try again
    }
  });
  return make('div', '', ask, answer);
}

/* ---------- The list of lessons, inside the notebook's first page ---------- */
export function drawLessons(box, learning, chosenLevel) {
  target = learning;
  level = LEVELS[chosenLevel] ? chosenLevel : 'absolute';
  known = learning === 'es' ? 'en' : 'es';
  progress = loadProgress();
  const next = levelLessons().find(l => !isLessonDone(progress, l));
  const words = ALL_WORDS.filter(x => x.level === level);

  box.append(make('p', 'soft gap', (simple() ? t().learned : t().learnedPhrases)(
    words.filter(x => isLearned(progress, x)).length, words.length)));
  if (pickReview(progress, 1, level, null, personal()).length) box.append(button('btn plain gap', t().review, startReview));

  if (PERSONAL_LEVELS.includes(level)) box.append(personalBox() || '');

  for (const topic of LEVELS[level]) {
    const row = make('div', 'pair');
    for (const lesson of LESSONS.filter(l => l.topic === topic)) {
      const done = isLessonDone(progress, lesson) ? ' ✓' : '';
      row.append(button(lesson === next ? 'btn' : 'btn plain',
        `${t().lesson} ${lesson.number}${done}`, () => startLesson(lesson)));
    }
    box.append(make('section', 'topic', make('h2', '', `${topic.emoji} ${topic[known]}`), row));
  }
}

function startLesson(lesson) {
  current = lesson;
  steps = buildLesson(lesson, progress, target, personal());
  toReview = [];
  at = 0;
  step();
}
function startReview() {
  current = null;
  steps = buildReview(progress, level, target, personal());
  toReview = [];
  at = 0;
  step();
}

/* ---------- The questions ---------- */
function step() {
  if (at >= steps.length) return finish();
  const { kind, word, words } = steps[at];
  if (kind === 'teach') return teach(word);
  if (kind === 'match') return match(words);
  if (kind === 'order') return order(word);
  if (kind === 'type' || kind === 'fix') return type(word, kind === 'fix');
  // No voice for this language? Then ask a normal question instead.
  if (kind === 'listen' && canSpeak()) return listen(word);
  return choose(word);
}
function nextStep() { at++; step(); }

function topBar() {
  const fill = make('i');
  fill.style.width = `${(at / steps.length) * 100}%`;
  return make('div', 'row between', make('div', 'progress', fill), button('link', t().leave, tools.home));
}

function teach(word) {
  screen(topBar(),
    make('p', 'soft gap', isSentence(word[target]) ? t().newPhrase : t().newWord),
    make('div', 'word', picture(word), foreign('h1', size(word[target]), word[target]), make('p', 'meaning', word[known]),
      hearButton(word[target]), tipLine(word), explainBox(word)),
    make('div', 'pair',
      at > 0 && button('btn plain', t().back, () => { at--; step(); }),
      button('btn', t().next, nextStep)));
  say(word[target]);
}

function match(words) {
  const missed = new Set(), feedback = feedbackArea();
  let left = words.length, picked = {}; // the word and the meaning tapped

  const pick = (side, el, word) => {
    picked[side]?.el.classList.remove('picked');
    picked[side] = { el, word };
    el.classList.add('picked');
    if (side === 'word') say(word[target]);
    if (picked.word && picked.meaning) compare();
  };
  const compare = () => {
    const { word: a, meaning: b } = picked;
    picked = {};
    for (const x of [a, b]) x.el.classList.remove('picked');
    if (a.word !== b.word) {
      if (!missed.has(a.word)) answered(a.word, false);
      missed.add(a.word);
      return feedback.replaceChildren(correction(a.word));
    }
    for (const { el } of [a, b]) { el.disabled = true; el.classList.add('good'); }
    if (!missed.has(a.word)) answered(a.word, true); // only a match without mistakes counts
    feedback.replaceChildren(make('p', 'right', t().exact));
    if (--left === 0) addContinue(feedback);
  };

  const wordSide = make('div', 'options', ...shuffle(words).map(word => {
    const el = button('option', foreign('span', '', word[target]), () => pick('word', el, word));
    return el;
  }));
  const meaningSide = make('div', 'options', ...shuffle(words).map(word => {
    const el = button('option', make('span', '', word[known]), () => pick('meaning', el, word));
    if (picture(word)) el.prepend(picture(word));
    return el;
  }));
  screen(topBar(), make('h1', 'gap', words.some(x => isSentence(x[target])) ? t().matchPhrase : t().match), make('div', 'board', wordSide, meaningSide), feedback);
}

function choose(word) {
  screen(topBar(), make('h1', 'gap', isSentence(word[target]) ? t().chooseSentence : t().choose),
    make('div', 'word', picture(word), make('p', `big ${size(word[known])}`, word[known])),
    ...options(word, x => [foreign('span', '', x[target])]));
}

function listen(word) {
  const hint = foreign('p', 'big', '');
  const cant = button('link', t().cantHear, () => { hint.textContent = word[target]; cant.remove(); });
  const play = button('btn play', '🔊', () => say(word[target]));
  play.setAttribute('aria-label', t().hear);
  screen(topBar(), make('h1', 'gap', t().listen), make('div', 'word', play, hint, cant),
    ...options(word, x => [picture(x), make('span', '', x[known])]));
  say(word[target]);
}

// 3 answers and a place for the feedback. "inside" makes what each button shows.
function options(word, inside) {
  const feedback = feedbackArea(), box = make('div', 'options');
  for (const x of makeOptions(word, personal())) {
    const el = button('option', '', () => {
      for (const other of box.children) other.disabled = true;
      const good = x.id === word.id;
      el.classList.add(good ? 'good' : 'missed');
      mark(word, good ? 'exact' : 'wrong', feedback);
    });
    el.append(...inside(x).filter(Boolean));
    box.append(el);
  }
  return [box, feedback];
}

// Tap the words to build the sentence. Tap a word again to take it out.
function order(word) {
  const feedback = feedbackArea();
  const line = foreign('div', 'tiles line', ''), bank = foreign('div', 'tiles', '');
  const tiles = shuffle(pieces(word[target])).map(text => {
    const el = button('option tile', text, () => {
      (el.parentNode === bank ? line : bank).append(el);
      check.disabled = bank.children.length > 0;
    });
    return el;
  });
  bank.append(...tiles);
  const check = button('btn gap', t().check, () => {
    const built = [...line.children].map(x => x.textContent).join(' ');
    for (const el of tiles) el.disabled = true;
    check.remove();
    // All the words are given, so an order we do not know is a mistake
    const result = checkAnswer(built, word, target);
    mark(word, result === 'compare' ? 'wrong' : result, feedback, built);
  });
  check.disabled = true;
  screen(topBar(), make('h1', 'gap', t().order),
    make('div', 'word', picture(word), make('p', `big ${size(word[known])}`, word[known])),
    line, bank, check, feedback);
}

// Type a translation, or type a sentence again without its mistake
function type(word, fixing) {
  const feedback = feedbackArea(), sentence = !simple() && isSentence(word[target]);
  const title = fixing ? t().fix : sentence ? t().typeSentence : t().type;
  const input = make(sentence ? 'textarea' : 'input', sentence ? 'paper short' : '');
  // Stop the phone from correcting or completing the word for them
  if (!sentence) input.type = 'text';
  Object.assign(input, { lang: target, autocomplete: 'off', spellcheck: false, maxLength: sentence ? 200 : 60 });
  input.setAttribute('autocapitalize', 'none');
  input.setAttribute('autocorrect', 'off');
  input.setAttribute('aria-label', simple() ? t().type : t().answer);
  if (sentence) {
    input.placeholder = t().answer;
    input.onkeydown = e => { // Enter checks the answer, as in a one-line box
      if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); form.requestSubmit(); }
    };
  }
  const check = make('button', 'btn gap', t().check);
  const answer = (typed, result) => {
    stopListening();
    input.disabled = true;
    check.remove();
    extra.remove();
    mark(word, result, feedback, typed);
  };
  const extra = make('div', 'row between', micButton(input) || make('span'),
    !simple() && button('link', t().skip, () => answer('', 'wrong')));
  const form = make('form', '', input, extra, check);
  form.onsubmit = e => {
    e.preventDefault();
    if (input.disabled) return;
    const typed = input.value.trim();
    if (!typed) return input.focus();
    answer(typed, checkAnswer(typed, word, target));
  };
  screen(topBar(), make('h1', 'gap', title),
    fixing ? foreign('p', 'source', word.fix[target])
      : make('div', 'word', picture(word), make('p', `big ${size(word[known])}`, word[known])),
    form, feedback);
  input.focus();
}

// Say the answer instead of typing it, when the browser can listen
let recording = null;
function stopListening() { recording?.abort(); recording = null; }

// Browsers write "3" when they hear "three", but the lessons use words
const NUMBERS = {
  es: ['cero', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez'],
  en: ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'],
};
const numbersToWords = text => text.replace(/(?<![\d:.,])\d+(?![\d:]|[.,]\d)/g, n => NUMBERS[target][n] || n);

function micButton(input) {
  const Speech = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!Speech) return null;
  const mic = button('link', t().speak, () => {
    const rec = new Speech();
    const ready = () => { mic.disabled = false; mic.textContent = t().speak; };
    speech?.cancel(); // so the microphone does not hear the app
    recording = rec;
    rec.lang = target === 'es' ? 'es-UY' : 'en-US';
    mic.disabled = true;
    mic.textContent = t().listening;
    rec.onresult = e => {
      if (!input.disabled) input.value = `${input.value} ${numbersToWords(e.results[0][0].transcript)}`.trim();
    };
    rec.onerror = e => { if (e.error !== 'aborted' && input.isConnected) tools.toast(t().noMic); };
    rec.onend = ready;
    try { rec.start(); } catch { ready(); tools.toast(t().noMic); }
  });
  return mic;
}

// Save the answer, say if it was right, and offer "Continue"
function mark(word, result, feedback, mine = '') {
  if (result === 'compare') return compare(word, feedback, mine);
  answered(word, result !== 'wrong');
  if (result === 'wrong') {
    if (mine) toReview.push({ mine, right: word[target] });
    feedback.append(correction(word));
  } else {
    feedback.append(make('p', 'right', t()[result]));
    if (result !== 'exact') feedback.append(foreign('p', `big ${size(word[target])}`, word[target]));
  }
  if (canSpeak()) feedback.append(hearButton(word[target])); // to hear it again
  say(word[target]);
  addContinue(feedback);
}

// We do not know this sentence. It may be right, so the learner compares and decides.
function compare(word, feedback, mine) {
  toReview.push({ mine, right: word[target] });
  const decide = good => () => { answered(word, good); nextStep(); };
  const first = button('btn', t().again, decide(false));
  feedback.append(make('p', 'right', t().compare), redPen(mine, word[target]) || '',
    foreign('p', `big ${size(word[target])}`, word[target]), canSpeak() ? hearButton(word[target]) : '',
    tipLine(word) || '', make('p', 'soft', t().compareNote), explainBox(word) || '',
    make('div', 'pair', button('btn plain', t().mineRight, decide(true)), first));
  say(word[target]);
  first.focus({ preventScroll: true });
  first.scrollIntoView({ block: 'nearest' });
}

// The learner's sentence with the teacher's red pen on it
function redPen(mine, right) {
  const { parts, kept } = diff(mine, right);
  // Too different, or a correction too long to fit: the right answer below is enough
  if (kept < 0.4 || parts.some(p => p.ins?.join(' ').length > 22)) return null;
  const el = foreign('p', 'paper marked gap', '');
  el.setAttribute('aria-hidden', 'true');
  for (const p of parts) {
    if (p.same) { el.append(p.same, ' '); continue; }
    const ins = p.ins.join(' ');
    el.append(make('span', 'fix', make('span', 'room', ins), ins && make('ins', '', ins),
      p.del.length ? make('del', '', p.del.join(' ')) : make('span', 'caret', '^')), ' ');
  }
  return el;
}

const pairLine = word => make('p', 'right', foreign('span', '', word[target]), ` = ${word[known]}`);

function correction(word) {
  return make('div', 'almost', make('p', '', t().wrong), pairLine(word),
    tipLine(word), make('p', 'soft', t().later), explainBox(word));
}

function addContinue(feedback) {
  const el = button('btn gap', t().go, nextStep);
  feedback.append(el);
  el.focus({ preventScroll: true });
  el.scrollIntoView({ block: 'nearest' });
}

/* ---------- End of a lesson ---------- */
function finish() {
  const parts = [];
  let next = null, question = '';
  if (current) {
    progress.lessons[current.id] = true;
    save();
    parts.push(...current.words.map(pairLine));
    // Full sentences appear only here, after the whole topic is finished
    const { topic } = current;
    if (current.personal) question = topic.question[target];
    else if (isTopicDone(progress, topic)) {
      parts.push(make('section', '', make('h2', '', t().topicDone),
        foreign('p', 'big', topic.sentence[target]), make('p', 'meaning', topic.sentence[known]),
        hearButton(topic.sentence[target])));
      question = topic.question?.[target] || '';
    }
    next = levelLessons().find(l => !isLessonDone(progress, l));
  }
  screen(make('h1', '', t().done), ...parts, !simple() && teacherBox(question), make('div', 'pair section',
    button('btn plain', t().home, tools.home),
    next && button('btn', t().nextLesson, () => startLesson(next))));
}

// Optional: answer the topic's question, or ask something. No AI, it goes to the teacher.
function teacherBox(question) {
  const box = make('textarea', 'paper short');
  box.maxLength = 500;
  box.placeholder = question ? t().answer : t().ask;
  box.setAttribute('aria-label', question || t().ask);
  const results = toReview;
  return make('section', '', make('h2', '', t().toTeacher), make('p', 'soft', t().toTeacherHint),
    question && foreign('p', 'source', question), box,
    button('btn plain gap', t().send, () => {
      const text = box.value.trim();
      if (!text && !results.length) return box.focus();
      tools.send(text, results, text ? question : '');
    }));
}
