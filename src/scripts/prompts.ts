const hub = document.querySelector<HTMLElement>('.prompt-hub')!;
const search = hub.querySelector('search')!;
const query = hub.querySelector<HTMLInputElement>('#prompt-query')!;
const buttons = search.querySelectorAll<HTMLButtonElement>('button[data-kind]');
const count = hub.querySelector<HTMLElement>('#prompt-count')!;
const empty = hub.querySelector<HTMLElement>('#prompt-empty')!;
const normalize = (value: string) => value.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const entries = Array.from(hub.querySelectorAll<HTMLElement>('.prompt-item'), card => ({
  card, words: normalize([card.id,...Array.from(card.querySelectorAll('.prompt-tag,h2,p,pre'),node=>node.textContent)].join(' ')),
}));
let category = 'all';
function filter(kind: string) {
  category = kind;
  const terms = normalize(query.value).split(' ');
  let visible = 0;
  for (const {card,words} of entries) {
    card.hidden = (kind !== 'all' && card.dataset.kind !== kind) || !terms.every(term => words.includes(term));
    if (!card.hidden) visible++;
  }
  buttons.forEach(btn => btn.setAttribute('aria-pressed', String(btn.dataset.kind === kind)));
  count.textContent = visible+' hasil';
  empty.hidden = visible !== 0;
}
buttons.forEach(btn => btn.addEventListener('click', () => filter(btn.dataset.kind!)));
query.addEventListener('input', () => filter(category));
empty.querySelector('button')!.addEventListener('click', () => {
  query.value = '';
  filter('all');
  query.focus();
});
search.hidden = false;

// Preserve the exact Markdown including blank lines, even in a closed preview.
async function copy(text: string, button: HTMLButtonElement) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const field = document.createElement('textarea');
    field.readOnly = true;
    field.className = 'sr';
    field.value = text;
    document.body.append(field);
    try {
      field.focus({preventScroll:true});
      field.select();
      return document.execCommand('copy');
    } catch {
      return false;
    } finally {
      field.remove();
      button.focus({preventScroll:true});
    }
  }
}

for (const {card} of entries) {
  const button = card.querySelector<HTMLButtonElement>('[data-copy]')!;
  const content = document.getElementById(button.dataset.copy!)!;
  const status = card.querySelector<HTMLElement>('[role=status]')!;
  const icon = button.querySelector('use')!;
  let timer: number;
  button.hidden = false;
  button.addEventListener('click', async () => {
    const ok = await copy(content.textContent!, button);
    clearTimeout(timer);
    icon.setAttribute('href','/sky/icons.svg#'+(ok ? 'Check' : 'Copy'));
    status.textContent = ok ? 'Tersalin!' : 'Salin manual dari pratinjau yang terbuka.';
    if (!ok) {
      card.querySelector('details')!.open = true;
      window.getSelection()?.selectAllChildren(content);
    }
    timer = window.setTimeout(() => {
      status.textContent = '';
      icon.setAttribute('href','/sky/icons.svg#Copy');
    },ok ? 2300 : 7000);
  });
}
