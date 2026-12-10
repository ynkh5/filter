// Filter – kleine Interaktionen (Menü, Leistungs-Kacheln, Werte)
document.documentElement.classList.remove('no-js');

// Mobiles Menü
(function () {
  var toggle = document.querySelector('.menu-toggle');
  var nav = document.getElementById('hauptmenue');
  if (!toggle || !nav) return;
  function setOpen(open) {
    toggle.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
  }
  toggle.addEventListener('click', function () {
    setOpen(toggle.getAttribute('aria-expanded') !== 'true');
  });
  nav.addEventListener('click', function (e) {
    if (e.target.closest('a')) setOpen(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') setOpen(false);
  });
})();

// Leistungs-Kacheln aufklappen
document.querySelectorAll('.offer-toggle').forEach(function (btn) {
  btn.addEventListener('click', function () {
    var card = btn.closest('.offer');
    var open = !card.classList.contains('is-open');
    card.classList.toggle('is-open', open);
    btn.setAttribute('aria-expanded', String(open));
  });
});

// Werte: Kachel wählen, Text darunter zeigen
(function () {
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.values [role="tab"]'));
  var panel = document.getElementById('panel-werte');
  var tpl = document.getElementById('werte-texte');
  if (!tabs.length || !panel || !tpl) return;
  function select(tab, focus) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
    });
    var text = tpl.content.querySelector('[data-for="' + tab.id + '"]');
    panel.querySelector('h3').textContent = tab.textContent.trim();
    panel.querySelector('p').innerHTML = text ? text.innerHTML : '';
    panel.setAttribute('aria-labelledby', tab.id);
    if (focus) tab.focus();
  }
  tabs.forEach(function (tab, i) {
    tab.addEventListener('click', function () { select(tab, false); });
    tab.addEventListener('keydown', function (e) {
      var next = null;
      if (e.key === 'ArrowRight') next = tabs[(i + 1) % tabs.length];
      if (e.key === 'ArrowLeft') next = tabs[(i - 1 + tabs.length) % tabs.length];
      if (e.key === 'Home') next = tabs[0];
      if (e.key === 'End') next = tabs[tabs.length - 1];
      if (next) { e.preventDefault(); select(next, true); }
    });
  });
})();
