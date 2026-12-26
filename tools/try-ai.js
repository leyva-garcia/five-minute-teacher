// Asks the REAL AI for 4 lessons and 2 explanations, and shows them, so a teacher can
// judge the quality. It uses a little OpenAI credit: 10 requests each time.
//
//   npm run try-ai
//
// It needs a file named .env in the project folder with one line:
//   OPENAI_API_KEY=your key
// .gitignore keeps that file out of Git. Never share it.
import handler from '../api/coach.js';
import { cleanItems } from '../public/lesson.js';

if (!process.env.OPENAI_API_KEY) {
  console.log('No key found. Create the .env file first: the steps are at the top of tools/try-ai.js.');
  process.exit(1);
}

// OpenAI errors can repeat part of the key, so hide it
const showError = console.error;
console.error = message => showError(String(message).replace(/sk-[^\s"']+/g, '(key hidden)'));

async function call(body) {
  const out = {}, started = Date.now();
  const res = { setHeader() {}, status(s) { out.status = s; return this; }, json(b) { out.body = b; return this; } };
  await handler({ method: 'POST', headers: {}, body }, res);
  return { ...out, seconds: ((Date.now() - started) / 1000).toFixed(1) };
}

const REQUESTS = [
  { action: 'lesson', learning: 'es', level: 'intermediate', interests: 'football and cooking' },
  { action: 'lesson', learning: 'es', level: 'advanced', interests: 'my job as a nurse' },
  { action: 'lesson', learning: 'en', level: 'intermediate', interests: 'viajes y música' },
  { action: 'lesson', learning: 'en', level: 'advanced', interests: 'tecnología y negocios' },
  { action: 'explain', learning: 'es', word: 'b-city:¿Dónde está el baño?' },
  { action: 'explain', learning: 'en', word: 'a-idioms:Es pan comido.' },
];
const answers = await Promise.all(REQUESTS.map(call));

let failed = 0;
answers.forEach(({ status, body, seconds }, i) => {
  const { action, learning, level, interests, word } = REQUESTS[i];
  console.log(`\n=== ${action}, learning ${learning}: ${word || `${level}, "${interests}"`} (${seconds}s)`);
  if (status !== 200) { failed++; return console.log(`FAILED: ${status} ${body.error}`); }
  if (action === 'explain') return console.log(body.text);
  for (const x of cleanItems(body.items, learning)) {
    console.log(`- ${x.es}  =  ${x.en}`);
    if (x.fix) console.log(`    mistake to fix: ${x.fix[learning]}`);
    if (x.also[learning].length) console.log(`    also correct:   ${x.also[learning].join(' / ')}`);
    if (x.tip) console.log(`    tip:            ${x.tip[learning]}`);
  }
  console.log(`  question: ${body.question}`);
});
console.log(`\n${answers.length - failed} of ${answers.length} worked.`);
process.exitCode = failed ? 1 : 0;
