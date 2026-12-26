// The rules of the lessons: which questions to ask, how to check an answer, and
// when a word is learned. No AI and no page code in here.
// A "word" can also be a phrase or a sentence in the higher levels.
import { TOPICS as absolute } from './words.js';
import { TOPICS as beginner } from './words-beginner.js';
import { TOPICS as intermediate } from './words-intermediate.js';
import { TOPICS as advanced } from './words-advanced.js';

export const LEVELS = { absolute, beginner, intermediate, advanced };

export const CORRECT_TO_LEARN = 3; // a word is learned after 3 correct answers
const REVIEW_IN_LESSON = 2;        // older words mixed into each lesson
const REVIEW_SESSION = 5;          // words in one "Review" session
const REPEAT_AFTER = 3;            // a missed word comes back about 3 questions later

// Every lesson and every word, in order. Each word gets an id such as
// "colors:rojo", used to save progress.
export const LESSONS = Object.entries(LEVELS).flatMap(([level, topics]) =>
  topics.flatMap(topic => topic.lessons.map((words, i) => ({
    id: `${topic.id}-${i + 1}`,
    level,
    topic,
    number: i + 1,
    words: words.map(word => ({ ...word, id: `${topic.id}:${word.es}`, level, topic })),
  }))));
export const ALL_WORDS = LESSONS.flatMap(lesson => lesson.words);

/* ---------- Lessons made by AI from the learner's interests ---------- */

export const PERSONAL_LEVELS = ['intermediate', 'advanced'];

// "We won yesterday" and "We won": words added at the end are extra information, not
// a grammar mistake. The AI often confuses the two.
const onlyAddsAtEnd = (longer, sentence) => simplify(longer).startsWith(`${simplify(sentence)} `);

// The AI can make mistakes, so keep only complete phrases, and drop a "mistake to fix"
// that is not really one. "lang" is the language being learned.
export function cleanItems(raw, lang, max = 5) {
  const text = (x, max) => (typeof x === 'string' && x.trim().length <= max ? x.trim() : '');
  const items = [];
  for (const x of Array.isArray(raw) ? raw : []) {
    const es = text(x?.es, 120), en = text(x?.en, 120);
    if (!es || !en || items.some(o => o.es === es || o.en === en)) continue;
    const item = { es, en, also: { [lang]: (Array.isArray(x.also) ? x.also : []).map(o => text(o, 120)).filter(Boolean) } };
    const fix = text(x.fix, 120), tip = text(x.tip, 200);
    // The same sentence cannot be both a mistake and a correct answer: trust neither
    const twice = o => simplify(o) === simplify(fix);
    const unsure = fix && item.also[lang].some(twice);
    if (unsure) item.also[lang] = item.also[lang].filter(o => !twice(o));
    if (fix && !unsure && !onlyAddsAtEnd(fix, item[lang])
      && checkAnswer(fix, { ...item, level: 'advanced' }, lang) === 'compare') item.fix = { [lang]: fix };
    if (tip) item.tip = { [lang]: tip };
    items.push(item);
  }
  return items.slice(0, max);
}

// A second AI request reads every sentence without knowing which ones are meant to be
// mistakes. These are the sentences to send...
export const sentencesToCheck = (items, lang) => items.flatMap(x =>
  [x.es, x.en, ...x.also[lang], ...(x.fix ? [x.fix[lang]] : [])]);

// ...and the pairs that should mean the same: [sentence, its translation]. The mistakes
// are here too, so that a missing sentence does not show the AI which ones they are.
export const pairsToCheck = (items, lang) => items.flatMap(x =>
  [x[lang], ...x.also[lang], ...(x.fix ? [x.fix[lang]] : [])].map(o => [o, x[lang === 'es' ? 'en' : 'es']]));

// This uses the verdict. isCorrect(sentence) and sameMeaning(sentence, translation) are true,
// false, or undefined when the AI did not answer. A phrase needs two correct sentences
// that mean the same, and a mistake must be wrong.
export const keepChecked = (items, lang, isCorrect, sameMeaning) => items
  .map(x => ({ ...x, same: o => sameMeaning(o, x[lang === 'es' ? 'en' : 'es']) === true }))
  .filter(x => isCorrect(x.es) === true && isCorrect(x.en) === true && x.same(x[lang]))
  .map(({ fix, same, ...x }) => ({
    ...x,
    also: { [lang]: x.also[lang].filter(o => isCorrect(o) === true && same(o)) },
    ...(fix && isCorrect(fix[lang]) === false && { fix }),
  }));

// A saved AI lesson in the same shape as the others, so it uses the same questions
export function personalLesson({ id, level, interests, question, items }, lang) {
  const topic = { id, es: interests, en: interests, question: { [lang]: question } };
  return {
    id, level, topic, number: 1, personal: true,
    words: items.map(x => ({ ...x, id: `${id}:${x.es}`, level, topic, personal: true })),
  };
}

export function shuffle(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/* ---------- Checking a typed answer ---------- */

// "  ¡Adiós! " becomes "adios": no accents, capitals or punctuation
export const simplify = text => text
  .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  .toLowerCase().replace(/[^a-z0-9 ]/g, '').replace(/\s+/g, ' ').trim();

// Only capitals and punctuation removed: "¿Dónde vives?" becomes "dónde vives"
const bare = text => text.toLowerCase().replace(/[’‘`]/g, "'")
  .replace(/[^\p{L}\p{N}' ]/gu, '').replace(/\s+/g, ' ').trim();

// A list of plain words with the short forms opened: "I don't" becomes i, do, not.
// 'd and 's stay, because they can mean two things (see SHORT).
const openWords = text => bare(text).normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  .replace(/\bcan't\b|\bcannot\b/g, 'can not').replace(/\bwon't\b/g, 'will not').replace(/n't\b/g, ' not')
  .replace(/'m\b/g, ' am').replace(/'re\b/g, ' are').replace(/'ve\b/g, ' have').replace(/'ll\b/g, ' will')
  .replace(/'([ds])\b/g, " '$1").split(' ')
  .filter((x, i) => !(i === 0 && x === 'yo')); // "Yo vivo" and "Vivo" are the same
const SHORT = { "'d": ['would', 'had'], "'s": ['is', 'has'] };
const sameSentence = (a, b) => {
  const x = openWords(a), y = openWords(b);
  return x.length === y.length && x.every((word, i) =>
    word === y[i] || SHORT[word]?.includes(y[i]) || SHORT[y[i]]?.includes(word));
};

export const isSentence = text => text.split(' ').length >= 3;

// 'exact', 'spelling' (right, but accents or capitals differ),
// 'other' (another good answer, such as "hi" for "hello"), 'wrong', or
// 'compare' (a sentence that is not in our list, so we cannot be sure)
export function checkAnswer(typed, word, lang) {
  const answer = word[lang];
  if (typed.trim() === answer) return 'exact';
  if (word.level !== 'absolute') {
    if (bare(typed) === bare(answer)) return 'exact';
    if (word.fix?.[lang] && simplify(typed) === simplify(word.fix[lang])) return 'wrong';
    if (simplify(typed) !== simplify(answer)) {
      if ([answer, ...(word.also?.[lang] || [])].some(x => sameSentence(x, typed))) return 'other';
      if (isSentence(answer)) return 'compare';
    }
  }
  if (simplify(typed) === simplify(answer)) return 'spelling';
  const others = [...(word.also?.[lang] || [])];
  if (lang === 'en' && answer.startsWith('to ')) others.push(answer.slice(3)); // "cook"
  return others.some(x => simplify(x) === simplify(typed)) ? 'other' : 'wrong';
}

// Word by word: what stays ({ same }) and what changes ({ del, ins }).
// "kept" goes from 0 (nothing in common) to 1 (the same sentence).
export function diff(mine, right) {
  const a = mine.trim().split(/\s+/), b = right.trim().split(/\s+/);
  const eq = (i, j) => bare(a[i]) === bare(b[j]);
  const t = Array.from({ length: a.length + 1 }, () => Array(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--)
    for (let j = b.length - 1; j >= 0; j--)
      t[i][j] = eq(i, j) ? t[i + 1][j + 1] + 1 : Math.max(t[i + 1][j], t[i][j + 1]);
  const parts = [];
  let i = 0, j = 0;
  const change = () => {
    if (!parts.length || parts.at(-1).same) parts.push({ del: [], ins: [] });
    return parts.at(-1);
  };
  while (i < a.length || j < b.length) {
    if (i < a.length && j < b.length && eq(i, j)) { parts.push({ same: a[i] }); i++; j++; }
    else if (j >= b.length || (i < a.length && t[i + 1][j] >= t[i][j + 1])) change().del.push(a[i++]);
    else change().ins.push(b[j++]);
  }
  return { parts, kept: t[0][0] / Math.max(a.length, b.length) };
}

/* ---------- Building questions ---------- */

// The right word plus 2 wrong ones: same lesson first, then same topic,
// so the learner mostly sees words they know. "extra" has the AI lessons.
export function makeOptions(word, extra = []) {
  const lesson = [...LESSONS, ...extra].find(l => l.words.some(x => x.id === word.id));
  const others = [
    ...shuffle(lesson?.words || []),
    ...shuffle(ALL_WORDS.filter(x => x.topic === word.topic)),
    ...shuffle(ALL_WORDS.filter(x => x.level === word.level)),
  ];
  const options = [word];
  for (const x of others) {
    if (options.length === 3) break;
    if (options.every(o => o.es !== x.es && o.en !== x.en)) options.push(x);
  }
  return shuffle(options);
}

const ask = (kind, words) => shuffle(words).map(word => ({ kind, word }));

// The pieces for "put the words in order". Without capitals and punctuation,
// so they do not show which word is first or last.
export const pieces = text => text.replace(/[¿?¡!.,]/g, '').split(' ')
  .map((x, i) => (i === 0 && !/^I\b/.test(x) ? x.toLowerCase() : x));

// The hardest question about a word, for its level
const lastKind = (word, lang) => (word.fix?.[lang] ? 'fix' : 'type');
const askLast = (words, lang) => shuffle(words).map(word => ({ kind: lastKind(word, lang), word }));

// From easiest to hardest. "lang" is the language being learned.
export const buildLesson = (lesson, progress, lang, extra) => [
  ...lesson.words.map(word => ({ kind: 'teach', word })),
  { kind: 'match', words: lesson.words },
  ...ask('choose', pickReview(progress, REVIEW_IN_LESSON, lesson.level, lesson, extra)),
  ...ask('choose', lesson.words),
  ...ask('listen', lesson.words),
  ...(lesson.level === 'beginner' ? ask('order', lesson.words.filter(x => isSentence(x[lang]))) : []),
  ...askLast(lesson.words, lang),
];

export function buildReview(progress, level, lang, extra) {
  const words = pickReview(progress, REVIEW_SESSION, level, null, extra);
  return [...ask('choose', words), ...askLast(words, lang)];
}

// After a mistake, the word comes back a little later.
// A second mistake on the same word gets the easier "choose" question.
export function repeatLater(steps, at, word) {
  const kind = steps[at].kind === 'match' || steps[at].repeat ? 'choose' : steps[at].kind;
  steps.splice(at + 1 + REPEAT_AFTER, 0, { kind, word, repeat: true });
}

/* ---------- Progress ----------
   { words: { 'colors:rojo': { correct: 2, seen: 1766700000000 } },
     lessons: { 'colors-1': true } }                                  */

export function recordAnswer(progress, word, good) {
  const before = progress.words[word.id]?.correct || 0;
  progress.words[word.id] = { correct: before + (good ? 1 : 0), seen: Date.now() };
}

export const isLearned = (progress, word) =>
  (progress.words[word.id]?.correct || 0) >= CORRECT_TO_LEARN;

// If you add a word to a finished lesson, the lesson opens again
export const isLessonDone = (progress, lesson) =>
  progress.lessons[lesson.id] === true && lesson.words.every(x => isLearned(progress, x));

export const isTopicDone = (progress, topic) =>
  LESSONS.filter(l => l.topic === topic).every(l => isLessonDone(progress, l));

// Older words to bring back: not learned yet first, then the ones not seen
// for the longest time. Only from this level, without the words of the current lesson.
export const pickReview = (progress, howMany, level, current, extra = []) => [...ALL_WORDS, ...extra.flatMap(l => l.words)]
  .filter(x => x.level === level && progress.words[x.id] && !current?.words.some(c => c.id === x.id))
  .sort((a, b) => isLearned(progress, a) - isLearned(progress, b)
    || progress.words[a.id].seen - progress.words[b.id].seen)
  .slice(0, howMany);
