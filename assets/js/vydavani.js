/* Postupné vydávání na ostrém webu (_data/vydani.yml).
   Dějiny a příběhy, které ještě nevyšly, jsou zamčené se štítkem „Připravujeme“.
   V betě (beta.*) se nezamyká nic – tam je vždy všechno. */
(function () {
  'use strict';
  var V = window.KV_VYDANI || { vydano: [], pripravujeme: {} };
  var beta = document.documentElement.classList.contains('beta');
  var HLIDANE = /^(prolog|kap-\d+|letka)$/;
  function vydano(id) { return V.vydano.indexOf(id) >= 0; }
  function hlidane(id, pribeh) { return pribeh || HLIDANE.test(id); }
  function zamceno(id, pribeh) { return !beta && !!id && hlidane(id, pribeh) && !vydano(id); }
  window.kvZamceno = zamceno;
  function datum(s) { var d = new Date(s + 'T12:00:00'); return isNaN(d) ? '' : d.toLocaleDateString('cs-CZ', { weekday: 'long', day: 'numeric', month: 'numeric' }); }
  function info(id) {
    var p = (V.pripravujeme || {})[id] || {};
    var t = p.youtube ? 'Na YouTube už teď' + (p.web_od ? ' · na webu od ' + datum(p.web_od) : '') : (p.web_od ? 'Na webu od ' + datum(p.web_od) : 'Připravujeme');
    return { text: t, youtube: p.youtube || '' };
  }
  var oznac = function () {
    // Položky v seznamech (Dějiny, Příběhy, úvodní stránka)
    [].forEach.call(document.querySelectorAll('[data-vydani]'), function (el) {
      var id = el.getAttribute('data-vydani'), pribeh = el.hasAttribute('data-pribeh');
      if (!zamceno(id, pribeh) || el.classList.contains('zamceno')) return;
      el.classList.add('zamceno');
      var i = info(id), st = document.createElement('p');
      st.className = 'zam-stitek'; st.textContent = i.text;
      if (i.youtube) { var a = document.createElement('a'); a.href = i.youtube; a.target = '_blank'; a.rel = 'noopener'; a.textContent = ' ▶ Pustit na YouTube'; st.appendChild(a); }
      (el.querySelector('h2,h3') || el).insertAdjacentElement('afterend', st);
      var odkazy = el.tagName === 'A' ? [el] : [].slice.call(el.querySelectorAll('a'));
      odkazy.forEach(function (a) { if (a.closest('.zam-stitek')) return; a.removeAttribute('href'); a.setAttribute('aria-disabled', 'true'); a.tabIndex = -1; a.removeAttribute('data-rozbalit'); });
    });
    // Příběhy: zamčené přesunout z „K poslechu“ do „Připravujeme“
    var nadp = [].filter.call(document.querySelectorAll('h2.pri-nadpis'), function (h) { return /Připravujeme/.test(h.textContent); })[0];
    var cil = nadp && nadp.nextElementSibling;
    if (cil && cil.classList.contains('pri-mrizka')) {
      [].slice.call(document.querySelectorAll('.pri-karta.zamceno')).reverse().forEach(function (k) { if (k.parentNode !== cil) cil.insertBefore(k, cil.firstChild); });
    }
    // Úvodní stránka: „Rozposloucháno“ u zamčené kapitoly skrýt
    var box = document.getElementById('pokracovat'), ba = box && box.querySelector('a');
    if (ba && ba.getAttribute('href')) {
      var pid = (ba.getAttribute('href').split('#')[1] || '').split('@')[0];
      var web = /^web-/.test(pid);
      if (pid && zamceno(web ? pid.slice(4) : pid, web)) {
        box.querySelector('.nadtitul').textContent = 'Začni tady'; box.querySelector('h2').textContent = 'I. Hvězdy na dosah';
        box.querySelector('.dp-stav').textContent = 'První kvantový pohon a terraformace Marsu.';
        var pr = box.querySelector('.dp-prubeh i'); if (pr) pr.style.width = '0';
        ba.textContent = '▶ Přehrát'; ba.href = (document.body.dataset.zaklad || '/') + 'archiv/#kap-1';
      }
    }
    // Celá stránka kapitoly nebo příběhu
    var m = document.querySelector('[data-vydani-stranka]'), main = document.querySelector('main');
    if (!main) return;
    var id = m && m.getAttribute('data-vydani-stranka'), pr = m && m.hasAttribute('data-pribeh');
    main.classList.toggle('stranka-zamcena', !!(m && zamceno(id, pr)));
    document.documentElement.classList.remove('stranka-zamcena');
    var panel = main.querySelector('.zamceno-panel');
    if (main.classList.contains('stranka-zamcena') && !panel) {
      var i = info(id), Z = document.body.dataset.zaklad || '/';
      panel = document.createElement('section'); panel.className = 'zamceno-panel blok uzky';
      panel.innerHTML = '<p class="nadtitul">Připravujeme</p><h1></h1><p class="perex">Tahle část kroniky ještě nevyšla. Nejdřív ji pustíme na YouTube a pak ji zveřejníme i tady.</p><p class="zp-info"></p><p><a class="tlacitko plne" href="' + Z + (pr ? 'pribehy/' : 'dejiny/') + '">' + (pr ? 'Zpět na Příběhy' : 'Zpět na Dějiny') + '</a></p>';
      var h = main.querySelector('h1'); panel.querySelector('h1').textContent = h ? h.textContent : '';
      var zi = panel.querySelector('.zp-info'); zi.textContent = i.text === 'Připravujeme' ? '' : i.text;
      if (i.youtube) { var a = document.createElement('a'); a.href = i.youtube; a.target = '_blank'; a.rel = 'noopener'; a.textContent = ' ▶ Pustit na YouTube'; zi.appendChild(a); }
      main.insertBefore(panel, main.firstChild);
    }
  };
  /* V betě: u všeho, co na ostrém webu ještě není, tlačítko „Vydat na ostrý web“ (otevře bota s připraveným příkazem). */
  var BOT = 'https://t.me/Kronika_Sef_bot?start=vydat_';
  function betaTlacitka() {
    if (!beta) return;
    [].forEach.call(document.querySelectorAll('[data-vydani]'), function (el) {
      var id = el.getAttribute('data-vydani'), pr = el.hasAttribute('data-pribeh');
      if (!id || !hlidane(id, pr) || vydano(id) || el.querySelector('.beta-vydat') || el.tagName === 'A') return;
      var p = document.createElement('p'); p.className = 'beta-vydat';
      p.innerHTML = 'Na ostrém webu: připravujeme · <a target="_blank" rel="noopener">Vydat na ostrý web →</a>';
      p.querySelector('a').href = BOT + id;
      (el.querySelector('h2,h3') || el).insertAdjacentElement('afterend', p);
    });
    var m = document.querySelector('[data-vydani-stranka]'), main = document.querySelector('main');
    if (m && main && !main.querySelector('.beta-vydat')) {
      var id = m.getAttribute('data-vydani-stranka'), pr = m.hasAttribute('data-pribeh');
      if (hlidane(id, pr) && !vydano(id)) {
        var p = document.createElement('p'); p.className = 'beta-vydat blok uzky';
        p.innerHTML = 'Na ostrém webu je zatím zamčené („Připravujeme“). <a target="_blank" rel="noopener">Vydat na ostrý web →</a>';
        p.querySelector('a').href = BOT + id; main.insertBefore(p, main.firstChild);
      }
    }
  }
  var oznac0 = oznac; oznac = function () { oznac0(); betaTlacitka(); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', oznac); else oznac();
  document.addEventListener('kronika:stranka', oznac);
})();
