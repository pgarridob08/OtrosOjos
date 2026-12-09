/* Otros Ojos · lectura en voz alta con la voz del teléfono (Web Speech API).
   - Recorridos (#t y #d): botón «Escuchar este paso» y opción de leer cada paso al avanzar.
   - Portada y hojas: botón «Escuchar» en cada bloque marcado con data-voz. */
(function () {
  var synth = window.speechSynthesis;
  if (!synth || typeof SpeechSynthesisUtterance === 'undefined') return;

  var voz = null, activo = null, cola = 0;
  function elegirVoz() {
    var vs = synth.getVoices().filter(function (v) { return /^es/i.test(v.lang); });
    var pref = ['es-CL', 'es-419', 'es-US', 'es-MX', 'es-AR', 'es-CO', 'es-ES'];
    for (var i = 0; i < pref.length; i++) {
      var v = vs.filter(function (x) { return x.lang.replace('_', '-').toLowerCase() === pref[i].toLowerCase(); })[0];
      if (v) { voz = v; return; }
    }
    voz = vs[0] || null;
  }
  elegirVoz();
  if (synth.onvoiceschanged !== undefined) synth.onvoiceschanged = elegirVoz;

  function limpiar(t) {
    return (t || '')
      .replace(/[←→↑↓·•]/g, ', ')
      .replace(/\bAv\.\s/g, 'Avenida ')
      .replace(/\bN°\s?/g, 'número ')
      .replace(/\bL(\d)\b/g, 'Línea $1')
      .replace(/\s*\n+\s*/g, '. ')
      .replace(/\s{2,}/g, ' ')
      .replace(/(\.\s*){2,}/g, '. ')
      .trim();
  }
  function frases(t) { return (limpiar(t).match(/[^.!?;]+[.!?;]*/g) || []).map(function (f) { return f.replace(/^[\s,.]+/, '').trim(); }).filter(function (f) { return /[0-9A-Za-zÁÉÍÓÚÑáéíóúñ]/.test(f); }); }

  function detener() {
    cola++;
    synth.cancel();
    if (activo) { pintar(activo, false); activo = null; }
  }
  function hablar(texto, boton) {
    detener();
    var id = cola, partes = frases(texto);
    if (!partes.length) return;
    activo = boton || null;
    if (activo) pintar(activo, true);
    partes.forEach(function (f, i) {
      var u = new SpeechSynthesisUtterance(f.trim());
      u.lang = voz ? voz.lang : 'es-CL';
      if (voz) u.voice = voz;
      u.rate = 0.9;
      if (i === partes.length - 1) u.onend = function () { if (id === cola && activo) { pintar(activo, false); activo = null; } };
      synth.speak(u);
    });
  }

  var ICONO = '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z"/><path class="ondas" d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/><rect class="alto" x="15" y="9" width="6" height="6" rx="1" style="display:none"/></svg>';
  var css = document.createElement('style');
  css.textContent =
    '.voz{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:52px;padding:8px 20px;border-radius:999px;border:3px solid #675029;background:#fff;color:#2B2320;font:inherit;font-weight:700;font-size:19px;cursor:pointer;line-height:1.2}' +
    '.voz svg{color:#80294E;flex:none}.voz:hover{background:#F5F1EA}' +
    '.voz[aria-pressed="true"]{background:#80294E;border-color:#80294E;color:#fff}.voz[aria-pressed="true"] svg{color:#fff}' +
    '.voz[aria-pressed="true"] .ondas{display:none}.voz[aria-pressed="true"] .alto{display:block!important}' +
    '.voz:focus-visible{outline:4px solid #D5B009;outline-offset:2px;box-shadow:0 0 0 8px #2B2320}' +
    '.vozauto{display:flex;align-items:center;gap:12px;min-height:44px;font-size:18px;font-weight:700;margin:6px 0 0;cursor:pointer}' +
    '.vozauto input{width:28px;height:28px;accent-color:#80294E;flex:none;margin:0}' +
    '.vozfila{display:flex;flex-wrap:wrap;align-items:center;gap:8px 16px;margin:10px 0}';
  document.head.appendChild(css);

  function pintar(b, on) {
    b.setAttribute('aria-pressed', on ? 'true' : 'false');
    var l = b.querySelector('.lbl');
    if (l) l.textContent = on ? 'Detener' : b.getAttribute('data-lbl');
  }
  function boton(etiqueta, obtenerTexto) {
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'voz'; b.setAttribute('aria-pressed', 'false');
    b.setAttribute('data-lbl', etiqueta);
    b.innerHTML = ICONO + '<span class="lbl">' + etiqueta + '</span>';
    b.addEventListener('click', function () {
      if (b.getAttribute('aria-pressed') === 'true') { detener(); return; }
      hablar(obtenerTexto(), b);
    });
    return b;
  }
  function textoDe(el) {
    var out = [];
    (function rec(n) {
      if (n.nodeType === 3) { out.push(n.textContent); return; }
      if (n.nodeType !== 1) return;
      var tag = n.tagName;
      if (/^(SCRIPT|STYLE|SVG|BUTTON|NOSCRIPT)$/i.test(tag) || n.hidden || n.getAttribute('aria-hidden') === 'true' || n.classList.contains('voz') || n.classList.contains('vozfila') || n.classList.contains('btn') || n.classList.contains('tile') || n.classList.contains('acc') || n.classList.contains('barra')) return;
      var cs = getComputedStyle(n);
      if (cs.display === 'none' || cs.visibility === 'hidden') return;
      if (tag === 'IMG') { if (n.alt) out.push('. ' + n.alt + '. '); return; }
      var bloque = /^(P|H1|H2|H3|H4|H5|LI|DIV|SECTION|ARTICLE|A|SMALL|STRONG|B)$/.test(tag);
      for (var c = n.firstChild; c; c = c.nextSibling) rec(c);
      if (bloque) out.push('\n');
    })(el);
    return out.join(' ');
  }

  window.addEventListener('pagehide', detener);
  document.addEventListener('visibilitychange', function () { if (document.hidden) detener(); });

  // ---- Recorridos paso a paso
  var t = document.getElementById('t'), d = document.getElementById('d'), c = document.getElementById('c');
  if (t && d && c && document.querySelector('.phone')) {
    var auto = false;
    try { auto = localStorage.getItem('oo-voz-auto') === '1'; } catch (e) {}
    function textoPaso() {
      var partes = [c.textContent, t.textContent, d.textContent];
      ['e', 'k', 'v', 'g', 'm'].forEach(function (id) {
        var x = document.getElementById(id);
        if (x && !x.hidden && x.offsetParent !== null && x.textContent.trim()) partes.push(textoDe(x));
      });
      var ch = document.getElementById('ch');
      if (ch && !ch.hidden) partes.push('Elige tu camino. ' + textoDe(ch).replace(/\n/g, '. '));
      return partes.join('. ');
    }
    var fila = document.createElement('div'); fila.className = 'vozfila'; fila.style.order = getComputedStyle(d).order;
    var b = boton('Escuchar este paso', textoPaso);
    var lab = document.createElement('label'); lab.className = 'vozauto';
    lab.innerHTML = '<input type="checkbox"' + (auto ? ' checked' : '') + '> Leer cada paso al avanzar';
    fila.appendChild(b); fila.appendChild(lab);
    var ancla = d;
    ancla.parentNode.insertBefore(fila, ancla.nextSibling);
    lab.querySelector('input').addEventListener('change', function (e) {
      auto = e.target.checked;
      try { localStorage.setItem('oo-voz-auto', auto ? '1' : '0'); } catch (er) {}
      if (auto) hablar(textoPaso(), b); else detener();
    });
    var ultimo = c.textContent + t.textContent;
    new MutationObserver(function () {
      var ahora = c.textContent + t.textContent;
      if (ahora === ultimo) return;
      ultimo = ahora;
      detener();
      if (auto) setTimeout(function () { hablar(textoPaso(), b); }, 150);
    }).observe(document.querySelector('main') || document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['hidden'] });
    return;
  }

  // ---- Portada y hojas: bloques marcados con data-voz
  var bloques = document.querySelectorAll('[data-voz]');
  bloques.forEach(function (el) {
    var etq = el.getAttribute('data-voz') || 'Escuchar';
    var fuente = el.getAttribute('data-voz-de');
    var b = boton(etq, function () {
      if (fuente) return Array.prototype.map.call(document.querySelectorAll(fuente), textoDe).join('. ');
      return textoDe(el);
    });
    var donde = el.hasAttribute('data-voz-aqui') ? el : el.querySelector('[data-voz-aqui]');
    if (donde) donde.appendChild(b);
    else { var f = document.createElement('div'); f.className = 'vozfila'; f.appendChild(b); el.insertBefore(f, el.firstElementChild ? el.firstElementChild.nextSibling : null); }
  });
})();
