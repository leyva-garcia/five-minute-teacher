// Checks the word files and the lesson rules. After editing a word file, run:
//   npm test
import test from 'node:test';
import assert from 'node:assert/strict';
import {
  LEVELS, LESSONS, ALL_WORDS, checkAnswer, pieces, isSentence, buildLesson, buildReview,
  makeOptions, recordAnswer, isLearned, pickReview, cleanItems, personalLesson,
  keepChecked,
} from '../public/lesson.js';
import handler from '../api/coach.js';

const LANGS = ['es', 'en'];

test('every topic and word is complete', () => {
  const ids = ALL_WORDS.map(x => x.id);
  assert.deepEqual(ids.filter((x, i) => ids.indexOf(x) !== i), [], 'repeated words');
  const topics = Object.values(LEVELS).flat();
  assert.equal(new Set(topics.map(x => x.id)).size, topics.length, 'repeated topic id');
  for (const lesson of LESSONS) {
    assert.ok(lesson.words.length >= 3 && lesson.words.length <= 5, `${lesson.id}: 3 to 5 words`);
    if (lesson.level !== 'absolute') assert.ok(lesson.topic.question?.es && lesson.topic.question?.en, lesson.id);
  }
  for (const x of ALL_WORDS) for (const lang of LANGS) assert.ok(x[lang]?.trim(), x.id);
});

test('correct answers are accepted, and the mistakes are not', () => {
  for (const x of ALL_WORDS) for (const lang of LANGS) {
    assert.equal(checkAnswer(x[lang], x, lang), 'exact', x.id);
    for (const other of x.also?.[lang] || [])
      assert.ok(['other', 'spelling'].includes(checkAnswer(other, x, lang)), `${x.id}: "${other}"`);
    if (x.fix?.[lang]) assert.equal(checkAnswer(x.fix[lang], x, lang), 'wrong', `${x.id}: fix.${lang}`);
    if (x.level === 'beginner' && isSentence(x[lang]))
      assert.equal(checkAnswer(pieces(x[lang]).join(' '), x, lang), 'exact', x.id);
  }
});

test('short forms, accents and unknown sentences', () => {
  const by = es => ALL_WORDS.find(x => x.es === es);
  assert.equal(checkAnswer("I don't eat meat", by('No como carne.'), 'en'), 'other');
  assert.equal(checkAnswer("If I'd known, I'd have called you", by('Si lo hubiera sabido, te habría llamado.'), 'en'), 'other');
  assert.equal(checkAnswer('Yo vivo en Montevideo', by('Vivo en Montevideo.'), 'es'), 'other');
  assert.equal(checkAnswer('donde vives', by('¿Dónde vives?'), 'es'), 'spelling');
  assert.equal(checkAnswer('Something else entirely', by('No como carne.'), 'en'), 'compare');
  assert.equal(checkAnswer('cat', by('grande'), 'en'), 'wrong');
  assert.equal(checkAnswer('monday', by('lunes'), 'en'), 'spelling');
});

test('each level only uses its own words, and a lesson without mistakes is learned', () => {
  for (const lesson of LESSONS) for (const lang of LANGS) {
    const progress = { words: {}, lessons: {} };
    for (const step of buildLesson(lesson, progress, lang)) {
      if (step.kind === 'teach') continue;
      for (const x of step.words || [step.word]) recordAnswer(progress, x, true);
    }
    assert.ok(lesson.words.every(x => isLearned(progress, x)), lesson.id);
    for (const x of lesson.words) assert.ok(makeOptions(x).every(o => o.level === lesson.level));
    for (const level of Object.keys(LEVELS)) {
      assert.equal(pickReview(progress, 5, level).length > 0, level === lesson.level);
      assert.ok(buildReview(progress, level, lang).every(s => s.word.level === level));
    }
  }
});

test('an AI lesson works like the others, and bad phrases are dropped', () => {
  const raw = [
    { es: 'Juego al fútbol los martes.', en: 'I play football on Tuesdays.', also: ['I play soccer on Tuesdays.'], fix: 'I play football in Tuesdays.', tip: 'Con días se usa "on".' },
    { es: 'Mi equipo ganó ayer.', en: 'My team won yesterday.', also: [], fix: 'My team won yesterday', tip: '' }, // this "mistake" is correct
    { es: 'Me perdí el partido.', en: 'I missed the match.', also: 'bad', fix: null },
    { es: '', en: 'Nothing' }, null,
  ];
  const items = cleanItems(raw, 'en');
  assert.equal(items.length, 3);
  assert.equal(items[0].fix.en, 'I play football in Tuesdays.');
  assert.equal(items[1].fix, undefined);
  const lesson = personalLesson({ id: 'p-1', level: 'advanced', interests: 'football', question: 'Who?', items }, 'en');
  const progress = { words: {}, lessons: {} };
  for (const step of buildLesson(lesson, progress, 'en', [lesson]))
    for (const x of step.kind === 'teach' ? [] : step.words || [step.word]) recordAnswer(progress, x, true);
  assert.ok(lesson.words.every(x => isLearned(progress, x)));
  assert.equal(makeOptions(lesson.words[0], [lesson]).length, 3);
  assert.equal(pickReview(progress, 5, 'advanced', null, [lesson]).length, 3);
  assert.equal(pickReview(progress, 5, 'intermediate', null, [lesson]).length, 0);
});

test('bad "mistakes" that the real AI wrote are dropped, and good ones stay', () => {
  const clean = (lang, answer, fix, also = []) => cleanItems([{ es: 'Hola a todos.', en: 'Hello everybody.', [lang]: answer, fix, also }], lang)[0];
  for (const [lang, answer, fix] of [
    ['en', 'Although the investment seemed risky, the team went ahead.', 'Although the investment seemed risky, the team went ahead with it.'],
    ['en', 'You visited a museum during the trip.', 'You visited a museum during the trip yesterday.'],
    ['es', 'Preparaste la cena antes del partido.', 'Preparaste la cena antes del partido pasado.'],
  ]) assert.equal(clean(lang, answer, fix).fix, undefined, fix);
  for (const [lang, answer, fix] of [
    ['en', 'The update made the app run more smoothly.', 'The update made the app to run more smoothly.'],
    ['en', 'You prefer traveling by train to traveling by bus.', 'You prefer traveling by train than by bus.'],
    ['es', 'Cocinas mejor que yo.', 'Cocinas más mejor que yo.'],
  ]) assert.equal(clean(lang, answer, fix).fix[lang], fix);
  // The AI also listed this mistake as a correct answer
  const both = clean('es', 'Si pudiera descansar más, llegaría con más energía.', 'Si podría descansar más, llegaría con más energía.',
    ['Si podría descansar más, llegaría con más energía.', 'Si pudiese descansar más, llegaría con más energía.']);
  assert.equal(both.fix, undefined);
  assert.deepEqual(both.also.es, ['Si pudiese descansar más, llegaría con más energía.']);
});

test('the second check removes wrong sentences that the real AI wrote', () => {
  const items = cleanItems([
    { es: 'Quiero que mi equipo gana el domingo.', en: 'I want my team to win on Sunday.', also: [], fix: 'Quiero que mi equipo gane el domingo.' },
    { es: 'Estoy cansado después del fútbol.', en: "I'm tired after football.", also: ['Siento cansado después del fútbol.', 'Me siento cansado después del fútbol.'], fix: 'Soy cansado después del fútbol.' },
    { es: 'Trabajo aunque el turno sea agotador.', en: 'I work even if the shift is exhausting.', also: [], fix: 'Trabajo aunque el turno es agotador.' },
    { es: 'Cocino pasta los lunes.', en: 'I cook pasta on Mondays.', also: [] },
  ], 'es');
  const wrong = ['Quiero que mi equipo gana el domingo.', 'Siento cansado después del fútbol.', 'Soy cansado después del fútbol.'];
  const kept = keepChecked(items, 'es', x => (x.startsWith('Cocino') ? undefined : !wrong.includes(x)), () => true);
  assert.deepEqual(kept.map(x => x.es), ['Estoy cansado después del fútbol.', 'Trabajo aunque el turno sea agotador.']);
  assert.equal(kept[0].fix.es, 'Soy cansado después del fútbol.');
  assert.deepEqual(kept[0].also.es, ['Me siento cansado después del fútbol.']);
  assert.equal(kept[1].fix, undefined, 'a correct sentence is not a mistake to fix');
});

test('the second check removes translations with another meaning', () => {
  const items = cleanItems([
    { es: 'Debimos haber probado la plataforma.', en: 'We must have tested the platform.', also: ['We should have tested the platform.'], fix: 'We must had tested the platform.' },
    { es: 'Ella canta bien.', en: 'She sings well.', also: ['She sings nicely.', 'She sang well.'], fix: 'She sing well.' },
  ], 'en');
  const different = ['We must have tested the platform.', 'She sang well.'];
  const kept = keepChecked(items, 'en', x => !/must had|She sing /.test(x), x => !different.includes(x));
  assert.deepEqual(kept, [{ es: 'Ella canta bien.', en: 'She sings well.', also: { en: ['She sings nicely.'] }, fix: { en: 'She sing well.' } }]);
});

test('the server explains and makes lessons, with limits', async () => {
  const sent = [];
  let text = 'One. Two. Three.';
  process.env.OPENAI_API_KEY = 'not-a-real-key';
  const real = globalThis.fetch;
  globalThis.fetch = async (url, o) => {
    sent.push(JSON.parse(o.body));
    return { ok: true, json: async () => ({ choices: [{ message: { content: JSON.stringify({ text }) } }] }) };
  };
  const call = async body => {
    const out = {};
    const res = { setHeader() {}, status(s) { out.status = s; return this; }, json(b) { out.body = b; return this; } };
    await handler({ method: 'POST', headers: {}, body }, res);
    return out;
  };
  assert.equal((await call({ action: 'session' })).status, 400);
  assert.equal((await call({ action: 'check', answer: 'x' })).status, 400);
  assert.equal((await call({ action: 'explain', word: 'anything' })).status, 400);
  assert.equal(sent.length, 0);
  const good = await call({ action: 'explain', learning: 'es', word: 'a-idioms:Es pan comido.' });
  assert.deepEqual(good, { status: 200, body: { text: 'One. Two.' } });
  assert.match(sent[0].messages[0].content, /an advanced student who speaks English and is learning Spanish/);
  text = '"¿Dónde vives?" means "Where do you live?" to a friend. Use it often. No.';
  assert.equal((await call({ action: 'explain', learning: 'es', word: 'a-idioms:Es pan comido.' })).body.text,
    '"¿Dónde vives?" means "Where do you live?" to a friend. Use it often.');

  // AI lessons
  const count = sent.length;
  assert.equal((await call({ action: 'lesson', level: 'beginner', interests: 'football' })).status, 400);
  assert.equal((await call({ action: 'lesson', level: 'advanced', interests: ' ' })).status, 400);
  assert.equal(sent.length, count);
  globalThis.fetch = async (url, o) => {
    const body = JSON.parse(o.body);
    sent.push(body);
    if (body.response_format.json_schema.name === 'review') {
      const { sentences, pairs } = JSON.parse(body.messages[1].content);
      const results = sentences.map(x => ({ number: x.number, correct: !x.sentence.startsWith('Mal') }));
      const meanings = pairs.map(x => ({ number: x.number, same: !x.sentence.startsWith('Otro') }));
      return { ok: true, json: async () => ({ choices: [{ message: { content: JSON.stringify({ results, meanings }) } }] }) };
    }
    const items = ['Mal', 'Otro', 'Uno', 'Dos', 'Tres'].map(x => ({ es: `${x} es mi número.`, en: `${x} is my number.`, also: [], fix: '', tip: 'x' }));
    return { ok: true, json: async () => ({ choices: [{ message: { content: JSON.stringify({ items, question: 'Why?' }) } }] }) };
  };
  const lesson = { action: 'lesson', learning: 'en', level: 'advanced', interests: 'football' };
  const made = await call(lesson);
  assert.equal(made.status, 200);
  assert.equal(made.body.items.length, 3);
  assert.equal(JSON.parse(sent.at(-2).messages[1].content).interests, 'football');
  for (let i = 0; i < 4; i++) await call(lesson);
  assert.equal((await call(lesson)).status, 429, 'the sixth lesson in a day is refused');
  globalThis.fetch = real;
});
