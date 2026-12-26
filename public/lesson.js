// The rules of the "Absolute beginner" lessons: which questions to ask, how to
// check an answer, and when a word is learned. No AI and no page code in here.
import { TOPICS } from './words.js';

export const CORRECT_TO_LEARN = 3; // a word is learned after 3 correct answers
const REVIEW_IN_LESSON = 2;        // older words mixed into each lesson
const REVIEW_SESSION = 5;          // words in one "Review" session
const REPEAT_AFTER = 3;            // a missed word comes back about 3 questions later

// Every lesson and every word, in order. Each word gets an id such as
// "colors:rojo", used to save progress.
export const LESSONS = TOPICS.flatMap(topic => topic.lessons.map((words, i) => ({
  id: `${topic.id}-${i + 1}`,
  topic,
  number: i + 1,
  words: words.map(word => ({ ...word, id: `${topic.id}:${word.es}`, topic })),
})));
export const ALL_WORDS = LESSONS.flatMap(lesson => lesson.words);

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

// 'exact', 'spelling' (right, but accents or capitals differ),
// 'other' (another good answer, such as "hi" for "hello") or 'wrong'
export function checkAnswer(typed, word, lang) {
  const answer = word[lang];
  if (typed.trim() === answer) return 'exact';
  if (simplify(typed) === simplify(answer)) return 'spelling';
  const others = [...(word.also?.[lang] || [])];
  if (lang === 'en' && answer.startsWith('to ')) others.push(answer.slice(3)); // "cook"
  return others.some(x => simplify(x) === simplify(typed)) ? 'other' : 'wrong';
}

/* ---------- Building questions ---------- */

// The right word plus 2 wrong ones: same lesson first, then same topic,
// so the learner mostly sees words they know
export function makeOptions(word) {
  const lesson = LESSONS.find(l => l.words.some(x => x.id === word.id));
  const others = [
    ...shuffle(lesson.words),
    ...shuffle(ALL_WORDS.filter(x => x.topic === word.topic)),
    ...shuffle(ALL_WORDS),
  ];
  const options = [word];
  for (const x of others) {
    if (options.length === 3) break;
    if (options.every(o => o.es !== x.es && o.en !== x.en)) options.push(x);
  }
  return shuffle(options);
}

const ask = (kind, words) => shuffle(words).map(word => ({ kind, word }));

// From easiest to hardest
export const buildLesson = (lesson, progress) => [
  ...lesson.words.map(word => ({ kind: 'teach', word })),
  { kind: 'match', words: lesson.words },
  ...ask('choose', pickReview(progress, REVIEW_IN_LESSON, lesson)),
  ...ask('choose', lesson.words),
  ...ask('listen', lesson.words),
  ...ask('type', lesson.words),
];

export function buildReview(progress) {
  const words = pickReview(progress, REVIEW_SESSION);
  return [...ask('choose', words), ...ask('type', words)];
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
// for the longest time. Words of the current lesson are left out.
export const pickReview = (progress, howMany, current) => ALL_WORDS
  .filter(x => progress.words[x.id] && !current?.words.some(c => c.id === x.id))
  .sort((a, b) => isLearned(progress, a) - isLearned(progress, b)
    || progress.words[a.id].seen - progress.words[b.id].seen)
  .slice(0, howMany);
