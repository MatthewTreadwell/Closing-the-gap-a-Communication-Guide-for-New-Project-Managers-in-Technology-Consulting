/* PM Communication Handbook: practice site engine. No dependencies. */
(function () {
  'use strict';
  const D = window.PMH;
  const KEY = 'pmh-practice-v1';
  const INTERVALS = [0, 1, 3, 7, 14, 30]; // days per Leitner box

  /* ---------- state ---------- */
  let state = loadState();
  function loadState() {
    const blank = { done: {}, cards: {}, answers: {} };
    try {
      const s = JSON.parse(localStorage.getItem(KEY));
      if (s && typeof s === 'object') return Object.assign(blank, s);
    } catch (e) { /* storage unavailable */ }
    return blank;
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* ignore */ } }

  /* ---------- helpers ---------- */
  function h(tag, attrs, ...kids) {
    const el = document.createElement(tag);
    if (attrs) for (const [k, v] of Object.entries(attrs)) {
      if (v == null || v === false) continue;
      if (k === 'class') el.className = v;
      else if (k === 'html') el.innerHTML = v;
      else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
      else el.setAttribute(k, v === true ? '' : v);
    }
    for (const c of kids.flat()) {
      if (c == null || c === false) continue;
      el.append(c.nodeType ? c : document.createTextNode(c));
    }
    return el;
  }
  const $ = (sel, root) => (root || document).querySelector(sel);
  const shuffle = (arr) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const secById = (id) => D.sections.find((s) => s.id === id);
  const sectionDone = (s) => s.exercises.filter((e) => state.done[e.id]).length;
  const live = (cls) => h('div', { class: 'feedback ' + (cls || ''), 'aria-live': 'polite' });

  /* ---------- router ---------- */
  const app = $('#app');
  window.addEventListener('hashchange', route);
  document.addEventListener('DOMContentLoaded', () => { buildNav(); route(); });

  function buildNav() {
    const nav = $('#nav');
    nav.innerHTML = '';
    nav.append(h('a', { href: '#/', 'data-r': '' }, 'Home'));
    D.sections.forEach((s) => nav.append(h('a', { href: '#/' + s.id, 'data-r': s.id, style: '--accent:' + s.accent }, s.num)));
    nav.append(h('a', { href: '#/review', 'data-r': 'review' }, 'Review', h('span', { class: 'badge', id: 'due-badge' })));
    updateDueBadge();
  }
  function setActive(r) {
    document.querySelectorAll('#nav a').forEach((a) => a.classList.toggle('active', a.dataset.r === r));
  }
  function route() {
    const parts = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
    const r = parts[0] || '';
    app.innerHTML = '';
    window.scrollTo(0, 0);
    setActive(r);
    document.title = 'PM Communication Practice';
    if (r === 'review') renderReview(parts[1]);
    else if (secById(r)) renderSection(secById(r));
    else renderHome();
    app.focus({ preventScroll: true });
    updateDueBadge();
  }

  /* ---------- home ---------- */
  function renderHome() {
    const total = D.sections.reduce((n, s) => n + s.exercises.length, 0);
    const done = D.sections.reduce((n, s) => n + sectionDone(s), 0);
    app.append(
      h('section', { class: 'hero' },
        h('p', { class: 'eyebrow' }, 'Companion to the handbook'),
        h('h1', null, 'Closing the Gap: practice for new technology project managers'),
        h('p', { class: 'lede' }, 'Reading about communication is not the same as being able to do it. Each section of the handbook has a short set of exercises that make you ', h('b', null, 'predict'), ', ', h('b', null, 'practice'), ' and ', h('b', null, 'recall'), ' the ideas, then a review deck that brings them back just before you would forget them.'),
        h('div', { class: 'hero-stats' }, h('span', null, done + ' of ' + total + ' exercises done'), h('span', null, dueCount() + ' review cards due'))
      ),
      h('div', { class: 'grid' }, D.sections.map((s) => sectionCard(s))),
      h('section', { class: 'panel' },
        h('h2', null, 'How to get the most out of this'),
        h('ol', { class: 'tips' },
          h('li', null, h('b', null, 'Commit before you check. '), 'Every “Predict” and “Recall” step asks you to write an answer first. A wrong guess still helps.'),
          h('li', null, h('b', null, 'Do one section at a time, then come back tomorrow. '), 'Spacing sessions out beats cramming. Your review deck schedules this for you.'),
          h('li', null, h('b', null, 'Mixed review. '), 'The review deck shuffles cards across all four sections, which trains you to pick the right idea for a situation.'),
          h('li', null, h('b', null, 'Argue with the models. '), 'Model answers are starting points. If yours differs, can you justify it?')
        ),
        h('div', { class: 'row' },
          h('a', { class: 'btn primary', href: '#/review' }, 'Start today’s review (' + dueCount() + ' due)'),
          h('button', { class: 'btn ghost', onclick: resetAll }, 'Reset my progress'))
      )
    );
  }
  function sectionCard(s) {
    const n = s.exercises.length, d = sectionDone(s);
    return h('a', { class: 'scard', href: '#/' + s.id, style: '--accent:' + s.accent },
      h('div', { class: 'num' }, s.num),
      h('div', { class: 'stitle' }, s.title),
      h('div', { class: 'smeta' }, n + ' exercises · about ' + s.minutes + ' min'),
      h('div', { class: 'bar' }, h('span', { style: 'width:' + Math.round((d / n) * 100) + '%' })),
      h('div', { class: 'smeta' }, d + ' of ' + n + ' done'));
  }
  function resetAll() {
    if (!confirm('Clear all saved progress, answers and review schedule on this device?')) return;
    state = { done: {}, cards: {}, answers: {} };
    save(); route();
  }

  /* ---------- section page ---------- */
  function renderSection(s) {
    document.title = s.num + ' ' + s.short + ' · PM Communication Practice';
    const wrap = h('div', { class: 'section', style: '--accent:' + s.accent });
    const prog = h('div', { class: 'bar big' }, h('span'));
    const progText = h('span', { class: 'progtext' });
    const updateProg = () => {
      const d = sectionDone(s), n = s.exercises.length;
      prog.firstChild.style.width = Math.round((d / n) * 100) + '%';
      progText.textContent = d + ' of ' + n + ' done';
      const fin = $('#finish');
      if (fin) fin.hidden = d < n;
    };
    wrap.append(
      h('a', { class: 'back', href: '#/' }, '← All sections'),
      h('p', { class: 'eyebrow' }, 'Section ' + s.num),
      h('h1', null, s.title),
      h('div', { class: 'idea' }, h('b', null, 'The idea. '), s.idea),
      h('div', { class: 'progress' }, prog, progText),
      h('p', { class: 'phases' }, 'Flow: ', h('span', { class: 'tag Predict' }, 'Predict'), ' → ', h('span', { class: 'tag Practice' }, 'Practice'), ' → ', h('span', { class: 'tag Recall' }, 'Recall'))
    );
    s.exercises.forEach((ex, i) => wrap.append(exerciseCard(s, ex, i, updateProg)));
    const idx = D.sections.indexOf(s), next = D.sections[idx + 1];
    wrap.append(h('div', { class: 'finish panel', id: 'finish', hidden: sectionDone(s) < s.exercises.length },
      h('h2', null, 'Section ' + s.num + ' complete'),
      h('p', null, 'Come back to this material tomorrow. The review deck will schedule it for you.'),
      h('div', { class: 'row' },
        h('a', { class: 'btn primary', href: '#/review/' + s.id }, 'Review ' + s.num + ' cards'),
        next ? h('a', { class: 'btn', href: '#/' + next.id }, 'Next: ' + next.num + ' ' + next.short + ' →') : h('a', { class: 'btn', href: '#/review' }, 'Mixed review of all sections'))));
    app.append(wrap);
    updateProg();
  }

  function exerciseCard(s, ex, i, onProgress) {
    const badge = h('span', { class: 'donebadge', 'aria-hidden': 'true' }, '✓');
    const card = h('article', { class: 'ex' + (state.done[ex.id] ? ' done' : ''), id: ex.id },
      h('header', null,
        h('span', { class: 'exnum' }, String(i + 1)),
        h('div', { class: 'exhead' },
          h('div', null, h('span', { class: 'tag ' + ex.phase }, ex.phase), h('span', { class: 'mins' }, '≈ ' + ex.minutes + ' min')),
          h('h2', null, ex.title)),
        badge));
    const body = h('div', { class: 'exbody' });
    const mount = () => {
      body.innerHTML = '';
      if (!RENDER[ex.type]) { body.append(h('p', null, 'Unknown exercise type.')); return; }
      RENDER[ex.type](ex, ctx, body);
    };
    const ctx = {
      complete(info) {
        state.done[ex.id] = info || true; save();
        card.classList.add('done'); onProgress(); updateDueBadge();
      },
      rerender: mount
    };
    if (ex.context) card.append(h('p', { class: 'context' }, ex.context));
    mount();
    card.append(body);
    if (ex.why) card.append(h('details', { class: 'why' }, h('summary', null, 'Why this exercise works'), h('p', null, ex.why)));
    return card;
  }

  /* ---------- exercise renderers ---------- */
  const RENDER = {};

  /* reveal: write first, then compare to a model */
  RENDER.reveal = (ex, ctx, body) => {
    const ta = h('textarea', { rows: 4, placeholder: 'Type your answer here. A guess is fine.', 'aria-label': 'Your answer' });
    ta.value = state.answers[ex.id] || '';
    ta.addEventListener('input', () => { state.answers[ex.id] = ta.value; save(); });
    const out = h('div', { class: 'reveal', hidden: true });
    const warn = live('warn');
    const btn = h('button', { class: 'btn primary', onclick() {
      if (!ta.value.trim()) { warn.textContent = 'Write something first, even a rough guess.'; return; }
      warn.textContent = ''; btn.disabled = true; ta.readOnly = true;
      out.hidden = false;
      const res = live('ok');
      out.append(h('div', { class: 'model' }, h('div', { class: 'label' }, 'Model answer'), h('div', { html: ex.model })),
        h('div', { class: 'selfrate' }, h('span', null, 'How close was your answer?'),
          ['Nailed it', 'Partly', 'Missed it'].map((t) => h('button', { class: 'btn small', onclick() {
            res.textContent = t === 'Missed it' ? 'Good: that gap is exactly what retrieval practice finds. The review deck will bring it back.' : 'Noted.';
            ctx.complete({ self: t });
          } }, t))),
        res);
    } }, 'Lock in my answer and compare');
    body.append(h('p', { class: 'prompt', html: ex.prompt }), ta, h('div', { class: 'row' }, btn), warn, out);
    if (state.done[ex.id] && ta.value.trim()) btn.click();
  };

  /* recalllist: free-recall a list, then self-check */
  RENDER.recalllist = (ex, ctx, body) => {
    const ta = h('textarea', { rows: 6, placeholder: 'One per line…', 'aria-label': 'Your list' });
    ta.value = state.answers[ex.id] || '';
    ta.addEventListener('input', () => { state.answers[ex.id] = ta.value; save(); });
    const out = h('div', { class: 'reveal', hidden: true });
    const warn = live('warn');
    const btn = h('button', { class: 'btn primary', onclick() {
      if (!ta.value.trim()) { warn.textContent = 'Try listing a few first, even if you are unsure.'; return; }
      warn.textContent = ''; btn.disabled = true; ta.readOnly = true; out.hidden = false;
      const score = h('div', { class: 'feedback ok' });
      const boxes = ex.items.map((t) => {
        const cb = h('input', { type: 'checkbox' });
        cb.addEventListener('change', () => {
          const n = out.querySelectorAll('input:checked').length;
          score.textContent = n + ' of ' + ex.items.length + ' recalled. Whatever you missed will be easier to remember because you just tried to retrieve it.';
          ctx.complete({ recalled: n });
        });
        return h('label', { class: 'check' }, cb, ' ' + t);
      });
      out.append(h('div', { class: 'label' }, 'Tick the ones you listed'), h('div', { class: 'checks' }, boxes), score, ex.note ? h('p', { class: 'note' }, ex.note) : null);
    } }, 'Check my list');
    body.append(h('p', { class: 'prompt', html: ex.prompt }), ta, h('div', { class: 'row' }, btn), warn, out);
  };

  /* quiz: single and multi-select questions with explanatory feedback */
  RENDER.quiz = (ex, ctx, body) => {
    let answered = 0, firstTry = 0;
    const summary = live('ok');
    const finishQ = (ok) => {
      answered++; if (ok) firstTry++;
      if (answered === ex.questions.length) {
        summary.textContent = 'First-try score: ' + firstTry + ' of ' + ex.questions.length + '.';
        ctx.complete({ score: firstTry, total: ex.questions.length });
      }
    };
    ex.questions.forEach((q, qi) => {
      const fb = live();
      const box = h('div', { class: 'q' }, h('p', { class: 'prompt', html: (ex.questions.length > 1 ? (qi + 1) + '. ' : '') + q.q }));
      if (q.multi) {
        const rows = q.options.map((o) => {
          const cb = h('input', { type: 'checkbox' });
          return { o, cb, row: h('label', { class: 'opt' }, cb, h('span', { html: o.t }), h('span', { class: 'why', hidden: true })) };
        });
        const btn = h('button', { class: 'btn primary', onclick() {
          btn.disabled = true; let right = true;
          rows.forEach(({ o, cb, row }) => {
            cb.disabled = true;
            const good = cb.checked === o.ok;
            if (!good) right = false;
            if (o.ok) row.classList.add('correct'); else if (cb.checked) row.classList.add('wrong');
            const w = row.querySelector('.why'); w.hidden = false;
            w.textContent = (o.ok ? (cb.checked ? '✓ ' : 'Missed: ') : (cb.checked ? '✗ ' : '')) + o.why;
          });
          fb.className = 'feedback ' + (right ? 'ok' : 'warn');
          fb.textContent = right ? 'All correct.' : 'Not quite. The explanations show which to keep or drop.';
          finishQ(right);
        } }, 'Check');
        box.append(h('p', { class: 'hint' }, 'Select all that apply.'), ...rows.map((r) => r.row), h('div', { class: 'row' }, btn), fb);
      } else {
        const opts = q.options.map((o) => h('button', { class: 'opt', type: 'button', onclick() {
          opts.forEach((b, i) => {
            b.disabled = true;
            const oo = q.options[i];
            if (oo.ok) b.classList.add('correct');
            else if (b === this) b.classList.add('wrong');
            if (oo.ok || b === this) { const w = h('span', { class: 'why' }, (oo.ok ? '✓ ' : '✗ ') + oo.why); b.append(w); }
          });
          fb.className = 'feedback ' + (o.ok ? 'ok' : 'warn');
          fb.textContent = o.ok ? 'Correct.' : 'Not this one. See the highlighted answer.';
          finishQ(o.ok);
        } }, h('span', { html: o.t })));
        box.append(...opts, fb);
      }
      body.append(box);
    });
    body.append(summary);
  };

  /* sort: assign each item to a bucket */
  RENDER.sort = (ex, ctx, body) => {
    const picks = {};
    const items = shuffle(ex.items);
    const legend = h('div', { class: 'legend' }, ex.buckets.filter((b) => b.desc).map((b) => h('div', null, h('b', null, b.label), ' – ' + b.desc)));
    const rows = items.map((it) => {
      const btns = ex.buckets.map((b) => h('button', { type: 'button', class: 'chip', onclick() {
        if (row.dataset.locked) return;
        picks[it.t] = b.id;
        btns.forEach((x) => x.classList.toggle('sel', x === this));
        check.disabled = Object.keys(picks).length < items.length;
      } }, b.short || b.label));
      const row = h('div', { class: 'srow' }, h('div', { class: 'stext', html: it.t }), h('div', { class: 'chips' }, btns), h('div', { class: 'why', hidden: true }));
      return row;
    });
    const fb = live();
    const check = h('button', { class: 'btn primary', disabled: true, onclick() {
      let n = 0;
      rows.forEach((row, i) => {
        const it = items[i], ok = picks[it.t] === it.to;
        if (ok) n++;
        row.dataset.locked = '1';
        row.classList.add(ok ? 'correct' : 'wrong');
        const w = row.querySelector('.why'); w.hidden = false;
        const correctLabel = ex.buckets.find((b) => b.id === it.to).label;
        w.textContent = (ok ? '✓ ' : '✗ Should be “' + correctLabel + '”. ') + it.why;
        row.querySelectorAll('.chip').forEach((c) => (c.disabled = true));
      });
      check.disabled = true;
      fb.className = 'feedback ' + (n === items.length ? 'ok' : 'warn');
      fb.textContent = n + ' of ' + items.length + ' correct.' + (n < items.length ? ' Read the notes on the ones you missed, then try the exercise again after a break.' : '');
      ctx.complete({ score: n, total: items.length });
    } }, 'Check my answers');
    const retry = h('button', { class: 'btn ghost', onclick() { ctx.rerender(); } }, 'Try again');
    body.append(h('p', { class: 'prompt', html: ex.prompt }), legend.children.length ? legend : null, ...rows, h('div', { class: 'row' }, check, retry), fb);
  };

  /* order: arrange steps */
  RENDER.order = (ex, ctx, body) => {
    let cur = shuffle(ex.items);
    if (cur.every((it, i) => it === ex.items[i])) cur.reverse();
    const list = h('ol', { class: 'olist' });
    const fb = live();
    let locked = false;
    const draw = () => {
      list.innerHTML = '';
      cur.forEach((it, i) => {
        const up = h('button', { class: 'btn small', 'aria-label': 'Move up', disabled: locked || i === 0, onclick() { [cur[i - 1], cur[i]] = [cur[i], cur[i - 1]]; draw(); } }, '↑');
        const dn = h('button', { class: 'btn small', 'aria-label': 'Move down', disabled: locked || i === cur.length - 1, onclick() { [cur[i + 1], cur[i]] = [cur[i], cur[i + 1]]; draw(); } }, '↓');
        const right = locked && it === ex.items[i];
        const li = h('li', { class: locked ? (right ? 'correct' : 'wrong') : '' }, h('span', { class: 'otext', html: it.t }), h('span', { class: 'ctrl' }, up, dn));
        if (locked) li.append(h('div', { class: 'why' }, (right ? '✓ ' : '') + it.why));
        list.append(li);
      });
    };
    draw();
    const check = h('button', { class: 'btn primary', onclick() {
      locked = true; check.disabled = true;
      const n = cur.filter((it, i) => it === ex.items[i]).length;
      if (n < cur.length) {
        cur = ex.items.slice();
        fb.className = 'feedback warn';
        fb.textContent = 'Not the recommended order. Here it is, with the reasoning for each step.';
      } else { fb.className = 'feedback ok'; fb.textContent = 'Correct order.'; }
      draw(); ctx.complete({ score: n, total: cur.length });
    } }, 'Check order');
    body.append(h('p', { class: 'prompt', html: ex.prompt }), list, h('div', { class: 'row' }, check), fb);
  };

  /* table: build a communication chart, compare to model */
  RENDER.table = (ex, ctx, body) => {
    const sel = (opts, ph) => { const s = h('select', null, h('option', { value: '' }, ph), opts.map((o, i) => h('option', { value: i }, o))); return s; };
    const rows = ex.rows.map((r) => ({
      r, p: sel(ex.options.priority, 'Priority…'), m: sel(ex.options.method, 'Method…'), f: sel(ex.options.freq, 'Frequency…'), res: h('div', { class: 'why', hidden: true })
    }));
    const fb = live();
    const btn = h('button', { class: 'btn primary', onclick() {
      if (rows.some((x) => !x.p.value || !x.m.value || !x.f.value)) { fb.className = 'feedback warn'; fb.textContent = 'Fill in every cell before comparing.'; return; }
      let match = 0, cells = 0;
      rows.forEach((x) => {
        const mp = ex.options.priority.indexOf(x.r.model.priority);
        const checks = [
          [x.p, +x.p.value === mp, ex.options.priority[mp]],
          [x.m, +x.m.value === x.r.model.method, ex.options.method[x.r.model.method]],
          [x.f, +x.f.value === x.r.model.freq, ex.options.freq[x.r.model.freq]]
        ];
        const diffs = [];
        checks.forEach(([el, ok, model]) => { cells++; if (ok) match++; else diffs.push(model); el.classList.add(ok ? 'correct' : 'wrong'); el.disabled = true; });
        x.res.hidden = false;
        x.res.textContent = diffs.length ? 'Model answer differs on: ' + diffs.join(' · ') : '✓ Matches the model on all three.';
      });
      btn.disabled = true;
      fb.className = 'feedback ok';
      fb.textContent = match + ' of ' + cells + ' cells match. ' + ex.note;
      ctx.complete({ score: match, total: cells });
    } }, 'Compare with the model');
    const table = h('div', { class: 'tablewrap' }, h('table', null,
      h('thead', null, h('tr', null, ['Stakeholder', 'Priority', 'Method', 'Frequency'].map((t) => h('th', null, t)))),
      h('tbody', null, rows.map((x) => h('tr', null,
        h('th', { scope: 'row' }, x.r.name), h('td', null, x.p), h('td', null, x.m), h('td', null, x.f, x.res))))));
    body.append(h('p', { class: 'prompt', html: ex.prompt }), table, h('div', { class: 'row' }, btn), fb);
  };

  /* calc: 3-View scoring lab */
  RENDER.calc = (ex, ctx, body) => {
    const v = Object.assign({}, ex.start);
    const challenge = ex.mode === 'challenge';
    const out = h('div', { class: 'calcout' });
    const verdict = h('div', { class: 'verdict' });
    const meter = h('div', { class: 'meter' }, h('span', { class: 'fill' }), h('i', { class: 'mid', title: '50 = meets expectations' }));
    const fb = live();
    const defs = [
      { k: 'e', wk: 'we', name: 'Evidence', q: 'Better than the old system?' },
      { k: 'x', wk: 'wx', name: 'Expectations', q: 'Met predefined expectations?' },
      { k: 'v', wk: 'wv', name: 'Evaluation', q: 'Honest performance, after team discussion?' }
    ];
    const compute = () => {
      const wsum = v.we + v.wx + v.wv;
      const avg = wsum ? (v.e * v.we + v.x * v.wx + v.v * v.wv) / wsum : 0;
      return { wsum, avg };
    };
    const refresh = () => {
      const { wsum, avg } = compute();
      meter.firstChild.style.width = avg + '%';
      out.textContent = wsum ? 'Weighted average: ' + avg.toFixed(1) : 'Set at least one weight above 0.';
      const met = wsum && avg >= 50;
      verdict.className = 'verdict ' + (wsum ? (met ? 'met' : 'notmet') : '');
      verdict.textContent = wsum ? (met ? 'Metric met (50 or more)' : 'Metric not met (under 50)') : '';
      defs.forEach((d) => { readouts[d.k].v.textContent = v[d.k]; readouts[d.k].w.textContent = v[d.wk]; });
    };
    const readouts = {};
    defs.forEach((d) => { readouts[d.k] = { v: h('b'), w: h('b') }; });
    const slider = (id, key, min, max, label) => h('input', { type: 'range', min, max, step: 1, value: v[key], 'aria-label': label, disabled: challenge && key.length === 1,
      oninput() { v[key] = +this.value; refresh(); } });
    const grid = h('div', { class: 'cgrid' }, defs.map((d) => h('div', { class: 'crow' },
      h('div', { class: 'cname' }, h('b', null, d.name), h('small', null, d.q)),
      h('label', null, h('span', null, 'Score ', readouts[d.k].v), slider(ex.id, d.k, 0, 100, d.name + ' score')),
      h('label', null, h('span', null, 'Weight ', readouts[d.k].w), slider(ex.id, d.wk, 0, 5, d.name + ' weight')))));
    body.append(h('p', { class: 'prompt', html: ex.prompt }), grid, h('div', { class: 'calcres' }, out, meter, verdict));
    if (challenge) {
      const btn = h('button', { class: 'btn primary', onclick() {
        const { wsum, avg } = compute();
        const met = wsum && avg >= 50;
        const exact = v.we === ex.answer.we && v.wx === ex.answer.wx && v.wv === ex.answer.wv;
        if (!met) { fb.className = 'feedback warn'; fb.textContent = 'Not met yet (' + avg.toFixed(1) + '). Adjust the weights and try again.'; return; }
        fb.className = 'feedback ok';
        fb.innerHTML = (exact ? 'That is the smallest nudge that works. ' : 'Met, but see whether a smaller change to the weights would do it. ') + ex.debrief;
        ctx.complete({ exact });
      } }, 'Submit my weights');
      body.append(h('div', { class: 'row' }, btn), fb);
    } else {
      body.append(h('div', { class: 'exper' }, h('b', null, 'Try these experiments'), h('ol', null, ex.experiments.map((t) => h('li', null, t)))));
      const btn = h('button', { class: 'btn primary', onclick() {
        btn.disabled = true; fb.className = 'feedback ok'; fb.innerHTML = '<b>Takeaway.</b> ' + ex.takeaway; ctx.complete({ explored: true });
      } }, 'I’ve explored it. Show the takeaway');
      body.append(h('div', { class: 'row' }, btn), fb);
    }
    refresh();
  };

  /* rate: green / yellow / red status ratings */
  RENDER.rate = (ex, ctx, body) => {
    let answered = 0, right = 0;
    const summary = live('ok');
    body.append(h('p', { class: 'prompt', html: ex.prompt }));
    ex.scenarios.forEach((sc, i) => {
      const fb = live();
      const btns = ['green', 'yellow', 'red'].map((c) => h('button', { class: 'rbtn ' + c, type: 'button', onclick() {
        btns.forEach((b) => (b.disabled = true));
        const ok = c === sc.ans; if (ok) right++; answered++;
        this.classList.add(ok ? 'picked-ok' : 'picked-bad');
        btns.find((b) => b.dataset.c === sc.ans).classList.add('picked-ok');
        fb.className = 'feedback ' + (ok ? 'ok' : 'warn');
        fb.textContent = (ok ? '✓ ' : '✗ Better answer: ' + sc.ans + '. ') + sc.why;
        if (answered === ex.scenarios.length) { summary.textContent = right + ' of ' + answered + ' rated honestly.'; ctx.complete({ score: right, total: answered }); }
      }, 'data-c': c }, c[0].toUpperCase() + c.slice(1)));
      body.append(h('div', { class: 'q' }, h('p', { html: (i + 1) + '. ' + sc.text }), h('div', { class: 'row' }, btns), fb));
    });
    body.append(summary);
  };

  /* ---------- review deck (Leitner spacing) ---------- */
  function cardState(id) { return state.cards[id] || { box: 0, due: 0 }; }
  function dueCards(filter) {
    const now = Date.now();
    return D.cards.filter((c) => (!filter || c.s === filter) && cardState(c.id).due <= now);
  }
  function dueCount() { return dueCards().length; }
  function updateDueBadge() {
    const b = $('#due-badge'); if (!b) return;
    const n = dueCount(); b.textContent = n ? n : ''; b.hidden = !n;
  }

  function renderReview(filter) {
    if (filter && !secById(filter)) filter = null;
    document.title = 'Review · PM Communication Practice';
    const wrap = h('div', { class: 'section review' });
    const chips = h('div', { class: 'chips filter' },
      h('a', { class: 'chip' + (!filter ? ' sel' : ''), href: '#/review' }, 'All sections (mixed)'),
      D.sections.map((s) => h('a', { class: 'chip' + (filter === s.id ? ' sel' : ''), href: '#/review/' + s.id }, s.num + ' ' + s.short)));
    wrap.append(h('p', { class: 'eyebrow' }, 'Spaced review'), h('h1', null, 'Review deck'),
      h('p', { class: 'lede' }, 'Read the question, say or write your answer, then flip the card. Be honest. Cards you miss come back sooner, cards you know return after longer gaps.'), chips);
    const stage = h('div', { class: 'stage' });
    wrap.append(stage);
    app.append(wrap);

    let queue = shuffle(dueCards(filter));
    const total = queue.length;
    let seen = 0;
    const next = () => {
      stage.innerHTML = '';
      if (!queue.length) { return finishScreen(); }
      const c = queue[0];
      const sec = secById(c.s);
      const ans = h('div', { class: 'cardback', hidden: true }, h('div', { class: 'label' }, 'Answer'), h('p', null, c.a));
      const rate = h('div', { class: 'row rate', hidden: true },
        h('button', { class: 'btn danger', onclick: () => grade(c, 0) }, 'Missed it'),
        h('button', { class: 'btn', onclick: () => grade(c, 1) }, 'Got it, with effort'),
        h('button', { class: 'btn primary', onclick: () => grade(c, 2) }, 'Easy'));
      const show = h('button', { class: 'btn primary', onclick() { ans.hidden = false; rate.hidden = false; show.hidden = true; } }, 'Show answer');
      stage.append(
        h('div', { class: 'cardcount' }, 'Card ' + (seen + 1) + ' · ' + queue.length + ' left in this session'),
        h('div', { class: 'flash', style: '--accent:' + sec.accent },
          h('div', { class: 'ftag' }, sec.num + ' ' + sec.short),
          h('p', { class: 'fq' }, c.q), ans),
        h('div', { class: 'row' }, show), rate);
    };
    const grade = (c, g) => {
      const st = cardState(c.id);
      queue.shift(); seen++;
      if (g === 0) {
        state.cards[c.id] = { box: 0, due: Date.now() };
        queue.push(c); // see it again this session
      } else {
        const box = Math.min(INTERVALS.length - 1, st.box + g);
        state.cards[c.id] = { box, due: Date.now() + INTERVALS[box] * 864e5 };
      }
      save(); updateDueBadge(); next();
    };
    const finishScreen = () => {
      stage.innerHTML = '';
      const upcoming = D.cards.filter((c) => (!filter || c.s === filter) && cardState(c.id).due > Date.now()).sort((a, b) => cardState(a.id).due - cardState(b.id).due)[0];
      stage.append(h('div', { class: 'panel' },
        h('h2', null, total ? 'Session done' : 'Nothing due right now'),
        h('p', null, total
          ? 'You worked through ' + total + ' card' + (total === 1 ? '' : 's') + '. Come back tomorrow: spacing your review is what makes it stick.'
          : 'All caught up' + (upcoming ? '. Your next card is due ' + whenText(cardState(upcoming.id).due) + '.' : '.')),
        h('div', { class: 'row' },
          h('button', { class: 'btn', onclick() { queue = shuffle(D.cards.filter((c) => !filter || c.s === filter)); seen = 0; next(); } }, 'Practice all cards anyway'),
          h('a', { class: 'btn primary', href: '#/' }, 'Back to sections'))));
    };
    next();
  }
  function whenText(ts) {
    const mins = Math.round((ts - Date.now()) / 60000);
    if (mins < 60) return 'in under an hour';
    if (mins < 1440) return 'in about ' + Math.round(mins / 60) + ' hours';
    return 'in about ' + Math.round(mins / 1440) + ' day(s)';
  }
})();
