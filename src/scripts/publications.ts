const form = document.querySelector<HTMLFormElement>('#filters')!;
const toggle = document.getElementById('show-filters')!;
const fields = document.getElementById('advanced')!;
const reset = form.querySelector<HTMLButtonElement>('.reset')!;
const count = document.querySelector<HTMLElement>('h1 .count')!;
const empty = document.querySelector<HTMLElement>('#results .empty')!;
const years = document.querySelectorAll<HTMLElement>('#results .year');
const categories = document.querySelectorAll<HTMLElement>('#results .category');
const filters = ['scope', 'year', 'topic', 'member'];
const paperCount = (total: number) => total + (total === 1 ? ' paper' : ' papers');
const normal = (text: string) => text.normalize('NFKC').toLowerCase().replace(/[.,]/g, '');
const papers = Array.from(document.querySelectorAll<HTMLElement>('.paper'), el => ({
  el,
  category: el.closest<HTMLElement>('.category')!.id,
  text: normal(el.dataset.search!),
  topics: el.dataset.topics!.split(' '),
  members: el.dataset.members!.split(' '),
}));

function expand(open: boolean) {
  fields.hidden = !open;
  toggle.setAttribute('aria-expanded', String(open));
}

function apply() {
  const values = new FormData(form);
  const param = (key: string) => String(values.get(key) ?? '').trim();
  const query = normal(param('q')).split(/\s+/);
  const scope = param('scope'), year = param('year');
  const topic = param('topic'), member = param('member');
  const active = filters.filter(key => param(key)).length;
  const filtering = active > 0 || !!param('q');
  let total = 0;
  for (const { el, category, text, topics, members } of papers) {
    const visible = (!year || year === el.dataset.year) &&
      (!scope || scope === category) &&
      (!topic || topics.includes(topic)) &&
      (!member || members.includes(member)) &&
      query.every(word => text.includes(word));
    el.hidden = !visible;
    if (visible) total++;
  }
  for (const group of years) group.hidden = !group.querySelector('.paper:not([hidden])');
  for (const group of categories) {
    const matches = group.querySelectorAll('.paper:not([hidden])').length;
    group.hidden = filtering && matches === 0;
    group.querySelector('.count')!.textContent = paperCount(matches);
  }
  count.textContent = paperCount(total);
  empty.hidden = !filtering || total > 0;
  toggle.querySelector('.filter-count')!.textContent = active ? '(' + active + ')' : '';
  reset.hidden = !filtering;
  const url = new URL(location.href);
  url.searchParams.delete('kind');
  for (const key of ['q', ...filters]) {
    if (param(key)) url.searchParams.set(key, param(key));
    else url.searchParams.delete(key);
  }
  if (location.protocol !== 'file:') history.replaceState(null, '', url);
}

const initial = new URLSearchParams(location.search);
if (initial.get('scope') === 'international' && initial.has('kind')) {
  initial.set('scope', 'international-' + initial.get('kind'));
}
for (const element of form.querySelectorAll('input,select')) {
  if (!(element instanceof HTMLInputElement || element instanceof HTMLSelectElement)) continue;
  const value = initial.get(element.name);
  if (!value) continue;
  if (element instanceof HTMLSelectElement) {
    if (Array.from(element.options).some(option => option.value === value)) element.value = value;
  } else element.value = value;
}
expand(filters.some(key => initial.has(key)));
toggle.addEventListener('click', () => expand(fields.hidden));
form.addEventListener('input', apply);
form.addEventListener('submit', event => { event.preventDefault(); apply(); });
form.addEventListener('reset', () => {
  // The browser restores the fields after the reset event has finished.
  requestAnimationFrame(() => {
    apply();
    form.querySelector('input')!.focus();
  });
});
form.hidden = false;
apply();
