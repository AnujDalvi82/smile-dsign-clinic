/* Single fixed WhatsApp button + on-demand FAQ assistant (opened from #openFaqBot).
   Rule-based: answers only from window.FAQS, never diagnoses, stores nothing. */
(() => {
  const WA_NUMBER = '917738713077';
  const WA_TEXT = "Hello, I have a question for Smile D'Sign Clinic.";
  const FAQS = window.FAQS || [];
  const esc = s => s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const icons = {
    wa: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.2-.3-.3-.6-.4zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    send: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6"/></svg>'
  };

  const root = document.createElement('div');
  root.className = 'fab-stack';
  root.innerHTML = `
    <a class="fab fab-wa" href="https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(WA_TEXT)}" target="_blank" rel="noopener" aria-label="Chat with the clinic on WhatsApp">${icons.wa}<span class="fab-label">WhatsApp</span></a>
    <section class="bot" id="faqbot" role="dialog" aria-label="Frequently asked questions" hidden>
      <header class="bot-head">
        <img class="brand-mark" src="/assets/logo-mark.svg" width="38" height="38" alt="" aria-hidden="true">
        <div><b>Smile D'Sign Clinic</b><small>Answers to common questions</small></div>
        <button class="bot-x" type="button" aria-label="Close">${icons.close}</button>
      </header>
      <div class="bot-log" aria-live="polite"></div>
      <div class="bot-chips"></div>
      <form class="bot-form" autocomplete="off">
        <input type="text" maxlength="160" placeholder="Type a question" aria-label="Type a question" enterkeyhint="send" autocapitalize="sentences">
        <button type="submit" aria-label="Ask">${icons.send}</button>
      </form>
      <p class="bot-note">Automated answers to general questions only. This is not medical advice; please do not share personal health details here.</p>
    </section>`;
  document.body.appendChild(root);

  const bot = root.querySelector('.bot'), log = root.querySelector('.bot-log'), chips = root.querySelector('.bot-chips');
  const input = root.querySelector('.bot-form input');
  const inlineOpen = document.getElementById('openFaqBot');
  let started = false;

  const scroll = () => { log.scrollTop = log.scrollHeight; };
  const say = (html, who = 'bot') => {
    const m = document.createElement('div');
    m.className = 'msg msg-' + who; m.innerHTML = html; log.appendChild(m); scroll();
  };
  const contactRow = () =>
    `<div class="msg-links"><a href="https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(WA_TEXT)}" target="_blank" rel="noopener">WhatsApp the clinic</a><a href="tel:+919821656707">Call +91 98216 56707</a></div>`;
  const answer = f => {
    let h = `<p>${esc(f.a)}</p>`;
    if (f.link) h += `<div class="msg-links"><a href="${f.link.href}"${f.link.href.startsWith('http') ? ' target="_blank" rel="noopener"' : ''}>${esc(f.link.label)}</a></div>`;
    say(h);
  };
  const setChips = ids => {
    chips.innerHTML = '';
    ids.map(id => FAQS.find(f => f.id === id)).filter(Boolean).forEach(f => {
      const b = document.createElement('button'); b.type = 'button'; b.textContent = f.q;
      b.onclick = () => { say(esc(f.q), 'me'); setTimeout(() => { answer(f); suggest(f.id); }, 280); };
      chips.appendChild(b);
    });
  };
  const DEFAULT = ['book', 'timings', 'location', 'braces-aligners', 'child-age', 'cost'];
  const suggest = used => setChips(DEFAULT.concat(['adults', 'duration', 'hurt', 'retainers']).filter(id => id !== used).slice(0, 5));

  const norm = s => ' ' + s.toLowerCase().replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim() + ' ';
  const match = text => {
    const t = norm(text);
    let best = null, score = 0;
    for (const f of FAQS) {
      let s = 0;
      for (const k of f.keys) {
        const kk = norm(k);
        if (t.includes(kk)) s += kk.trim().split(' ').length > 1 ? 3 : 1;
      }
      if (s > score) { score = s; best = f; }
    }
    return score > 0 ? best : null;
  };

  const handle = text => {
    const t = norm(text);
    if (/^ (hi|hello|hey|namaste|good (morning|afternoon|evening)) /.test(t)) {
      say('<p>Hello. Ask me a general question about the clinic or orthodontic treatment, or pick one below.</p>'); return;
    }
    if (/ (thanks|thank you|thx|ok thanks) /.test(t)) { say('<p>You are welcome. Take care.</p>'); return; }
    if (/ (whatsapp|chat|talk to|speak to|human|person|someone) /.test(t)) {
      say('<p>You can reach the clinic directly:</p>' + contactRow()); return;
    }
    const f = match(text);
    if (f) { answer(f); suggest(f.id); return; }
    say('<p>I can only answer general questions about the clinic and common treatments. For anything specific to you, the clinic can help directly, and a proper examination is always the right first step.</p>' + contactRow());
  };

  const open = () => {
    bot.hidden = false; root.classList.add('open');
    if (inlineOpen) inlineOpen.setAttribute('aria-expanded', 'true');
    if (!started) {
      started = true;
      say("<p>Hello, welcome to Smile D'Sign Clinic. I can answer common questions about the clinic and orthodontic treatment.</p>");
      setChips(DEFAULT);
    }
    setTimeout(() => input.focus({ preventScroll: true }), 50);
  };
  const close = () => {
    bot.hidden = true; root.classList.remove('open');
    if (inlineOpen) { inlineOpen.setAttribute('aria-expanded', 'false'); inlineOpen.focus(); }
  };

  if (inlineOpen) {
    inlineOpen.setAttribute('aria-expanded', 'false');
    inlineOpen.setAttribute('aria-controls', 'faqbot');
    inlineOpen.addEventListener('click', () => (bot.hidden ? open() : close()));
  }
  root.querySelector('.bot-x').onclick = close;
  addEventListener('keydown', e => { if (e.key === 'Escape' && !bot.hidden) close(); });
  root.querySelector('.bot-form').onsubmit = e => {
    e.preventDefault();
    const v = input.value.trim(); if (!v) return;
    say(esc(v), 'me'); input.value = '';
    setTimeout(() => handle(v), 280);
  };
})();
