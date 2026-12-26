import { setup, drawLessons } from './starter.js';
import { PERSONAL_LEVELS } from './lesson.js';

/* ---------- Words on screen, in the student's own language ---------- */
const WORDS = {
  es: {
    tagline: 'Lecciones cortas. Un profesor de verdad te corrige.',
    want: 'Quiero practicar', en: 'Inglés', es: 'Español', name: 'Tu nombre', level: 'Tu nivel',
    absolute: 'Principiante absoluto', beginner: 'Principiante', intermediate: 'Intermedio', advanced: 'Avanzado',
    open: 'Abrir mi cuaderno', hello: n => `Hola, ${n}`,
    intro: 'Lecciones cortas de tu nivel. Después le mandas tus dudas a tu profesor.',
    introWords: 'Aprende pocas palabras a la vez, con dibujos y sonido.',
    askTitle: t => `Pregúntale a ${t || 'tu profesor'}`, askHint: '¿Qué te confunde?',
    aiNoteLesson: 'Solo se usa IA si tocas "Explicar" o creas una lección. Se envía esa frase o tus intereses a OpenAI, nunca tus respuestas.',
    aiNote: 'Solo se usa IA si tocas "Explicar". Se envía esa palabra o frase a OpenAI, nunca tus respuestas.',
    edit: 'Cambiar mis datos', install: 'Instalar en el teléfono', ios: 'Para instalarla: toca Compartir y luego "Agregar a inicio".',
    question: 'Tu pregunta', whatsapp: 'Mandar por WhatsApp', share: 'Mandar a mi profesor', copied: 'Copiado. Pégalo en un mensaje a tu profesor.',
    mName: 'Nombre', mPractice: 'Practica', mLevel: 'nivel', mQuestion: 'Pregunta', mWrote: 'Escribí', mCorrect: 'Versión de la app', mAnswer: 'Mi respuesta',
  },
  en: {
    tagline: 'Short lessons. Get coached by a real teacher.',
    want: 'I want to practice', en: 'English', es: 'Spanish', name: 'Your name', level: 'Your level',
    absolute: 'Absolute beginner', beginner: 'Beginner', intermediate: 'Intermediate', advanced: 'Advanced',
    open: 'Open my notebook', hello: n => `Hi, ${n}`,
    intro: 'Short lessons at your level. Then you send your doubts to your teacher.',
    introWords: 'Learn a few words at a time, with pictures and sound.',
    askTitle: t => `Ask ${t || 'your teacher'}`, askHint: 'What confuses you?',
    aiNoteLesson: 'AI is used only if you tap "Explain" or create a lesson. That phrase or your interests are sent to OpenAI, never your answers.',
    aiNote: 'AI is used only if you tap "Explain". That word or phrase is sent to OpenAI, never your answers.',
    edit: 'Change my details', install: 'Install on this phone', ios: 'To install: tap Share, then "Add to Home Screen".',
    question: 'Your question', whatsapp: 'Send on WhatsApp', share: 'Send to my teacher', copied: 'Copied. Paste it in a message to your teacher.',
    mName: 'Name', mPractice: 'Practicing', mLevel: 'level', mQuestion: 'Question', mWrote: 'I wrote', mCorrect: "The app's version", mAnswer: 'My answer',
  },
};

/* ---------- What the phone remembers ---------- */
const store = {
  get(key, fallback) { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } },
  set(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* storage is off */ } },
};
let me = store.get('me', null);          // { name, learning, level }
let config = { ai: false, whatsapp: '', teacher: '' };
let installEvent = null;

const app = document.getElementById('app');
const $ = sel => app.querySelector(sel);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const w = () => WORDS[(me?.learning || 'en') === 'es' ? 'en' : 'es'];
const aiOn = () => config.ai;

function show(html, cover = false) {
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
    body: JSON.stringify({ learning: me.learning, ...body }),
  });
  if (!res.ok) throw Object.assign(new Error('api'), { status: res.status });
  return res.json();
}

/* ---------- Cover ---------- */
function cover() {
  const v = me || { name: '', learning: 'en', level: 'absolute' };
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
        <select id="level" name="level">${['absolute', 'beginner', 'intermediate', 'advanced'].map(l =>
          `<option value="${l}" ${v.level === l ? 'selected' : ''}>${t[l]}</option>`).join('')}</select>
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
      me = { ...me, ...data };
      store.set('me', me);
      home();
    });
  };
  draw(v);
}

/* ---------- Home ---------- */
function home() {
  const t = w(), words = me.level === 'absolute';
  const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  const ios = /iphone|ipad/i.test(navigator.userAgent);
  show(`
    <h1>${esc(t.hello(me.name))}</h1>
    <p class="gap">${words ? t.introWords : t.intro}</p>
    <div id="lessons"></div>
    ${aiOn() ? `<p class="soft gap">${PERSONAL_LEVELS.includes(me.level) ? t.aiNoteLesson : t.aiNote}</p>` : ''}
    <section>
      <h2>${esc(t.askTitle(config.teacher))}</h2>
      <textarea class="paper short" id="question" maxlength="500" aria-label="${t.question}" placeholder="${t.askHint}"></textarea>
      <button class="btn plain gap" id="ask">${config.whatsapp ? t.whatsapp : t.share}</button>
    </section>
    <section>
      ${standalone ? '' : installEvent ? `<button class="btn plain" id="install">${t.install}</button>` : ios ? `<p class="soft">${t.ios}</p>` : ''}
      <button class="link" id="edit">${t.edit}</button>
    </section>`);
  drawLessons($('#lessons'), me.learning, me.level);
  $('#edit').onclick = cover;
  $('#ask').onclick = () => {
    const q = $('#question').value.trim();
    if (!q) return $('#question').focus();
    send(q);
  };
  if ($('#install')) $('#install').onclick = async () => { installEvent.prompt(); installEvent = null; home(); };
}

/* ---------- Over to the teacher ---------- */
// results: [{ mine, right }]. prompt: the question that the text answers, if any.
function message(question, results, prompt) {
  const t = w();
  return [
    'Five Minute Teacher',
    `${t.mName}: ${me.name}`,
    `${t.mPractice}: ${t[me.learning]}, ${t.mLevel} ${t[me.level].toLowerCase()}`,
    ...(!question ? [] : prompt ? ['', prompt, `${t.mAnswer}: ${question}`] : ['', `${t.mQuestion}: ${question}`]),
    ...results.flatMap(r => ['', `${t.mWrote}: ${r.mine}`, `${t.mCorrect}: ${r.right}`]),
  ].join('\n');
}

async function send(question, results = [], prompt = '') {
  const text = message(question, results, prompt);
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
// Only when the notebook is open, and nobody is writing in it or waiting for a lesson
const canRedraw = () => $('#edit') && !$('#question').value
  && !$('input:disabled') && !['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName);
window.addEventListener('beforeinstallprompt', e => {
  e.preventDefault();
  installEvent = e;
  if (canRedraw()) home();
});
if ('serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js').catch(() => {});

setup({
  app, show, home, store, toast, send,
  canExplain: aiOn,
  explain: async word => (await api({ action: 'explain', word })).text,
  makeLesson: request => api({ action: 'lesson', ...request }),
  interests: () => me?.topic, // students from the first version already told us
});
if (me) home(); else cover();
fetch('/api/coach').then(r => r.json()).then(c => {
  config = { ...config, ...c };
  if (canRedraw()) home();
}).catch(() => { /* offline: the lessons still work */ });
