// Leser innholdet fra cases.json og tegner oversikten og detaljsidene.
// Tekstene endres i cases.json – denne filen trenger du sjelden å røre.

const state = { view: 'utvalgte', data: null };
let cameFromOverview = false;

const $ = (id) => document.getElementById(id);
const el = (tag, props = {}, ...children) => {
  const node = document.createElement(tag);
  Object.assign(node, props);
  children.forEach((c) => node.append(c));
  return node;
};
const link = (href, text) => el('a', { href, target: '_blank', rel: 'noopener', textContent: text });

function catNames(item) {
  const names = Object.fromEntries(state.data.kategorier.map((k) => [k.id, k.navn]));
  return item.kategorier.map((k) => names[k] || k).join(' · ');
}

function renderFilters() {
  const views = [{ id: 'utvalgte', navn: 'Utvalgte' }, ...state.data.kategorier, { id: 'alle', navn: 'Alle' }];
  $('filters').replaceChildren(...views.map((v) => {
    const b = el('button', { type: 'button', textContent: v.navn });
    b.setAttribute('aria-pressed', String(v.id === state.view));
    b.addEventListener('click', () => { state.view = v.id; renderOverview(); });
    return b;
  }));
}

function renderGrid() {
  const all = state.data.eksempler;
  const list = all.filter((c) =>
    state.view === 'alle' ? true : state.view === 'utvalgte' ? c.utvalgt : c.kategorier.includes(state.view));
  $('count').textContent = `Viser ${list.length} av ${all.length} eksempler`;
  $('grid').replaceChildren(...list.map((c) => el('article', { className: 'card sketch' },
    el('span', { className: 'label', textContent: catNames(c) }),
    el('h2', { textContent: c.tittel }),
    el('p', { textContent: c.ingress }),
    el('div', { className: 'more' }, el('a', { className: 'textbtn', href: '#' + c.id, textContent: 'Se mer →' })))));
}

function renderOverview() { renderFilters(); renderGrid(); }

function renderDetail(c) {
  $('d-cat').textContent = catNames(c);
  $('d-title').textContent = c.tittel;
  $('d-place').textContent = c.sted || '';
  $('d-lead').textContent = c.ingress;
  $('d-body').textContent = c.tekst || '';

  $('d-fig').hidden = !c.gif;
  if (c.gif) {
    $('d-gif').src = c.gif;
    $('d-gif').alt = c.gifTekst || '';
    $('d-cap').textContent = c.gifTekst ? '↑ ' + c.gifTekst : '';
  } else {
    $('d-gif').removeAttribute('src');
  }

  const tools = $('d-tools');
  tools.hidden = !c.verktoy;
  tools.replaceChildren(...(c.verktoy || []).map((t) => {
    if (t.lenker) {
      const parts = [t.navn + ': '];
      t.lenker.forEach((l, i) => { if (i) parts.push(', '); parts.push(link(l.lenke, l.tekst)); });
      return el('li', {}, ...parts);
    }
    return el('li', {}, t.lenke ? link(t.lenke, t.navn) : t.navn);
  }));

  const links = [];
  if (c.lenke) links.push(link(c.lenke, c.lenketekst || 'Les historien'));
  (c.lenker || []).forEach((l) => links.push(link(l.lenke, l.tekst)));
  if (c.video) links.push(link(c.video, 'Se videoen'));
  $('d-links').replaceChildren(...links);
}

// Adressen styrer visningen: #streik viser streike-caset, tom adresse viser oversikten.
// Da virker tilbakeknappen i nettleseren, og hvert case får sin egen lenke som kan deles.
function route() {
  const id = decodeURIComponent(location.hash.slice(1));
  const c = state.data.eksempler.find((e) => e.id === id);
  $('oversikt').hidden = !!c;
  $('detalj').hidden = !c;
  if (c) {
    renderDetail(c);
    document.title = `${c.tittel} – Vegard Iglebæk`;
    window.scrollTo(0, 0);
    $('d-title').focus({ preventScroll: true });
  } else {
    cameFromOverview = true;
    document.title = 'Vegard Iglebæk – portefølje';
  }
}

$('d-title').tabIndex = -1;
$('d-back').addEventListener('click', (e) => {
  e.preventDefault();
  if (cameFromOverview) history.back();
  else { history.pushState(null, '', location.pathname + location.search); route(); }
});
window.addEventListener('hashchange', route);

fetch('cases.json')
  .then((r) => r.json())
  .then((data) => { state.data = data; renderOverview(); route(); })
  .catch(() => { $('count').textContent = 'Kunne ikke laste eksemplene. Sjekk at cases.json er gyldig.'; });
