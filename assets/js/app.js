/* ==========================================================================
   ADRISH · 23  —  app.js
   Vanilla JavaScript. No frameworks, no build step, no backend.
   Everything runs in the browser.
   ========================================================================== */
(function () {
  'use strict';

  var C = window.CONFIG || {};
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var isMobile = function () { return window.matchMedia('(max-width: 819px)').matches; };

  console.log('[adrish-23] build', document.documentElement.dataset.build);

  /* ------------------------------------------------------------------ text */
  function get(path) {
    return path.split('.').reduce(function (o, k) { return o && o[k] !== undefined ? o[k] : undefined; }, C);
  }
  function bindText() {
    $$('[data-cfg]').forEach(function (el) {
      var v = get(el.getAttribute('data-cfg'));
      if (v !== undefined && v !== null && typeof v !== 'object') el.textContent = v;
    });
    $$('[data-cfg-html]').forEach(function (el) {
      var v = get(el.getAttribute('data-cfg-html'));
      if (typeof v === 'string') el.innerHTML = v;
    });
    if (C.him && C.him.age) $('#ageNum').textContent = C.him.age;
    if (C.cake && C.cake.blowAll) $('#blowBtn').textContent = C.cake.blowAll;
    if (C.cake && C.cake.relight) $('#relightBtn').textContent = C.cake.relight;
    if (C.finale && C.finale.replay) $('#replayBtn').textContent = C.finale.replay;
    if (C.finale && C.finale.filmBtn) { $('#filmBtn2').textContent = C.finale.filmBtn; }
    if (C.finale && C.finale.playFilm) { $('#filmBtn1').textContent = '▶ ' + C.finale.playFilm; }
    if (C.him && C.him.name) $('#filmName').textContent = C.him.name;
    document.title = 'Happy Birthday, ' + (C.him ? C.him.name : '') + ' ♡';
  }

  /* ------------------------------------------------------------- starfield */
  var sky = $('#sky'), sctx = sky.getContext('2d'), stars = [], shooting = null, skyOn = false, skyT = 0;
  function sizeSky() {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    sky.width = innerWidth * dpr; sky.height = innerHeight * dpr;
    sctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var n = Math.round((innerWidth * innerHeight) / 14000);
    n = Math.max(40, Math.min(150, n));
    stars = [];
    for (var i = 0; i < n; i++) {
      stars.push({
        x: Math.random() * innerWidth, y: Math.random() * innerHeight,
        r: Math.random() * 1.5 + .35, p: Math.random() * Math.PI * 2,
        s: Math.random() * .7 + .3, warm: Math.random() > .72
      });
    }
  }
  function drawSky(t) {
    requestAnimationFrame(drawSky);
    if (!skyOn) { if (sky.style.opacity !== '0') sky.style.opacity = '0'; return; }
    sky.style.opacity = '1';
    sctx.clearRect(0, 0, innerWidth, innerHeight);
    for (var i = 0; i < stars.length; i++) {
      var s = stars[i];
      var tw = .35 + .65 * (.5 + .5 * Math.sin(t * .0012 * s.s + s.p));
      sctx.beginPath();
      sctx.arc(s.x, s.y, s.r, 0, 6.2832);
      sctx.fillStyle = s.warm
        ? 'rgba(255,232,190,' + (tw * .85) + ')'
        : 'rgba(255,255,255,' + (tw * .8) + ')';
      sctx.fill();
    }
    if (!shooting && Math.random() < .0035) {
      shooting = { x: Math.random() * innerWidth * .7, y: Math.random() * innerHeight * .5, life: 1 };
    }
    if (shooting) {
      shooting.life -= .012;
      shooting.x += 9; shooting.y += 4.2;
      var g = sctx.createLinearGradient(shooting.x, shooting.y, shooting.x - 90, shooting.y - 42);
      g.addColorStop(0, 'rgba(255,255,255,' + Math.max(0, shooting.life) + ')');
      g.addColorStop(1, 'rgba(255,255,255,0)');
      sctx.strokeStyle = g; sctx.lineWidth = 1.6; sctx.beginPath();
      sctx.moveTo(shooting.x, shooting.y); sctx.lineTo(shooting.x - 90, shooting.y - 42); sctx.stroke();
      if (shooting.life <= 0) shooting = null;
    }
  }

  /* -------------------------------------------------------------- confetti */
  var fx = $('#fx'), fctx = fx.getContext('2d'), parts = [], fxRAF = null;
  function sizeFx() {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    fx.width = innerWidth * dpr; fx.height = innerHeight * dpr;
    fctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  var COLORS = ['#ff7fb2', '#f8c6d9', '#eccb8b', '#b9a7f4', '#ffffff', '#ffd9e8', '#c79a52'];
  window.__fxCount = function () { return parts.length; };
  function burst(x, y, count, spread) {
    if (reduced) return;
    count = count || 60; spread = spread || 9;
    if (parts.length > 320) parts.splice(0, parts.length - 320);
    for (var i = 0; i < count; i++) {
      var a = Math.random() * Math.PI * 2, sp = Math.random() * spread + 2;
      parts.push({
        x: x, y: y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 4,
        w: Math.random() * 7 + 3, h: Math.random() * 4 + 2,
        rot: Math.random() * 6.28, vr: (Math.random() - .5) * .3,
        c: COLORS[(Math.random() * COLORS.length) | 0], life: 1
      });
    }
    if (!fxRAF) fxRAF = requestAnimationFrame(tickFx);
  }
  var fxLast = 0;
  function tickFx(now) {
    fxRAF = null;
    if (!fxLast) fxLast = now || performance.now();
    var dt = Math.min(50, (now || performance.now()) - fxLast) / 16.667; // frames elapsed
    fxLast = now || performance.now();
    fctx.clearRect(0, 0, innerWidth, innerHeight);
    for (var i = parts.length - 1; i >= 0; i--) {
      var p = parts[i];
      p.vy += .16 * dt; p.vx *= Math.pow(.995, dt); p.x += p.vx * dt; p.y += p.vy * dt; p.rot += p.vr * dt;
      p.life -= .006 * dt;
      if (p.life <= 0 || p.y > innerHeight + 40) { parts.splice(i, 1); continue; }
      fctx.save();
      fctx.translate(p.x, p.y); fctx.rotate(p.rot);
      fctx.globalAlpha = Math.max(0, Math.min(1, p.life * 1.6));
      fctx.fillStyle = p.c;
      fctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      fctx.restore();
    }
    if (parts.length) fxRAF = requestAnimationFrame(tickFx);
    else { fxLast = 0; fctx.clearRect(0, 0, innerWidth, innerHeight); }
  }
  function rainConfetti(ms) {
    if (reduced || (C.options && C.options.confetti === false)) return;
    var end = Date.now() + (ms || 2600);
    (function loop() {
      burst(Math.random() * innerWidth, -20, 6, 5);
      if (Date.now() < end) setTimeout(loop, 160);
    })();
  }
  function symbolRain(kind, ms) {
    if (reduced) return;
    var film = document.getElementById('film');
    if (!film) return;
    var chars = kind === 'heart'
      ? ['\u2665']
      : ['\u2726', '\u2727', '\u2605', '\u2736'];
    var end = Date.now() + (ms || 4000);
    (function loop() {
      var s = document.createElement('span');
      s.className = 'film__float film__float--' + (kind === 'heart' ? 'heart' : 'star');
      s.textContent = chars[(Math.random() * chars.length) | 0];
      s.style.left = (4 + Math.random() * 92) + '%';
      s.style.fontSize = (12 + Math.random() * 26) + 'px';
      s.style.animationDuration = (4 + Math.random() * 3) + 's';
      s.style.setProperty('--drift', ((Math.random() - 0.5) * 140) + 'px');
      film.appendChild(s);
      setTimeout(function () { s.remove(); }, 8000);
      if (Date.now() < end) setTimeout(loop, 120);
    })();
  }

  /* ------------------------------------------------------------ the music */
  /* One soundtrack cue per era. Crossfades between an mp3 (if you added one)
     and a built-in fallback, so the site is never silent and never breaks. */
  var Sound = {
    ctx: null, master: null, verb: null, muted: false,
    current: null, currentContext: null, els: {}, timers: [], pad: null, fades: {},

    init: function () {
      if (this.ctx) return;
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = 0.9;
      this.master.connect(this.ctx.destination);
      var len = this.ctx.sampleRate * 2.2;
      var buf = this.ctx.createBuffer(2, len, this.ctx.sampleRate);
      for (var ch = 0; ch < 2; ch++) {
        var d = buf.getChannelData(ch);
        for (var i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.6);
      }
      this.verb = this.ctx.createConvolver();
      this.verb.buffer = buf;
      var wet = this.ctx.createGain(); wet.gain.value = 0.42;
      this.verb.connect(wet); wet.connect(this.master);
    },

    note: function (freq, at, dur, gain, dest) {
      var ctx = this.ctx, t0 = ctx.currentTime + at;
      var out = dest || this.master;
      var g = ctx.createGain();
      g.gain.setValueAtTime(0, t0);
      g.gain.linearRampToValueAtTime(gain, t0 + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur * 1.35);
      g.connect(out);
      if (!dest) g.connect(this.verb);
      var o1 = ctx.createOscillator(); o1.type = 'sine'; o1.frequency.value = freq;
      var o2 = ctx.createOscillator(); o2.type = 'triangle'; o2.frequency.value = freq * 2.005;
      var g2 = ctx.createGain(); g2.gain.value = 0.16;
      var o3 = ctx.createOscillator(); o3.type = 'sine'; o3.frequency.value = freq * 0.5;
      var g3 = ctx.createGain(); g3.gain.value = 0.12;
      o1.connect(g); o2.connect(g2); g2.connect(g); o3.connect(g3); g3.connect(g);
      [o1, o2, o3].forEach(function (o) { o.start(t0); o.stop(t0 + dur * 1.5); });
      return [o1, o2, o3];
    },

    /* the built-in Happy Birthday melody */
    stopBirthday: function () {
      if (this.timers) { this.timers.forEach(clearTimeout); this.timers = []; }
      if (this.bus && this.ctx) {
        var ctx = this.ctx, b = this.bus;
        try {
          b.gain.cancelScheduledValues(ctx.currentTime);
          b.gain.setValueAtTime(b.gain.value, ctx.currentTime);
          b.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.12);
        } catch (e) {}
        setTimeout(function () { try { b.disconnect(); } catch (e) {} }, 400);
        this.bus = null;
      }
      (this.oscs || []).forEach(function (o) { try { o.stop(); } catch (e) {} });
      this.oscs = [];
      this.builtinOn = null;
    },

    birthday: function (vol) {
      if (!this.ctx) return;
      var self = this;
      this.stopBirthday();
      var bus = this.ctx.createGain();
      bus.gain.value = 1;
      bus.connect(this.master);
      bus.connect(this.verb);
      this.bus = bus;
      this.oscs = [];
      this.builtinOn = 'birthday';
      var N = { G4: 392.00, A4: 440.00, B4: 493.88, C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99 };
      var beat = 60 / 98;
      var seq = [
        ['G4', .75], ['G4', .25], ['A4', 1], ['G4', 1], ['C5', 1], ['B4', 2],
        ['G4', .75], ['G4', .25], ['A4', 1], ['G4', 1], ['D5', 1], ['C5', 2],
        ['G4', .75], ['G4', .25], ['G5', 1], ['E5', 1], ['C5', 1], ['B4', 1], ['A4', 2],
        ['F5', .75], ['F5', .25], ['E5', 1], ['C5', 1], ['D5', 1], ['C5', 3]
      ];
      var t = 0.08;
      seq.forEach(function (n) {
        var os = self.note(N[n[0]], t, n[1] * beat, 0.28 * (vol || 1), bus);
        self.oscs = self.oscs.concat(os || []);
        t += n[1] * beat;
      });
      this.timers.push(setTimeout(function () {
        if (self.builtinOn === 'birthday') self.birthday(vol);
      }, (t + 2.2) * 1000));
    },

    /* the soft dreamy pad used for every non-birthday era without an mp3 */
    padStart: function () {
      if (!this.ctx || this.pad) return;
      var ctx = this.ctx;
      var out = ctx.createGain(); out.gain.value = 0;
      out.gain.linearRampToValueAtTime(0.16, ctx.currentTime + 3);
      var filt = ctx.createBiquadFilter(); filt.type = 'lowpass'; filt.frequency.value = 1100;
      out.connect(filt); filt.connect(this.master); filt.connect(this.verb);
      var chords = [
        [220.00, 261.63, 329.63, 392.00],
        [174.61, 220.00, 261.63, 349.23],
        [130.81, 196.00, 261.63, 329.63],
        [196.00, 246.94, 293.66, 392.00]
      ];
      var voices = [], step = 0;
      chords[0].forEach(function (f) {
        var o = ctx.createOscillator(); o.type = 'sine'; o.frequency.value = f;
        var g = ctx.createGain(); g.gain.value = 0.22;
        o.connect(g); g.connect(out); o.start();
        voices.push({ o: o, g: g });
      });
      var iv = setInterval(function () {
        step++;
        var ch = chords[step % chords.length];
        voices.forEach(function (v, i) { if (ch[i]) v.o.frequency.setTargetAtTime(ch[i], ctx.currentTime, 1.4); });
      }, 7000);
      this.pad = { out: out, iv: iv };
    },

    padStop: function () {
      if (!this.pad) return;
      var a = this.pad, ctx = this.ctx;
      clearInterval(a.iv);
      a.out.gain.setTargetAtTime(0, ctx.currentTime, 0.12);
      setTimeout(function () { try { a.out.disconnect(); } catch (e) {} }, 1800);
      this.pad = null;
    },

    fadeEl: function (el, to, ms) {
      var from = el.volume, t0 = performance.now();
      if (el._fadeFrame) cancelAnimationFrame(el._fadeFrame);
      function step() {
        var p = Math.min(1, (performance.now() - t0) / ms);
        el.volume = Math.max(0, Math.min(1, from + (to - from) * p));
        if (p < 1) el._fadeFrame = requestAnimationFrame(step);
        else if (to <= 0.001) { try { el.pause(); el.currentTime = 0; } catch (e) {} }
      }
      step();
    },

    silence: function () {
      this.builtinOn = null;
      this.stopBirthday();
      this.padStop();
      var self = this;
      Object.keys(this.els).forEach(function (k) {
        var el = self.els[k];
        if (el && !el.paused) self.fadeEl(el, 0, 500);
      });
    },

    applyClips: function (el, clips) {
      el._clips = (clips && clips.length) ? clips : null;
      el._ci = 0;
      el.loop = !el._clips;
      if (!el._clipBound) {
        el._clipBound = true;
        el.addEventListener('timeupdate', function () {
          var c = el._clips;
          if (!c) return;
          var seg = c[el._ci] || c[0];
          if (seg[1] != null && el.currentTime >= seg[1] - 0.15) {
            el._ci = (el._ci + 1) % c.length;
            try { el.currentTime = c[el._ci][0]; } catch (e) {}
          }
        });
        el.addEventListener('ended', function () {
          var c = el._clips;
          if (!c) return;
          el._ci = 0;
          try { el.currentTime = c[0][0]; } catch (e) {}
          var p = el.play(); if (p && p.catch) p.catch(function () {});
        });
      }
      var start = el._clips ? el._clips[0][0] : 0;
      if (el.readyState >= 1) { try { el.currentTime = start; } catch (e) {} }
      else el.addEventListener('loadedmetadata', function () {
        try { el.currentTime = start; } catch (e) {}
      }, { once: true });
    },

    track: function (id, context) {
      if (!id || (this.current === id && this.currentContext === context)) return;
      this.current = id;
      this.currentContext = context;
      if (!this.ctx) return;
      var t = ((C.music && C.music.tracks) || {})[id] || {};
      var vol = t.volume || 0.5;
      var ms = (C.music && C.music.fadeMs) || 1400;
      this.silence();
      if (t.file) {
        var el = this.els[id];
        if (!el) {
          el = new Audio();
          el.preload = 'auto';
          el.src = t.file;
          el.addEventListener('error', function () {
            if (Sound.current === id) { el.remove(); delete Sound.els[id]; Sound.fallback(id, t); }
          });
          this.els[id] = el;
        }
        var clips = t.clips;
        if (clips && context === 'film') clips = clips.slice(0, 1);
        else if (clips && context === 'timeline' && clips.length > 1) clips = clips.slice(1);
        this.applyClips(el, clips);
        el.volume = 0; el.muted = this.muted;
        var pr = el.play();
        if (pr && pr.catch) pr.catch(function () {});
        this.fadeEl(el, vol, ms);
      } else {
        this.fallback(id, t);
      }
    },

    fallback: function (id, t) {
      if (t.builtin === 'birthday') { this.builtinOn = 'birthday'; this.birthday(t.volume || 0.55); }
      else { this.builtinOn = 'ambient'; this.padStart(); }
    },

    toggle: function () {
      this.muted = !this.muted;
      var on = !this.muted;
      if (this.master) this.master.gain.setTargetAtTime(on ? 0.9 : 0, this.ctx.currentTime, .12);
      var self = this;
      Object.keys(this.els).forEach(function (k) { self.els[k].muted = !on; });
      return on;
    }
  };

  /* --------------------------------------------------------------- the gate */
  var gate = $('#gate'), soundBtn = $('#soundBtn');
  function openGate() {
    Sound.init();
    if (Sound.ctx && Sound.ctx.state === 'suspended') Sound.ctx.resume();
    Sound.current = null;   // sections may have queued a track before audio existed
    Sound.track('f-child');
    gate.classList.add('is-open');
    document.body.classList.remove('is-locked');
    setTimeout(function () { gate.style.display = 'none'; }, 1200);
    burst(innerWidth * 0.12, innerHeight * 0.86, 70, 15);
    burst(innerWidth * 0.88, innerHeight * 0.86, 70, 15);
    rainConfetti(1500);
    skyOn = true;
    setTimeout(function () { startFilm(true); }, 1700);
  }
  $('#openBtn').addEventListener('click', openGate);

  soundBtn.addEventListener('click', function () {
    var on = Sound.toggle();
    soundBtn.classList.toggle('is-off', !on);
    soundBtn.setAttribute('aria-pressed', String(on));
    if (on && !Sound.current) Sound.track('f-child');
  });

  /* ------------------------------------------------------------ hero stats */
  function fillStats() {
    var since = new Date((C.options && C.options.togetherSince) || (C.weMet ? C.weMet + '-01-01' : Date.now()));
    var days = Math.max(0, Math.floor((Date.now() - since.getTime()) / 86400000));
    var photos = ((C.film || []).length) + ((C.journey || []).length) + ((C.us && C.us.photos ? C.us.photos.length : 0));
    var sd = $('#statDays'), sp = $('#statPhotos');
    if (sd) sd.textContent = C.options && C.options.showDaysTogether === false ? '∞' : days.toLocaleString('en-IN');
    if (sp) sp.textContent = photos || '—';
  }

  /* --------------------------------------------------------------- photos */
  // Her camera/Windows saves .jpeg, the config says .jpg. Try both (and .png)
  // so a correct photo never shows a placeholder over a file extension.
  function altSrcs(src) {
    var m = /^(.*)\.([A-Za-z0-9]+)$/.exec(src || '');
    if (!m) return [src];
    var base = m[1], given = ('.' + m[2]).toLowerCase(), out = [src];
    ['.jpeg', '.jpg', '.png', '.webp', '.JPG', '.JPEG', '.PNG'].forEach(function (e) {
      if (e.toLowerCase() !== given) out.push(base + e);
    });
    return out;
  }

  function makePhoto(src, year, opts) {
    opts = opts || {};
    var fig = document.createElement('figure');
    fig.className = 'photo' + (opts.tall ? ' photo--tall' : '');
    var ph = document.createElement('div');
    ph.className = 'photo__ph';
    ph.innerHTML = '<b>' + (year || '♡') + '</b><span>' + (opts.placeholderText || 'photo goes here') + '</span>';
    fig.appendChild(ph);
    if (src) {
      var bg = document.createElement('span');
      bg.className = 'photo__bg';
      bg.style.backgroundImage = 'url("' + src + '")';
      fig.appendChild(bg);
      var img = document.createElement('img');
      img.alt = opts.alt || '';
      img.loading = 'lazy'; img.decoding = 'async';
      var alts = altSrcs(src), k = 0;
      img.addEventListener('load', function () { fig.classList.add('is-loaded'); });
      img.addEventListener('error', function () {
        k++;
        if (k < alts.length) img.src = alts[k];
        else img.remove();
      });
      img.src = alts[0];
      fig.appendChild(img);
    }
    return fig;
  }

  /* ------------------------------------------------------------- timeline */
  function buildTimeline() {
    var tl = $('#timeline');
    (C.journey || []).forEach(function (item, i) {
      var art = document.createElement('article');
      art.className = 'tl-item reveal';
      art.setAttribute('data-era', item.era || 's-child');
      art.innerHTML = '<span class="tl-item__dot"></span>';
      var card = document.createElement('div');
      card.className = 'tl-item__card';
      card.appendChild(makePhoto(item.src, item.year, { alt: item.title, placeholderText: 'drop a photo in /photos' }));
      var txt = document.createElement('div');
      txt.className = 'tl-item__text';
      txt.innerHTML =
        '<span class="tl-item__year">' + (item.year || '') + '</span>' +
        '<span class="tl-item__tip">' + (item.tip || '') + '</span>' +
        '<h3></h3><p></p>';
      txt.querySelector('h3').textContent = item.title || '';
      txt.querySelector('p').textContent = item.text || '';
      card.appendChild(txt);
      art.appendChild(card);
      tl.appendChild(art);
    });
  }

  /* ---------------------------------------------------------------- strip */
  function buildStrip() {
    var track = $('#stripTrack');
    (C.us && C.us.photos ? C.us.photos : []).forEach(function (p, i) {
      var d = document.createElement('div');
      d.className = 'us-card';
      var ph = makePhoto(p.src, '', { tall: true, alt: p.caption || '', placeholderText: 'us' });
      d.appendChild(ph);
      var cap = document.createElement('div');
      cap.className = 'us-card__cap';
      cap.textContent = p.caption || '';
      d.appendChild(cap);
      track.appendChild(d);
    });
    var strip = $('#strip');
    var down = false, sx = 0, sl = 0;
    strip.addEventListener('pointerdown', function (e) {
      down = true; sx = e.clientX; sl = strip.scrollLeft; strip.classList.add('is-dragging');
    });
    strip.addEventListener('pointermove', function (e) {
      if (!down) return;
      strip.scrollLeft = sl - (e.clientX - sx);
    });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach(function (ev) {
      strip.addEventListener(ev, function () { down = false; strip.classList.remove('is-dragging'); });
    });
  }

  /* -------------------------------------------------------- constellation */
  var LAYOUT = [
    [18, 20], [56, 14], [80, 38], [57, 62], [22, 72], [48, 90], [78, 84], [12, 42]
  ];
  function buildConstellation() {
    var map = $('#skyMap');
    var moments = (C.constellation && C.constellation.moments) || [];
    moments.forEach(function (m, i) {
      var pos = LAYOUT[i % LAYOUT.length];
      var card = document.createElement('div');
      card.className = 'star-card';
      card.style.left = pos[0] + '%';
      card.style.top = pos[1] + '%';
      card.innerHTML = '<div class="star-card__icon">' + (m.icon || '✦') + '</div><h3></h3><p></p>';
      card.querySelector('h3').textContent = m.title || '';
      card.querySelector('p').textContent = m.text || '';
      map.appendChild(card);
    });
    if (!isMobile()) map.style.minHeight = Math.max(720, moments.length * 120) + 'px';
    drawLines();
    window.addEventListener('resize', debounce(drawLines, 250));
  }
  function drawLines() {
    var svg = $('#skyLines'), map = $('#skyMap');
    if (!svg || !map || isMobile()) return;
    var cards = $$('.star-card', map);
    if (cards.length < 2) return;
    var r = map.getBoundingClientRect();
    svg.setAttribute('viewBox', '0 0 ' + r.width + ' ' + r.height);
    svg.innerHTML = '';
    var pts = cards.map(function (c) {
      var b = c.getBoundingClientRect();
      return { x: b.left - r.left + b.width / 2, y: b.top - r.top + b.height / 2 };
    });
    var d = 'M' + pts.map(function (p) { return p.x.toFixed(1) + ',' + p.y.toFixed(1); }).join(' L');
    var path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', d);
    path.setAttribute('vector-effect', 'non-scaling-stroke');
    svg.appendChild(path);
    pts.forEach(function (p) {
      var c = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      c.setAttribute('cx', p.x); c.setAttribute('cy', p.y); c.setAttribute('r', 3);
      svg.appendChild(c);
    });
  }

  /* --------------------------------------------------------------- letter */
  function buildLetters() {
    var body = $('#letterBody');
    (C.letter && C.letter.paragraphs ? C.letter.paragraphs : []).forEach(function (t, i) {
      var p = document.createElement('p');
      p.textContent = t;
      p.style.opacity = 0; p.style.transform = 'translateY(10px)';
      p.style.transition = 'opacity .7s ease ' + (i * 0.14) + 's, transform .7s ease ' + (i * 0.14) + 's';
      body.appendChild(p);
    });
    $('#letterSign').textContent = (C.letter && C.letter.signOff) || '';

    var fbody = $('#futureBody');
    (C.future && C.future.paragraphs ? C.future.paragraphs : []).forEach(function (t) {
      var p = document.createElement('p'); p.textContent = t; fbody.appendChild(p);
    });
    $('#futureSign').textContent = (C.future && C.future.signOff) || '';
  }
  var env = $('#envelope');
  if (env) env.addEventListener('click', function () {
    if (env.classList.contains('is-open')) return;
    env.classList.add('is-open');
    var sheet = $('#letterSheet');
    setTimeout(function () {
      sheet.classList.add('is-open');
      $$('#letterBody p').forEach(function (p) { p.style.opacity = 1; p.style.transform = 'none'; });
      setTimeout(function () { sheet.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 260);
    }, 520);
  });

  /* ------------------------------------------------------------- the seal */
  function initSeal() {
    var unlockAt = new Date((C.future && C.future.unlockAt) || '2026-12-19T00:00:00+05:30');
    var d = $('#unlockDate');
    if (d) d.textContent = unlockAt.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Kolkata' });

    function tick() {
      var now = Date.now(), diff = unlockAt.getTime() - now;
      if (diff <= 0) {
        $('#cdD').textContent = '00'; $('#cdH').textContent = '00';
        $('#cdM').textContent = '00'; $('#cdS').textContent = '00';
        $('#sealHint').textContent = 'it is time — break the seal';
        return false;
      }
      var s = Math.floor(diff / 1000);
      $('#cdD').textContent = pad(Math.floor(s / 86400));
      $('#cdH').textContent = pad(Math.floor(s % 86400 / 3600));
      $('#cdM').textContent = pad(Math.floor(s % 3600 / 60));
      $('#cdS').textContent = pad(s % 60);
      return true;
    }
    var live = tick();
    setInterval(function () { if (live) live = tick(); }, 1000);

    var seal = $('#seal'), box = $('#sealBox'), raf = null, t0 = 0, DUR = 2600;
    function openFuture() {
      seal.classList.add('is-breaking');
      setTimeout(function () {
        seal.classList.add('is-broken');
        box.classList.add('is-done');
        var sheet = $('#futureSheet');
        sheet.classList.add('is-open');
        setTimeout(function () { sheet.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 200);
        burst(innerWidth / 2, innerHeight / 2, 80, 10);
      }, 420);
    }
    function step(ts) {
      if (!t0) t0 = ts;
      var p = Math.min(1, (ts - t0) / DUR);
      seal.style.setProperty('--p', (p * 360) + 'deg');
      if (p >= 1) { openFuture(); return; }
      raf = requestAnimationFrame(step);
    }
    function cancel() {
      if (raf) cancelAnimationFrame(raf);
      raf = null; t0 = 0;
      seal.classList.remove('is-breaking');
      seal.style.setProperty('--p', '0deg');
    }
    seal.addEventListener('pointerdown', function (e) {
      e.preventDefault();
      if (!live) { openFuture(); return; }
      seal.classList.add('is-breaking');
      raf = requestAnimationFrame(step);
    });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach(function (ev) {
      seal.addEventListener(ev, cancel);
    });
    seal.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (!live) openFuture(); }
    });
  }
  function pad(n) { return String(n).padStart(2, '0'); }

  /* ---------------------------------------------------------------- cake */
  function buildCake() {
    var wrap = $('#candles');
    var n = (C.him && C.him.age) || 23;
    var top = Math.ceil(n / 2);
    var rows = [document.createElement('div'), document.createElement('div')];
    rows.forEach(function (r) { r.className = 'cake__row'; wrap.appendChild(r); });
    for (var i = 0; i < n; i++) {
      var c = document.createElement('span');
      c.className = 'candle';
      c.innerHTML = '<i class="candle__flame"></i>';
      c.style.height = (14 + (i % 3) * 3) + 'px';
      (i < top ? rows[0] : rows[1]).appendChild(c);
    }
    var script = $('#cakeScript');
    if (script && C.him && C.him.name) script.textContent = C.him.name;
    var blow = $('#blowBtn'), relight = $('#relightBtn'), wish = $('#cakeWish'), cakeEl = $('#cakeEl');
    blow.addEventListener('click', function () {
      var candles = $$('.candle', wrap);
      candles.forEach(function (c, i) {
        setTimeout(function () { c.classList.add('is-out'); }, i * 55);
      });
      setTimeout(function () {
        cakeEl.classList.add('is-dark');
        wish.textContent = (C.cake && C.cake.wishLine) || '';
        wish.classList.add('in');
        burst(innerWidth / 2, innerHeight * 0.5, 110, 12);
        rainConfetti(2400);
        blow.hidden = true; relight.hidden = false;
      }, n * 55 + 300);
    });
    relight.addEventListener('click', function () {
      $$('.candle', wrap).forEach(function (c) { c.classList.remove('is-out'); });
      cakeEl.classList.remove('is-dark');
      wish.classList.remove('in');
      setTimeout(function () { wish.textContent = ''; }, 500);
      blow.hidden = false; relight.hidden = true;
    });
    $$('.candle', wrap).forEach(function (c) {
      c.addEventListener('click', function () {
        c.classList.add('is-out');
        if ($$('.candle', wrap).every(function (x) { return x.classList.contains('is-out'); })) {
          cakeEl.classList.add('is-dark');
          wish.textContent = (C.cake && C.cake.wishLine) || '';
          wish.classList.add('in');
          rainConfetti(2200);
          blow.hidden = true; relight.hidden = false;
        }
      });
    });
  }

  /* ------------------------------------------------------------ balloons */
  function buildBalloons() {
    var field = $('#balloonField');
    var reasons = (C.balloons && C.balloons.reasons) || [];
    var note = document.createElement('p');
    note.className = 'reason-note'; note.id = 'reasonNote';
    note.setAttribute('aria-live', 'polite');
    field.parentNode.insertBefore(note, field.nextSibling);

    var pal = [
      ['#ff9dc0', '#e8578f'], ['#c9b6ff', '#8b6fe8'], ['#ffd79b', '#e0a267'],
      ['#a9e5ff', '#5aa8d8'], ['#ffb3c9', '#d94f7d'], ['#d7c4ff', '#9a7bd6']
    ];
    var popped = 0;
    reasons.forEach(function (txt, i) {
      var b = document.createElement('button');
      b.className = 'balloon';
      b.setAttribute('aria-label', 'Pop balloon ' + (i + 1));
      var body = document.createElement('span');
      body.className = 'balloon__body';
      var c = pal[i % pal.length];
      body.style.background = 'radial-gradient(circle at 32% 26%, rgba(255,255,255,.85), ' + c[0] + ' 38%, ' + c[1] + ' 100%)';
      body.style.animationDelay = (-(i * 0.7)) + 's';
      b.appendChild(body);
      b.addEventListener('click', function () {
        if (b.classList.contains('is-popped')) return;
        b.classList.add('is-popped');
        popped++;
        var r = b.getBoundingClientRect();
        burst(r.left + r.width / 2, r.top + r.height / 3, 16, 6);
        note.innerHTML = '<span></span>';
        note.querySelector('span').textContent = txt;
        $('#balloonCount').textContent = popped + ' of ' + reasons.length + ' popped';
        if (popped === reasons.length) {
          rainConfetti(2600);
          setTimeout(function () {
            note.innerHTML = '<span>All twelve. And I could keep going.</span>';
          }, 1600);
        }
      });
      field.appendChild(b);
    });
    $('#balloonCount').textContent = '0 of ' + reasons.length + ' popped';
  }


  /* --------------------------------------------------- we fight (natkhat) */
  function buildBicker() {
    var list = $('#bickerList');
    if (!list) return;
    ((C.bicker && C.bicker.pairs) || []).forEach(function (p, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'bicker__row reveal';
      b.setAttribute('aria-expanded', 'false');
      var say = document.createElement('span');
      say.className = 'bicker__say';
      var t = document.createElement('span');
      t.textContent = p.say || '';
      var ic = document.createElement('i');
      ic.textContent = '+';
      say.appendChild(t); say.appendChild(ic);
      var mean = document.createElement('span');
      mean.className = 'bicker__mean';
      mean.textContent = p.mean || '';
      b.appendChild(say); b.appendChild(mean);
      b.addEventListener('click', function () {
        var open = b.classList.toggle('is-open');
        b.setAttribute('aria-expanded', String(open));
      });
      list.appendChild(b);
    });

    // the tug-of-war knot: you can pull it, it always comes back
    var knot = $('#tugKnot'), rope = $('#tugRope');
    if (!knot || !rope) return;
    var dragging = false, startX = 0, base = 0, x = 0;
    function limit() { return Math.max(40, rope.clientWidth / 2 - 18); }
    knot.addEventListener('pointerdown', function (e) {
      dragging = true; startX = e.clientX; base = x;
      knot.classList.add('is-drag');
      try { knot.setPointerCapture(e.pointerId); } catch (err) {}
    });
    knot.addEventListener('pointermove', function (e) {
      if (!dragging) return;
      x = Math.max(-limit(), Math.min(limit(), base + (e.clientX - startX)));
      knot.style.transform = 'translateX(' + x + 'px)';
    });
    function release() {
      if (!dragging) return;
      dragging = false; x = 0;
      knot.classList.remove('is-drag');
      knot.style.transform = 'translateX(0)';
    }
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (ev) {
      knot.addEventListener(ev, release);
    });
  }

  /* ------------------------------------------------------------ our menu */
  function buildMenu() {
    var list = $('#menuList');
    if (!list) return;
    ((C.food && C.food.items) || []).forEach(function (it) {
      var li = document.createElement('li');
      li.className = 'menu__item';
      var dish = document.createElement('span');
      dish.className = 'menu__dish';
      dish.textContent = it.dish || '';
      var note = document.createElement('span');
      note.className = 'menu__note';
      note.textContent = it.note || '';
      li.appendChild(dish); li.appendChild(note);
      list.appendChild(li);
    });
  }

  /* ----------------------------------------------------- three birthdays */
  function buildBirthdays() {
    var row = $('#bdaysRow');
    if (!row) return;
    ((C.birthdays && C.birthdays.items) || []).forEach(function (b) {
      var card = document.createElement('article');
      card.className = 'bday reveal' + (b.tone === 'cold' ? ' bday--cold' : '') + (b.tone === 'gold' ? ' bday--gold' : '');
      card.appendChild(makePhoto(b.src, b.year, { alt: 'Birthday ' + b.year, placeholderText: 'a birthday photo' }));
      var body = document.createElement('div');
      body.className = 'bday__body';
      var yr = document.createElement('span');
      yr.className = 'bday__year'; yr.textContent = b.year || '';
      var lb = document.createElement('span');
      lb.className = 'bday__label'; lb.textContent = b.label || '';
      var p = document.createElement('p');
      p.textContent = b.text || '';
      body.appendChild(yr); body.appendChild(lb); body.appendChild(p);
      card.appendChild(body);
      row.appendChild(card);
    });
  }

  /* --------------------------------------------------------------- finale */
  function initFinale() {
    var lines = (C.finale && C.finale.rotation) || [];
    var el = $('#rotLine'), i = 0;
    if (!lines.length) return;
    function next() {
      el.innerHTML = '';
      var s = document.createElement('span');
      s.textContent = lines[i % lines.length];
      el.appendChild(s);
      i++;
      setTimeout(next, 3800);
    }
    next();
  }

  /* ----------------------------------------------------------- the film */
  var Film = {
    el: $('#film'), stage: $('#filmStage'), title: $('#filmTitle'),
    bar: $('#filmProgress'), timers: [], idx: 0, open: false, auto: false,

    slides: function () { return (C.film || []).filter(function (f) { return f && (f.src || f.caption); }); },

    start: function (auto) {
      this.stop(true);
      this.open = true;
      this.auto = !!auto;
      this.idx = 0;
      this.el.classList.add('is-on');
      this.el.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      requestAnimationFrame(function () { Film.el.classList.add('is-visible'); });
      this.stage.innerHTML = '';
      this.slides().forEach(function (s) { if (s.src) { var im = new Image(); im.src = s.src; } });
      var self = this;
      // opening title
      this.title.classList.add('is-on');
      this.timers.push(setTimeout(function () {
        self.title.classList.remove('is-on');
        self.next();
      }, 2600));
    },

    next: function () {
      var list = this.slides();
      var self = this;
      if (this.idx >= list.length) return this.finish();
      var item = list[this.idx];
      if (item.era && !Sound.muted) Sound.track(item.era, 'film');
      var slide = document.createElement('div');
      slide.className = 'film__slide';
      if (item.src) {
        var img = document.createElement('img');
        img.className = 'film__img';
        img.alt = '';
        var fbg = document.createElement('div');
        fbg.className = 'film__bg';
        fbg.style.backgroundImage = 'url("' + item.src + '")';
        slide.appendChild(fbg);
        var alts = altSrcs(item.src), k = 0;
        img.addEventListener('error', function () {
          k++;
          if (k < alts.length) { img.src = alts[k]; return; }
          img.remove();
          if (!slide.querySelector('.film__ph')) slide.insertBefore(self.placeholder(item), slide.firstChild);
        });
        img.src = alts[0];
        slide.appendChild(img);
      } else {
        slide.appendChild(this.placeholder(item));
      }
      var cap = document.createElement('div');
      cap.className = 'film__cap';
      var cp = document.createElement('p');
      var yr = document.createElement('span');
      yr.className = 'film__year'; yr.textContent = item.year || '';
      cp.appendChild(yr);
      cp.appendChild(document.createTextNode(item.caption || ''));
      cap.appendChild(cp);
      slide.appendChild(cap);
      this.stage.appendChild(slide);
      var prev = $$('.film__slide.is-on', this.stage);
      void slide.offsetWidth;
      requestAnimationFrame(function () { slide.classList.add('is-on'); });
      prev.forEach(function (s) {
        setTimeout(function () { if (s !== slide) s.remove(); }, 1900);
      });
      if (item.blast) {
        setTimeout(function () { burst(innerWidth / 2, innerHeight * 0.44, 90, 13); }, 460);
        setTimeout(function () { rainConfetti(1200); }, 700);
      }
      if (item.sparkle) {
        setTimeout(function () { symbolRain('star', 4500); }, 500);
      }
      if (item.hearts) {
        setTimeout(function () { symbolRain('heart', 4500); }, 500);
      }
      this.progress((this.idx + 1) / (list.length + 1));
      this.idx++;
      this.timers.push(setTimeout(function () { self.next(); }, 3400));
    },

    placeholder: function (item) {
      var d = document.createElement('div');
      d.className = 'film__ph';
      d.innerHTML = '<b>♡</b><span>add this photo in /photos</span>';
      return d;
    },

    finish: function () {
      var self = this;
      this.progress(1);
      this.title.classList.add('is-on');
      this.timers.push(setTimeout(function () {
        self.close();
        rainConfetti(3000);
      }, 3600));
    },

    progress: function (p) { this.bar.style.width = (p * 100) + '%'; },

    stop: function (silent) {
      this.timers.forEach(clearTimeout); this.timers = [];
      this.el.classList.remove('is-visible');
      document.body.style.overflow = '';
      var el = this.el;
      if (this._hideT) { clearTimeout(this._hideT); this._hideT = null; }
      if (silent) {
        el.classList.remove('is-on');
        el.setAttribute('aria-hidden', 'true');
      } else {
        this._hideT = setTimeout(function () {
          el.classList.remove('is-on');
          el.setAttribute('aria-hidden', 'true');
          el.__hide = null;
        }, 700);
      }
    },

    close: function () {
      this.stop();
      this.open = false;
      if (Sound.current) Sound.track(pageTrack);
      this.stage.innerHTML = '';
      this.title.classList.remove('is-on');
      this.progress(0);
    }
  };

  function startFilm(auto) {
    var list = Film.slides();
    if (!list.length) return;
    Film.start(auto);
  }
  $('#filmBtn1').addEventListener('click', function () { startFilm(false); });
  $('#filmBtn2').addEventListener('click', function () { startFilm(false); });
  $('#filmClose').addEventListener('click', function () { Film.close(); });
  $('#filmSkip').addEventListener('click', function () { Film.close(); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && Film.open) Film.close();
  });

  /* ------------------------------------------------------------ observers */
  function debounce(fn, ms) {
    var t; return function () { clearTimeout(t); var a = arguments, s = this; t = setTimeout(function () { fn.apply(s, a); }, ms); };
  }

  function initReveal() {
    if (!('IntersectionObserver' in window)) {
      $$('.reveal').forEach(function (e) { e.classList.add('in'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    $$('.reveal, .tl-item, .star-card').forEach(function (e) { io.observe(e); });
  }

  function initSkyToggles() {
    var dark = ['#hero', '#finale', '#cake', '.gate'];
    var queued = false;
    function compute() {
      queued = false;
      var best = 0;
      dark.forEach(function (sel) {
        var el = $(sel); if (!el) return;
        var r = el.getBoundingClientRect();
        var vis = Math.max(0, Math.min(r.bottom, innerHeight) - Math.max(r.top, 0));
        if (vis > best) best = vis;
      });
      skyOn = best > innerHeight * 0.35;
    }
    window.addEventListener('scroll', function () {
      if (!queued) { queued = true; requestAnimationFrame(compute); }
    }, { passive: true });
    compute();
  }

  var pageTrack = 'f-child';

  function initAudioZones() {
    if (!('IntersectionObserver' in window)) return;
    var ratios = {};
    var secs = $$('[data-track]').filter(function (el) { return el.id !== 'journey'; });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        ratios[en.target.id] = en.isIntersecting ? en.intersectionRatio : 0;
        if (!en.isIntersecting) return;
        var best = null, bestR = 0;
        Object.keys(ratios).forEach(function (k) {
          if (ratios[k] > bestR) { bestR = ratios[k]; best = k; }
        });
        if (best && bestR > 0.3) {
          pageTrack = document.getElementById(best).getAttribute('data-track');
          if (!Film.open) Sound.track(pageTrack);
        }
      });
    }, { threshold: [0, .3, .5, .75] });
    secs.forEach(function (el) { io.observe(el); });

    // the journey timeline changes era card by card
    var items = $$('.tl-item');
    if (items.length) {
      var io2 = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting || en.intersectionRatio < 0.55) return;
          var era = en.target.getAttribute('data-era');
          if (!era) return;
          pageTrack = era;
          if (!Film.open) Sound.track(era, 'timeline');
        });
      }, { threshold: [0.55, 0.8] });
      items.forEach(function (it) { io2.observe(it); });
    }
  }

  function initProgress() {
    var bar = $('#progressBar');
    function onScroll() {
      var h = document.documentElement;
      var max = h.scrollHeight - h.clientHeight;
      var p = max > 0 ? (h.scrollTop || document.body.scrollTop) / max : 0;
      bar.style.width = Math.min(100, p * 100) + '%';

      // timeline spine
      var tl = $('#timeline'), fill = $('#spineFill');
      if (tl && fill) {
        var r = tl.getBoundingClientRect();
        var start = innerHeight * 0.75;
        var prog = (start - r.top) / (r.height || 1);
        fill.style.height = Math.max(0, Math.min(1, prog)) * 100 + '%';
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ----------------------------------------------------------------- boot */
  function boot() {
    bindText();
    sizeSky(); sizeFx();
    drawSky(0);
    skyOn = true;
    fillStats();
    buildTimeline();
    buildStrip();
    buildBicker();
    buildMenu();
    buildBirthdays();
    buildConstellation();
    buildLetters();
    initSeal();
    buildCake();
    buildBalloons();
    initFinale();
    initReveal();
    initSkyToggles();
    initAudioZones();
    initProgress();
    window.addEventListener('resize', debounce(function () { sizeSky(); sizeFx(); drawLines(); }, 250));

    // pause the birthday song once the film auto-plays and finishes
    document.addEventListener('visibilitychange', function () {
      if (!Sound.ctx) return;
      if (document.hidden) { if (Sound.ctx.state === 'running') Sound.ctx.suspend(); }
      else if (!Sound.muted) Sound.ctx.resume();
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
