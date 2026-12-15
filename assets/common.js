/* Shared helpers: navigation, audio (MP3 + speech fallback), storage, recorder */
(function(){
  const K = window.KIT = {};
  // ---------- storage ----------
  K.get = (k, d) => { try { const v = localStorage.getItem('ek_' + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } };
  K.set = (k, v) => { try { localStorage.setItem('ek_' + k, JSON.stringify(v)); } catch (e) {} };
  K.esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  K.shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  // ---------- theme ----------
  const th = K.get('theme', null); if (th) document.documentElement.setAttribute('data-theme', th);
  K.toggleTheme = () => {
    const cur = document.documentElement.getAttribute('data-theme') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    const n = cur === 'dark' ? 'light' : 'dark'; document.documentElement.setAttribute('data-theme', n); K.set('theme', n);
  };

  // ---------- nav ----------
  K.nav = function(active){
    const items = [
      ['index.html','🏠 Trang chủ','home','🏠','Trang chủ'],
      ['pronunciation.html','🗣️ Phát âm','pron','🗣️','Phát âm'],
      ['vocab.html','🃏 Từ vựng','vocab','🃏','Từ vựng'],
      ['grammar.html','📐 Ngữ pháp','grammar','📐','Ngữ pháp'],
      ['listening.html','🎧 Nghe','listen','🎧','Nghe'],
      ['speaking.html','🎙️ Nói','speak','🎙️','Nói'],
      ['roadmap.html','🗺️ Lộ trình','road','🗺️','Lộ trình']
    ];
    const h = document.createElement('header'); h.className = 'top';
    h.innerHTML = '<div class="wrap"><a class="brand" href="index.html"><b>EN</b> Nghe-Nói 4 tháng</a><nav class="main">' +
      items.map(i => `<a href="${i[0]}" class="${i[2]===active?'on':''}">${i[1]}</a>`).join('') +
      '</nav><button class="theme-t" title="Sáng/tối" onclick="KIT.toggleTheme()">🌓</button></div>';
    document.body.prepend(h);
    const mb = document.createElement('nav'); mb.className = 'mob-bar'; mb.setAttribute('aria-label', 'Điều hướng nhanh');
    mb.innerHTML = items.map(i => `<a href="${i[0]}" class="${i[2]===active?'on':''}"><i>${i[3]}</i><span>${i[4]}</span></a>`).join('');
    document.body.append(mb);
    const f = document.createElement('footer');
    f.innerHTML = '<div class="wrap">Bộ tài liệu chạy offline &amp; điện thoại (PWA). Âm thanh chuẩn Anh-Mỹ (Kokoro &amp; Neural TTS). Tiến độ được lưu trên thiết bị này.</div>';
    document.body.append(f);
  };

  // ---------- audio ----------
  let cur = null, curBtn = null, curResolve = null;
  K.rate = K.get('rate', 1);
  K.setRate = r => { K.rate = r; K.set('rate', r); if (cur) cur.playbackRate = r; };
  function enVoice(){
    const vs = speechSynthesis.getVoices();
    return vs.find(v => /en-US/i.test(v.lang) && /natural|neural|online|google/i.test(v.name)) || vs.find(v => /en-US/i.test(v.lang)) || vs.find(v => /^en/i.test(v.lang));
  }
  K.speak = (text, rate) => new Promise(res => {
    if (!('speechSynthesis' in window)) return res();
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text); u.lang = 'en-US'; const v = enVoice(); if (v) u.voice = v;
    u.rate = (rate || K.rate) * 0.95; u.onend = u.onerror = () => res(); speechSynthesis.speak(u);
  });
  K.stop = () => {
    if (cur) { cur.pause(); cur = null; }
    try { speechSynthesis.cancel(); } catch (e) {}
    if (curBtn) curBtn.classList.remove('playing'); curBtn = null;
    if (curResolve) { const r = curResolve; curResolve = null; r(); }
  };
  // play(src, fallbackText, btn) -> Promise resolved when finished/stopped
  K.play = (src, text, btn) => {
    K.stop();
    return new Promise(res => {
      curResolve = res;
      if (btn) { btn.classList.add('playing'); curBtn = btn; }
      const done = () => { if (curBtn === btn && btn) btn.classList.remove('playing'); if (curResolve === res) { curResolve = null; res(); } };
      const fallback = () => { if (curResolve !== res) return; K.speak(text).then(done); };
      if (!src) return fallback();
      const a = new Audio(src); cur = a; a.playbackRate = K.rate;
      a.onended = () => { if (cur === a) cur = null; done(); };
      a.onerror = () => { if (cur === a) cur = null; fallback(); };
      a.play().catch(() => { if (cur === a) { cur = null; fallback(); } });
    });
  };
  // play a time segment [a,b) of one long file (b = Infinity -> to the end). onTime(currentTime) for progress.
  K.playSeg = (src, a, b, text, onTime) => {
    K.stop();
    return new Promise(res => {
      curResolve = res;
      const el = K._seg || (K._seg = new Audio()); el.preload = 'auto';
      let iv = null;
      const done = () => { clearInterval(iv); el.ontimeupdate = null; if (curResolve === res) { curResolve = null; res(); } };
      const check = () => {
        if (cur !== el || curResolve !== res) { clearInterval(iv); el.ontimeupdate = null; return; }
        if (onTime) onTime(el.currentTime);
        if (el.currentTime >= b || el.ended) { el.pause(); cur = null; done(); }
      };
      const fail = () => { if (curResolve !== res) return; cur = null; clearInterval(iv); K.speak(text).then(done); };
      const start = () => {
        try { el.currentTime = a; } catch (e) {}
        el.playbackRate = K.rate; cur = el;
        el.ontimeupdate = check; el.onended = check; iv = setInterval(check, 40);
        el.play().catch(fail);
      };
      if (el.getAttribute('src') !== src) { el.src = src; el.onerror = fail; el.addEventListener('loadedmetadata', start, {once:true}); el.load(); }
      else if (el.readyState >= 1) start(); else el.addEventListener('loadedmetadata', start, {once:true});
    });
  };
  K.playBtn = (src, text, title) => `<button class="btn play" title="${title||'Nghe'}" data-src="${src||''}" data-text="${K.esc(text)}">▶</button>`;
  document.addEventListener('click', e => {
    const b = e.target.closest('button.play[data-text]'); if (!b) return;
    if (b.classList.contains('playing')) { K.stop(); return; }
    K.play(b.dataset.src, b.dataset.text, b);
  });
  K.rateSelect = () => `<label class="small muted">Tốc độ <select onchange="KIT.setRate(+this.value)">${[0.75,0.85,1,1.15,1.3].map(r=>`<option value="${r}" ${r==K.rate?'selected':''}>${r}x</option>`).join('')}</select></label>`;

  // ---------- recorder ----------
  K.rec = {
    stream: null, mr: null, chunks: [], level: 0,
    async start(onLevel){
      if (!navigator.mediaDevices || !window.MediaRecorder) throw new Error('Trình duyệt không hỗ trợ ghi âm. Hãy dùng Chrome hoặc Edge.');
      this.stream = await navigator.mediaDevices.getUserMedia({audio:true});
      this.chunks = []; this.mr = new MediaRecorder(this.stream);
      this.mr.ondataavailable = e => e.data.size && this.chunks.push(e.data);
      this.mr.start();
      if (onLevel) {
        try {
          const ac = new (window.AudioContext||window.webkitAudioContext)(); const src = ac.createMediaStreamSource(this.stream); const an = ac.createAnalyser(); an.fftSize = 512; src.connect(an);
          const buf = new Uint8Array(an.fftSize); this._ac = ac;
          const tick = () => { if (!this.mr || this.mr.state !== 'recording') return; an.getByteTimeDomainData(buf); let m = 0; for (const x of buf) m = Math.max(m, Math.abs(x-128)); onLevel(Math.min(1, m/64)); requestAnimationFrame(tick); };
          tick();
        } catch(e) {}
      }
    },
    stop(){
      return new Promise(res => {
        if (!this.mr) return res(null);
        this.mr.onstop = () => { const blob = new Blob(this.chunks, {type: this.mr.mimeType || 'audio/webm'}); this.stream.getTracks().forEach(t => t.stop()); try{this._ac&&this._ac.close();}catch(e){} this.mr = null; res(blob); };
        this.mr.stop();
      });
    }
  };
  // optional speech recognition (Chrome/Edge, needs internet)
  K.SR = window.SpeechRecognition || window.webkitSpeechRecognition || null;
})();
/* PWA: offline cache when served over http(s) */
(function(){
  if (!/^https?:/.test(location.protocol) || !('serviceWorker' in navigator)) return;
  navigator.serviceWorker.register('sw.js').catch(()=>{});
})();
KIT.cacheAllAudio = async function(list, onProgress){
  if (!('caches' in window)) throw new Error('Trình duyệt không hỗ trợ lưu offline.');
  const c = await caches.open('ek-audio'); let done = 0, i = 0;
  const have = new Set((await c.keys()).map(r => new URL(r.url).pathname.split('/audio/')[1]));
  const todo = list.filter(p => !have.has(p.slice(6))); done = list.length - todo.length; onProgress(done, list.length);
  async function worker(){ while (i < todo.length) { const p = todo[i++]; try { const r = await fetch(p); if (r.ok) await c.put(p, r); } catch(e) {} done++; onProgress(done, list.length); } }
  await Promise.all([worker(),worker(),worker(),worker(),worker(),worker()]);
};
