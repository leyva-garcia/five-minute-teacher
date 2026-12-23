'use strict';

/* ---------- Words on screen, in the student's own language ---------- */
const WORDS = {
  es: {
    tagline: 'Practica con IA. Un profesor de verdad te corrige.',
    want: 'Quiero practicar', en: 'Inglés', es: 'Español', name: 'Tu nombre', level: 'Tu nivel',
    beginner: 'Principiante', intermediate: 'Intermedio', advanced: 'Avanzado',
    topic: '¿De qué te gusta hablar?', topicHint: 'Mi trabajo, fútbol, viajes', open: 'Abrir mi cuaderno',
    hello: n => `Hola, ${n}`, intro: 'Cinco ejercicios en cinco minutos. Después le mandas tus dudas a tu profesor.',
    start: 'Empezar mis cinco minutos', preparing: 'Preparando tus ejercicios…',
    again: 'Para repasar', againHint: 'Estos vuelven en tu próxima práctica hasta que te salgan bien.',
    askTitle: t => `Pregúntale a ${t || 'tu profesor'}`, askHint: '¿Qué te confunde?',
    codeTitle: 'Código de clase', codeText: 'Tu profesor te lo da. Activa ejercicios sobre tu tema y correcciones con IA. Tus respuestas se envían a OpenAI para corregirlas.',
    codeSave: 'Activar', codeOn: 'Los ejercicios con IA están activos.', codeBad: 'Ese código no es correcto. Pídeselo a tu profesor.',
    edit: 'Cambiar mis datos', install: 'Instalar en el teléfono', ios: 'Para instalarla: toca Compartir y luego "Agregar a inicio".',
    of: (a, b) => `${a} de ${b}`, stop: 'Terminar',
    fix: 'Corrige el error', say: 'Dilo en inglés', openQ: 'Responde con una o dos frases',
    answer: 'Tu respuesta', speak: 'Hablar', listening: 'Escuchando…', noMic: 'No se pudo usar el micrófono. Escribe tu respuesta.',
    check: 'Corregir', checking: 'Corrigiendo…', skip: 'No lo sé', next: 'Siguiente', finish: 'Ver mis cinco minutos',
    good: 'Muy bien', almost: 'Casi', compare: 'Compara con esta versión', saved: 'Guardado para tu profesor',
    accent: 'Bien. Fíjate solo en los acentos.', other: 'Puede haber otras formas correctas. Si dudas, pregúntale a tu profesor.',
    savedText: 'Al terminar se lo puedes mandar.', listen: 'Escuchar', timeUp: 'Se acabó el tiempo. Termina esta y listo.',
    done: 'Listo por hoy', score: (a, b) => `${a} de ${b} bien.`, doneText: 'Ahora mándaselo a tu profesor. Agrega una pregunta si quieres.',
    question: 'Tu pregunta', whatsapp: 'Mandar por WhatsApp', share: 'Mandar a mi profesor', copied: 'Copiado. Pégalo en un mensaje a tu profesor.',
    home: 'Volver a mi cuaderno', fallback: 'La IA no respondió. Usamos los ejercicios de la app.',
    mName: 'Nombre', mPractice: 'Practica', mLevel: 'nivel', mQuestion: 'Pregunta', mWrote: 'Escribí', mCorrect: 'Corrección', mAnswer: 'Mi respuesta', skipped: '(no lo sabía)',
  },
  en: {
    tagline: 'Practice with AI. Get coached by a real teacher.',
    want: 'I want to practice', en: 'English', es: 'Spanish', name: 'Your name', level: 'Your level',
    beginner: 'Beginner', intermediate: 'Intermediate', advanced: 'Advanced',
    topic: 'What do you like talking about?', topicHint: 'My job, football, travel', open: 'Open my notebook',
    hello: n => `Hi, ${n}`, intro: 'Five exercises in five minutes. Then you send your doubts to your teacher.',
    start: 'Start my five minutes', preparing: 'Preparing your exercises…',
    again: 'To practice again', againHint: 'These come back in your next practice until you get them right.',
    askTitle: t => `Ask ${t || 'your teacher'}`, askHint: 'What confuses you?',
    codeTitle: 'Class code', codeText: 'Your teacher gives you this. It turns on exercises about your topic and AI corrections. Your answers are sent to OpenAI to be corrected.',
    codeSave: 'Turn on', codeOn: 'AI exercises are on.', codeBad: 'That code is not right. Ask your teacher for it.',
    edit: 'Change my details', install: 'Install on this phone', ios: 'To install: tap Share, then "Add to Home Screen".',
    of: (a, b) => `${a} of ${b}`, stop: 'Finish',
    fix: 'Fix the mistake', say: 'Say it in Spanish', openQ: 'Answer in a sentence or two',
    answer: 'Your answer', speak: 'Speak', listening: 'Listening…', noMic: 'The microphone did not work. Type your answer.',
    check: 'Check', checking: 'Checking…', skip: "I don't know", next: 'Next', finish: 'See my five minutes',
    good: 'Very good', almost: 'Almost', compare: 'Compare with this version', saved: 'Saved for your teacher',
    accent: 'Right. Just watch the accents.', other: 'Other versions can be right too. If in doubt, ask your teacher.',
    savedText: 'You can send it when you finish.', listen: 'Listen', timeUp: "Time's up. Finish this one and you're done.",
    done: 'Done for today', score: (a, b) => `${a} of ${b} right.`, doneText: 'Now send it to your teacher. Add a question if you like.',
    question: 'Your question', whatsapp: 'Send on WhatsApp', share: 'Send to my teacher', copied: 'Copied. Paste it in a message to your teacher.',
    home: 'Back to my notebook', fallback: 'The AI did not answer. Using the exercises in the app.',
    mName: 'Name', mPractice: 'Practicing', mLevel: 'level', mQuestion: 'Question', mWrote: 'I wrote', mCorrect: 'Correction', mAnswer: 'My answer', skipped: "(I didn't know)",
  },
};

/* ---------- What the phone remembers ---------- */
const store = {
  get(key, fallback) { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } },
  set(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* storage is off */ } },
};
let me = store.get('me', null);          // { name, learning, level, topic }
let again = store.get('again', []);      // exercises to repeat, each with .mine and .learning
let code = store.get('code', '');
let config = { ai: false, whatsapp: '', teacher: '' };
let session = null;
let ticker = null;
let installEvent = null;

const app = document.getElementById('app');
const $ = sel => app.querySelector(sel);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const w = () => WORDS[(me?.learning || 'en') === 'es' ? 'en' : 'es'];
const aiOn = () => config.ai && Boolean(code);

function show(html, cover = false) {
  clearInterval(ticker);
  window.speechSynthesis?.cancel();
  document.body.classList.toggle('cover', cover);
  document.documentElement.lang = w() === WORDS.es ? 'es' : 'en';
  app.innerHTML = html;
  window.scrollTo(0, 0);
  const title = $('h1');
  if (title) { title.tabIndex = -1; title.focus({ preventScroll: true }); }
}

function toast(message) {
  const t = document.getElementById('toast');
  t.textContent = message;
  t.classList.add('show');
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => t.classList.remove('show'), 3500);
}

async function api(body) {
  const res = await fetch('/api/coach', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ code, learning: me.learning, level: me.level, ...body }),
  });
  if (!res.ok) throw Object.assign(new Error('api'), { status: res.status });
  return res.json();
}

/* ---------- Comparing sentences ---------- */
const noAccents = s => s.normalize('NFD').replace(/[\u0300-\u0302\u0304-\u036f]/g, '').normalize('NFC'); // keeps ñ
const bare = s => s.toLowerCase().replace(/[’‘`]/g, "'").replace(/[^\p{L}\p{N}' ]/gu, ' ').replace(/\s+/g, ' ').trim();
const same = s => bare(s)
  .replace(/\bcan't\b|\bcannot\b/g, 'can not').replace(/\bwon't\b/g, 'will not').replace(/n't\b/g, ' not')
  .replace(/'m\b/g, ' am').replace(/'re\b/g, ' are').replace(/'ve\b/g, ' have').replace(/'ll\b/g, ' will');

// Word by word: what stays, what goes, what is missing
function diff(mine, right) {
  const a = mine.trim().split(/\s+/), b = right.trim().split(/\s+/);
  const eq = (i, j) => bare(a[i]) === bare(b[j]);
  const t = Array.from({ length: a.length + 1 }, () => Array(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--)
    for (let j = b.length - 1; j >= 0; j--)
      t[i][j] = eq(i, j) ? t[i + 1][j + 1] + 1 : Math.max(t[i + 1][j], t[i][j + 1]);
  const out = [];
  let i = 0, j = 0;
  const change = () => {
    if (!out.length || out.at(-1).same) out.push({ del: [], ins: [] });
    return out.at(-1);
  };
  while (i < a.length || j < b.length) {
    if (i < a.length && j < b.length && eq(i, j)) { out.push({ same: a[i] }); i++; j++; }
    else if (j >= b.length || (i < a.length && t[i + 1][j] >= t[i][j + 1])) change().del.push(a[i++]);
    else change().ins.push(b[j++]);
  }
  return { parts: out, kept: t[0][0] / Math.max(a.length, b.length) };
}

const closest = (mine, answers) =>
  answers.reduce((best, x) => (diff(mine, x).kept > diff(mine, best).kept ? x : best), answers[0]);

// The student's sentence with the red pen on it
function markUp(mine, right) {
  const { parts, kept } = diff(mine, right);
  const tooLong = parts.some(p => p.ins && p.ins.join(' ').length > 22);
  if (kept < 0.4 || tooLong) return `<p class="paper">${esc(mine)}</p>`;
  return `<p class="paper marked" aria-hidden="true">${parts.map(p => {
    if (p.same) return esc(p.same);
    const ins = esc(p.ins.join(' '));
    const under = p.del.length ? `<del>${esc(p.del.join(' '))}</del>` : '<span class="caret">^</span>';
    return `<span class="fix"><span class="room">${ins}</span>${ins ? `<ins>${ins}</ins>` : ''}${under}</span>`;
  }).join(' ')}</p>`;
}

function checkHere(ex, mine) {
  if (ex.type === 'open') return { status: 'saved' };
  const hit = ex.answers.find(x => same(x) === same(mine));
  if (hit) return { status: 'right', right: hit, why: ex.why };
  const soft = ex.answers.find(x => noAccents(same(x)) === noAccents(same(mine)));
  if (soft) return { status: 'accent', right: soft, why: '' };
  return { status: 'compare', right: closest(mine, ex.answers), why: ex.why };
}

/* ---------- Cover ---------- */
function cover() {
  const v = me || { name: '', learning: 'en', level: 'beginner', topic: '' };
  const draw = v => {
    const t = WORDS[v.learning === 'es' ? 'en' : 'es'];
    const opt = (l, text) => `<label><input type="radio" name="learning" value="${l}" ${v.learning === l ? 'checked' : ''}><span>${text}</span></label>`;
    show(`
      <header class="brand"><h1>Five Minute Teacher</h1><p>${t.tagline}</p></header>
      <form class="label" autocomplete="off">
        <fieldset><legend>${t.want}</legend>
          <div class="pick">${opt('en', 'Inglés')}${opt('es', 'Spanish')}</div></fieldset>
        <label for="name">${t.name}</label>
        <input id="name" name="name" type="text" maxlength="40" required value="${esc(v.name)}">
        <label for="level">${t.level}</label>
        <select id="level" name="level">${['beginner', 'intermediate', 'advanced'].map(l =>
          `<option value="${l}" ${v.level === l ? 'selected' : ''}>${t[l]}</option>`).join('')}</select>
        <label for="topic">${t.topic}</label>
        <input id="topic" name="topic" type="text" maxlength="100" placeholder="${t.topicHint}" value="${esc(v.topic)}">
        <button class="btn yellow">${t.open}</button>
      </form>`, true);
    document.documentElement.lang = t === WORDS.es ? 'es' : 'en';
    const form = $('form');
    const read = () => Object.fromEntries(new FormData(form));
    form.querySelectorAll('[name=learning]').forEach(r => r.addEventListener('change', () => {
      const now = read();
      draw(now);
      $(`[value=${now.learning}]`).focus();
    }));
    form.addEventListener('submit', e => {
      e.preventDefault();
      const data = read();
      data.name = data.name.trim();
      if (!data.name) return $('#name').focus();
      me = data;
      store.set('me', me);
      home();
    });
  };
  draw(v);
}

/* ---------- Home ---------- */
const mistakes = () => again.filter(x => x.learning === me.learning);

function home() {
  const t = w(), list = mistakes();
  const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  const ios = /iphone|ipad/i.test(navigator.userAgent);
  show(`
    <h1>${esc(t.hello(me.name))}</h1>
    <p class="gap">${t.intro}</p>
    <button class="btn gap" id="start">${t.start}</button>
    ${list.length ? `<section><h2>${t.again}</h2><p class="soft">${t.againHint}</p>
      <ul class="lines gap">${list.slice(0, 5).map(x =>
        `<li>${x.mine ? `<s>${esc(x.mine)}</s>` : ''}<b>${esc(x.answers[0])}</b></li>`).join('')}</ul></section>` : ''}
    <section>
      <h2>${esc(t.askTitle(config.teacher))}</h2>
      <textarea class="paper short" id="question" maxlength="500" aria-label="${t.question}" placeholder="${t.askHint}"></textarea>
      <button class="btn plain gap" id="ask">${config.whatsapp ? t.whatsapp : t.share}</button>
    </section>
    ${config.ai ? `<section><h2>${t.codeTitle}</h2>${code ? `<p>${t.codeOn}</p>` : `
      <p class="soft">${t.codeText}</p>
      <form class="row gap" id="code"><input type="text" maxlength="60" autocapitalize="off" autocomplete="off" aria-label="${t.codeTitle}">
      <button class="link">${t.codeSave}</button></form>`}</section>` : ''}
    <section>
      ${standalone ? '' : installEvent ? `<button class="btn plain" id="install">${t.install}</button>` : ios ? `<p class="soft">${t.ios}</p>` : ''}
      <button class="link" id="edit">${t.edit}</button>
    </section>`);
  $('#start').onclick = startSession;
  $('#edit').onclick = cover;
  $('#ask').onclick = () => {
    const q = $('#question').value.trim();
    if (!q) return $('#question').focus();
    send(q, []);
  };
  if ($('#install')) $('#install').onclick = async () => { installEvent.prompt(); installEvent = null; home(); };
  if ($('#code')) $('#code').onsubmit = async e => {
    e.preventDefault();
    const typed = $('#code input').value.trim();
    if (!typed) return;
    try {
      await api({ action: 'code', code: typed });
      code = typed;
      store.set('code', code);
      home();
    } catch (err) { toast(err.status === 401 ? t.codeBad : t.fallback); }
  };
}

/* ---------- Five minutes ---------- */
const shuffle = a => a.map(x => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map(p => p[1]);

function builtIn() {
  const seen = store.get('seen', []);
  const all = EXERCISES[me.learning][me.level].map(([type, text, answers = [], why = '']) => ({ type, text, answers, why }));
  const take = (type, n) => {
    const pool = shuffle(all.filter(x => x.type === type));
    return pool.sort((a, b) => seen.lastIndexOf(a.text) - seen.lastIndexOf(b.text)).slice(0, n); // longest unseen first
  };
  const [f1, f2] = take('fix', 2), [s1, s2] = take('say', 2), [o] = take('open', 1);
  return [f1, s1, f2, s2, o];
}

async function startSession() {
  const t = w(), btn = $('#start');
  btn.disabled = true;
  btn.textContent = t.preparing;
  let list;
  if (aiOn()) {
    try {
      const weak = mistakes().map(x => `${x.mine || x.text} -> ${x.answers[0]}`);
      list = (await api({ action: 'session', topic: me.topic, weak })).exercises;
    } catch (err) { aiFailed(err); }
  }
  list ||= builtIn();
  const back = mistakes()[0];                 // one old mistake comes back first
  if (back) list = [back, ...list.filter(x => x.text !== back.text)].slice(0, 5);
  store.set('seen', [...store.get('seen', []), ...list.map(x => x.text)].slice(-60));
  session = { list, at: 0, results: [], ends: Date.now() + 5 * 60 * 1000, warned: false };
  exercise();
}

function aiFailed(err) {
  if (err.status === 401) { code = ''; store.set('code', ''); toast(w().codeBad); } else toast(w().fallback);
}

const clockBar = () => `
  <div class="row between"><span>${w().of(session.at + 1, session.list.length)}</span><span class="time"></span>
  <button class="link" id="stop">${w().stop}</button></div>
  <div class="clock" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>`;

function runClock() {
  $('#stop').onclick = summary;
  const draw = () => {
    const left = Math.max(0, session.ends - Date.now()), s = Math.ceil(left / 1000);
    $('.time').textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
    app.querySelectorAll('.clock i').forEach((bar, i) =>
      bar.style.setProperty('--left', Math.min(1, Math.max(0, left / 60000 - i))));
    if (!left && !session.warned) { session.warned = true; toast(w().timeUp); }
  };
  draw();
  ticker = setInterval(draw, 500);
}

function exercise() {
  const t = w(), ex = session.list[session.at];
  const Speech = window.SpeechRecognition || window.webkitSpeechRecognition;
  show(`${clockBar()}
    <h1>${{ fix: t.fix, say: t.say, open: t.openQ }[ex.type]}</h1>
    <p class="source" lang="${ex.type === 'say' ? (me.learning === 'es' ? 'en' : 'es') : me.learning}">${esc(ex.text)}</p>
    <form>
      <textarea class="paper" lang="${me.learning}" maxlength="400" aria-label="${t.answer}" placeholder="${t.answer}"
        autocomplete="off" autocorrect="off" spellcheck="false"></textarea>
      <div class="row between">${Speech ? `<button type="button" class="link" id="mic">${t.speak}</button>` : '<span></span>'}
        ${ex.type === 'open' ? '' : `<button type="button" class="link" id="skip">${t.skip}</button>`}</div>
      <button class="btn gap" id="check">${t.check}</button>
    </form>`);
  runClock();
  const box = $('textarea');
  if (Speech) $('#mic').onclick = () => listen(Speech, box);
  if ($('#skip')) $('#skip').onclick = () => feedback(ex, '', { status: 'compare', right: ex.answers[0], why: ex.why });
  $('form').onsubmit = async e => {
    e.preventDefault();
    const mine = box.value.trim();
    if (!mine) return box.focus();
    let result = checkHere(ex, mine);
    // The AI is only asked when the built-in check cannot be sure
    if (aiOn() && ['compare', 'saved'].includes(result.status)) {
      const at = session;
      $('#check').disabled = true;
      $('#check').textContent = t.checking;
      try {
        const r = await api({ action: 'check', type: ex.type, prompt: ex.text, expected: ex.answers[0] || '', answer: mine });
        result = { status: r.correct ? 'right' : 'wrong', right: r.correct ? mine : r.corrected, why: r.why };
      } catch (err) { aiFailed(err); }
      if (session !== at || !box.isConnected) return; // the student finished early
    }
    feedback(ex, mine, result);
  };
}

function listen(Speech, box) {
  const t = w(), mic = $('#mic'), rec = new Speech();
  rec.lang = me.learning === 'es' ? 'es-UY' : 'en-US';
  mic.disabled = true;
  mic.textContent = t.listening;
  rec.onresult = e => { box.value = `${box.value} ${e.results[0][0].transcript}`.trim(); };
  rec.onerror = () => toast(t.noMic);
  rec.onend = () => { mic.disabled = false; mic.textContent = t.speak; };
  try { rec.start(); } catch { rec.onend(); toast(t.noMic); }
}

function say(text) {
  if (!window.speechSynthesis) return;
  const u = new SpeechSynthesisUtterance(text);
  u.lang = me.learning === 'es' ? 'es-MX' : 'en-US';
  u.rate = 0.9;
  speechSynthesis.cancel();
  speechSynthesis.speak(u);
}

/* ---------- Correction ---------- */
function feedback(ex, mine, r) {
  const t = w(), good = r.status === 'right' || r.status === 'accent';
  session.results.push({ ex, mine, ...r, good });

  if (r.status !== 'saved') {
    again = again.filter(x => !(x.text === ex.text && x.learning === me.learning));
    if (!good) {
      again.unshift(ex.type === 'open'
        ? { type: 'fix', text: mine, answers: [r.right], why: r.why, mine, learning: me.learning }
        : { type: ex.type, text: ex.text, answers: [...new Set([r.right, ...ex.answers])], why: r.why || ex.why, mine, learning: me.learning });
      again = again.slice(0, 20);
    }
    store.set('again', again);
  }

  const title = { right: t.good, accent: t.good, wrong: t.almost, compare: t.compare, saved: t.saved }[r.status];
  const last = session.at + 1 >= session.list.length || Date.now() >= session.ends;
  const paper = !mine ? '' : r.status === 'right' || r.status === 'saved' ? `<p class="paper">${esc(mine)}</p>` : markUp(mine, r.right);
  const note = { accent: t.accent, compare: mine ? t.other : '', saved: t.savedText }[r.status] || '';
  show(`${clockBar()}
    <div class="verdict">${good ? '<svg class="tick" viewBox="0 0 40 40" aria-hidden="true"><path d="M5 22l10 11L35 7"/></svg>' : ''}<h1>${title}</h1></div>
    <div class="gap" lang="${me.learning}">${paper}</div>
    ${r.right && r.status !== 'right' ? `<p class="right" lang="${me.learning}">${esc(r.right)}</p>` : ''}
    ${r.why ? `<p class="why">${esc(r.why)}</p>` : ''}
    ${note ? `<p class="why soft">${note}</p>` : ''}
    ${r.right && window.speechSynthesis ? `<button class="link" id="hear">${t.listen}</button>` : ''}
    <button class="btn gap" id="next">${last ? t.finish : t.next}</button>`);
  runClock();
  if ($('#hear')) $('#hear').onclick = () => say(r.right);
  $('#next').onclick = () => { if (last) summary(); else { session.at++; exercise(); } };
}

/* ---------- End, and over to the teacher ---------- */
function summary() {
  const t = w(), results = session.results;
  session = null;
  if (!results.length) return home();
  const marked = results.filter(r => r.status !== 'saved');
  show(`
    <h1>${t.done}</h1>
    <p class="gap">${marked.length ? `${t.score(marked.filter(r => r.good).length, marked.length)} ` : ''}${t.doneText}</p>
    <ul class="lines gap">${results.map(r => `<li lang="${me.learning}">${r.good || r.status === 'saved'
      ? esc(r.mine) : `${r.mine ? `<s>${esc(r.mine)}</s>` : ''}<b>${esc(r.right)}</b>`}</li>`).join('')}</ul>
    <section>
      <h2>${t.question}</h2>
      <textarea class="paper short" id="question" maxlength="500" aria-label="${t.question}" placeholder="${t.askHint}"></textarea>
      <button class="btn gap" id="send">${config.whatsapp ? t.whatsapp : t.share}</button>
      <button class="btn plain gap" id="home">${t.home}</button>
    </section>`);
  $('#send').onclick = () => send($('#question').value.trim(), results);
  $('#home').onclick = home;
}

function message(question, results) {
  const t = w();
  return [
    'Five Minute Teacher',
    `${t.mName}: ${me.name}`,
    `${t.mPractice}: ${t[me.learning]}, ${t.mLevel} ${t[me.level].toLowerCase()}`,
    ...(question ? ['', `${t.mQuestion}: ${question}`] : []),
    ...results.filter(r => !r.good).flatMap(r => r.status === 'saved'
      ? ['', r.ex.text, `${t.mAnswer}: ${r.mine}`]
      : ['', `${t.mWrote}: ${r.mine || t.skipped}`, `${t.mCorrect}: ${r.right}`]),
  ].join('\n');
}

async function send(question, results) {
  const text = message(question, results);
  if (config.whatsapp) {
    window.open(`https://wa.me/${config.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
    return;
  }
  try {
    if (navigator.share) return await navigator.share({ text });
    await navigator.clipboard.writeText(text);
    toast(w().copied);
  } catch { /* the student closed the share sheet */ }
}

/* ---------- Start ---------- */
window.addEventListener('beforeinstallprompt', e => {
  e.preventDefault();
  installEvent = e;
  if ($('#edit') && !$('#question').value) home();
});
if ('serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js').catch(() => {});

if (me) home(); else cover();
fetch('/api/coach').then(r => r.json()).then(c => {
  config = { ...config, ...c };
  if ($('#edit') && !$('#question').value) home();
}).catch(() => { /* offline: the built-in exercises still work */ });
