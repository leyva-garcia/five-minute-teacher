// The "Absolute beginner" screens. The words are in words.js and the rules in lesson.js.
import { TOPICS } from './words.js';
import {
  LESSONS, ALL_WORDS, shuffle, checkAnswer, makeOptions, buildLesson, buildReview, repeatLater,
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
  },
};

let tools;                       // helpers from app.js, see setup()
let known = 'en', target = 'es'; // the language they speak, and the one they learn
let steps = [], at = 0;          // the questions, and which one we are on
let current = null;              // the open lesson, or null during a review
const t = () => TEXTS[known];

// tools: { app, show, home, store, explain(word), canExplain() }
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
  u.rate = 0.8; // a little slower for beginners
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
  tools.show('');
  tools.app.append(...children.filter(Boolean));
  const title = tools.app.querySelector('h1');
  title.tabIndex = -1;
  title.focus({ preventScroll: true });
}

/* ---------- Optional AI help ---------- */
const explained = {}; // answers already received, so we never pay twice

function explainBox(word) {
  if (!tools.canExplain()) return null;
  const key = `${target} ${word.id}`;
  const answer = make('p', 'soft');
  answer.setAttribute('aria-live', 'polite');
  const ask = button('link', t().explain, async () => {
    ask.disabled = true;
    answer.textContent = t().wait;
    try {
      explained[key] ||= await tools.explain(word.id);
      answer.textContent = explained[key];
    } catch {
      answer.textContent = t().noHelp;
      ask.disabled = false; // let them try again
    }
  });
  return make('div', '', ask, answer);
}

/* ---------- The list of lessons, inside the notebook's first page ---------- */
export function drawLessons(box, learning) {
  target = learning;
  known = learning === 'es' ? 'en' : 'es';
  progress = loadProgress();
  const next = LESSONS.find(l => !isLessonDone(progress, l));

  box.append(make('p', 'soft gap',
    t().learned(ALL_WORDS.filter(x => isLearned(progress, x)).length, ALL_WORDS.length)));
  if (pickReview(progress, 1).length) box.append(button('btn plain gap', t().review, startReview));

  for (const topic of TOPICS) {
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
  steps = buildLesson(lesson, progress);
  at = 0;
  step();
}
function startReview() {
  current = null;
  steps = buildReview(progress);
  at = 0;
  step();
}

/* ---------- The questions ---------- */
function step() {
  if (at >= steps.length) return finish();
  const { kind, word, words } = steps[at];
  if (kind === 'teach') return teach(word);
  if (kind === 'match') return match(words);
  if (kind === 'type') return type(word);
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
    make('p', 'soft gap', t().newWord),
    make('div', 'word', picture(word), foreign('h1', '', word[target]), make('p', 'meaning', word[known]),
      hearButton(word[target]), explainBox(word)),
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
  screen(topBar(), make('h1', 'gap', t().match), make('div', 'board', wordSide, meaningSide), feedback);
}

function choose(word) {
  screen(topBar(), make('h1', 'gap', t().choose),
    make('div', 'word', picture(word), make('p', 'big', word[known])),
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
  for (const x of makeOptions(word)) {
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

function type(word) {
  const feedback = feedbackArea();
  const input = make('input');
  // Stop the phone from correcting or completing the word for them
  Object.assign(input, { type: 'text', lang: target, autocomplete: 'off', spellcheck: false, maxLength: 60 });
  input.setAttribute('autocapitalize', 'none');
  input.setAttribute('autocorrect', 'off');
  input.setAttribute('aria-label', t().type);
  const check = make('button', 'btn gap', t().check);
  const form = make('form', '', input, check);
  form.onsubmit = e => {
    e.preventDefault();
    if (!input.value.trim()) return input.focus();
    input.disabled = true;
    check.remove();
    mark(word, checkAnswer(input.value, word, target), feedback);
  };
  screen(topBar(), make('h1', 'gap', t().type),
    make('div', 'word', picture(word), make('p', 'big', word[known])), form, feedback);
  input.focus();
}

// Save the answer, say if it was right, and offer "Continue"
function mark(word, result, feedback) {
  answered(word, result !== 'wrong');
  if (result === 'wrong') feedback.append(correction(word));
  else {
    feedback.append(make('p', 'right', t()[result]));
    if (result !== 'exact') feedback.append(foreign('p', 'big', word[target]));
  }
  say(word[target]);
  addContinue(feedback);
}

const pairLine = word => make('p', 'right', foreign('span', '', word[target]), ` = ${word[known]}`);

function correction(word) {
  return make('div', 'almost', make('p', '', t().wrong), pairLine(word), make('p', 'soft', t().later), explainBox(word));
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
  let next = null;
  if (current) {
    progress.lessons[current.id] = true;
    save();
    parts.push(...current.words.map(pairLine));
    // Full sentences appear only here, after the whole topic is finished
    const { topic } = current;
    if (isTopicDone(progress, topic)) {
      parts.push(make('section', '', make('h2', '', t().topicDone),
        foreign('p', 'big', topic.sentence[target]), make('p', 'meaning', topic.sentence[known]),
        hearButton(topic.sentence[target])));
    }
    next = LESSONS.find(l => !isLessonDone(progress, l));
  }
  screen(make('h1', '', t().done), ...parts, make('div', 'pair section',
    button('btn plain', t().home, tools.home),
    next && button('btn', t().nextLesson, () => startLesson(next))));
}
