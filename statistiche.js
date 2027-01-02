/* Conteggio anonimo di visite e clic, senza cookie. I dati si leggono su GoatCounter con login.
   Il dominio apre il sito dentro una cornice (inoltro con mascheramento): senza allow_frame non conterebbe nulla. */
(() => {
  const conto = document.currentScript.dataset.conto;
  if (!conto) return;
  window.goatcounter = { endpoint: conto, allow_frame: true, no_events: true, path: '/', title: 'Visite al sito' };
  const s = document.createElement('script');
  s.async = true; s.src = 'conta.js';
  document.head.append(s);

  const conta = (path, title) => window.goatcounter.count?.({ path, title, event: true, referrer: '' });
  const pulito = t => (t || '').replace(/\s+/g, ' ').trim();
  const biglietto = { apri: 'apre il biglietto', prenota: 'prenota', 'instagram-locale': 'Instagram del locale', mappa: 'portami lì', calendario: 'salva la data', invita: 'invita amici' };

  const nome = e => {
    const a = e.closest('a,button');
    if (!a) return;
    const h = a.getAttribute('href') || '', li = a.closest('#tix li');
    if (li) {
      const cosa = a.dataset.clic || (a.matches('.apri') ? 'apri' : '');
      if (!cosa) return;
      const giorno = li.querySelector('time').getAttribute('datetime'), luogo = pulito(li.querySelector('.re h3').textContent);
      return [`biglietto-${giorno}-${cosa}`, `${luogo} ${giorno.split('-').reverse().slice(0, 2).join('/')}: ${biglietto[cosa] || cosa}`];
    }
    if (a.id == 'wa') return ['whatsapp', 'Scrivi su WhatsApp'];
    if (a.closest('#req .go')) return ['copia-messaggio', 'Copia il messaggio'];
    if (h.startsWith('tel:')) return ['telefono', 'Chiama Alessandro'];
    if (h.startsWith('mailto:')) return ['email', 'Scrivi una email'];
    if (a.id == 'tv') return ['video', 'Guarda il video su Instagram'];
    if (/instagram\.com/.test(h)) return ['instagram', 'Seguici su Instagram'];
    if (a.id == 'tec') return ['scheda-apri', 'Apri la scheda tecnica'];
    if (a.id == 'dl') return ['scheda-scarica', 'Scarica la scheda tecnica'];
    if (a.id == 'show') return ['show', 'Fai partire lo show'];
    if (a.closest('#gal')) return ['foto', 'Ingrandisci una foto'];
    if (a.closest('#ml') && h[0] == '#') return ['menu-' + h.slice(1), 'Menu: ' + pulito(a.textContent)];
  };
  const clic = e => {
    if (e.type == 'auxclick' && e.button != 1) return;
    const n = e.target.closest && nome(e.target);
    if (n) conta(...n);
  };
  document.addEventListener('click', clic, true);
  document.addEventListener('auxclick', clic, true);
})();
