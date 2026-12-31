/* Everything stays in this tab. The unfiltered bibliography is in index.html. */
(() => {
  'use strict';
  const $ = selector => document.querySelector(selector);
  const menu = $('#menu'), nav = $('#nav');
  const sections = Array.from(nav.querySelectorAll('a'), link => [link,$(link.hash)]);
  menu.hidden = false;
  function expand(open) {
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  }
  menu.addEventListener('click', () => expand(menu.getAttribute('aria-expanded') === 'false'));
  document.addEventListener('click', e => { if (!menu.contains(e.target)) expand(false); });
  document.addEventListener('focusin', e => { if (!e.target.closest('.bar')) expand(false); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
      expand(false); menu.focus();
    }
  });
  const narrow = matchMedia('(max-width: 800px)');
  narrow.addEventListener('change', () => expand(false));
  function markSection() {
    let current = sections[0][0];
    for (const [link, section] of sections) {
      if (section.getBoundingClientRect().top <= 114) current = link;
    }
    if (window.innerHeight + scrollY >= document.documentElement.scrollHeight - 3)
      current = sections[sections.length-1][0];
    for (const [link] of sections) {
      if (link === current) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  }
  window.addEventListener('scroll', markSection, {passive:true});
  window.addEventListener('resize', markSection);
  window.addEventListener('load', markSection);
  const selected = $('#selected'), all = $('#all'), topic = $('#topic'), search = $('#query');
  const results = $('#results'), more = $('#more'), reset = $('#reset');
  const normal = text => text.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
    .replace(/[’']/g,'').replace(/[^a-z0-9]+/g,' ').trim();
  const records = [...document.querySelectorAll('.papers li')].map(row => ({
    row,
    featured: row.hasAttribute('data-selected'),
    topics: row.dataset.topics.split(' '),
    text: normal(row.textContent + ' ' + [...row.querySelectorAll('a')].map(a=>a.href).join(' '))
  }));
  const batch = 8;
  let featured = true, limit = batch;
  $('.switch').hidden = $('.filters').hidden = false;
  all.textContent = 'All papers (' + records.length + ')';
  function render() {
    const terms = normal(search.value).split(' ');
    const matches = [];
    for (const item of records) {
      const match = (!featured || item.featured) && (!topic.value || item.topics.includes(topic.value))
        && terms.every(term => item.text.includes(term));
      if (match) matches.push(item.row);
      item.row.hidden = !match || matches.length > limit;
    }
    const count = matches.length;
    const visible = Math.min(count,limit);
    const filtered = Boolean(search.value || topic.value);
    selected.setAttribute('aria-pressed',String(featured));
    all.setAttribute('aria-pressed',String(!featured));
    $('.summary').hidden = featured;
    reset.hidden = !filtered;
    results.textContent = !count ? 'No matching papers. Try a different author, topic or year.'
      : 'Showing ' + visible + ' of ' + count + (count === 1 ? ' paper' : ' papers');
    more.hidden = visible >= count;
    more.textContent = 'Show ' + Math.min(batch,count-visible) + (count-visible === 1 ? ' more paper' : ' more papers');
    markSection();
    return matches;
  }
  function showLibrary(picks,filter='') {
    search.value = ''; topic.value = filter; limit = batch;
    featured = picks; render();
  }
  selected.onclick = () => showLibrary(true);
  all.onclick = () => showLibrary(false);
  reset.onclick = () => {showLibrary(false);search.focus({preventScroll:true});};
  function filter() {featured = false; limit = batch; render();}
  search.addEventListener('input', filter);
  topic.addEventListener('change', filter);
  more.onclick = () => {
    const start = limit;
    limit += batch;
    const matches = render();
    const first = matches[start].querySelector('a');
    first.focus({preventScroll:true});
    matches[start].scrollIntoView({block:'start'});
  };
  document.querySelectorAll('[data-filter]').forEach(link => {
    const name = topic.querySelector('option[value="' + link.dataset.filter + '"]').textContent;
    link.setAttribute('aria-label','Related papers on ' + name);
    link.addEventListener('click', () => showLibrary(false,link.dataset.filter));
  });
  render();
})();
