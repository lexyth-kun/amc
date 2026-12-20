import { formatRupiah as rp } from '../utils/format';
import { estimate, type Line } from '../utils/team-estimate';

const builder = document.querySelector<HTMLElement>('.team-builder')!;
const presets = builder.querySelectorAll<HTMLButtonElement>('[data-preset]');
const amounts = builder.querySelectorAll<HTMLElement>('[data-amount]');
const consult = builder.querySelector<HTMLAnchorElement>('#team-consult')!;
const hint = builder.querySelector<HTMLElement>('#team-hint')!;
const defaultHint = hint.textContent;
const rows = Array.from(builder.querySelectorAll<HTMLElement>('.team-row'), row => ({
  check: row.querySelector<HTMLInputElement>('input[type=checkbox]')!,
  quantity: row.querySelector<HTMLInputElement>('input[type=number]')!,
  error: row.querySelector<HTMLElement>('.team-error')!,
  bill: builder.querySelector<HTMLElement>(`[data-item="${row.dataset.sku}"]`)!,
  name: row.querySelector('strong')!.textContent!,
  variant: row.querySelector('small')!.textContent!,
  regular: Number(row.dataset.regular),
}));

function update() {
  const lines: Line[] = [];
  for (const { check, quantity, error, bill, name, variant, regular } of rows) {
    quantity.disabled = bill.hidden = !check.checked;
    const invalid = check.checked && (!quantity.validity.valid || !Number.isSafeInteger(quantity.valueAsNumber * regular));
    error.hidden = !invalid;
    quantity.setAttribute('aria-describedby', invalid ? error.id : 'slot-hint');
    quantity.setAttribute('aria-invalid', String(invalid));
    if (!check.checked) continue;
    const slots = invalid ? NaN : quantity.valueAsNumber;
    const count = bill.querySelector('.line-qty')!;
    count.textContent = invalid ? '× ?' : '× ' + slots;
    count.toggleAttribute('data-long', slots > 999);
    bill.querySelector('b')!.textContent = invalid ? '…' : rp(slots * regular);
    lines.push({name, variant, slots, regular});
  }

  for (const preset of presets) {
    const keys = preset.dataset.preset!.split(',');
    const matches = rows.every(({check, quantity}) =>
      keys.includes(check.value) ? check.checked && quantity.valueAsNumber === 1 : !check.checked);
    preset.setAttribute('aria-pressed', String(matches));
  }
  const { amount, href } = estimate(lines, consult.dataset.contact!);
  for (const el of amounts) el.textContent = amount;
  if (href) {
    consult.href = href;
    consult.removeAttribute('aria-disabled');
    hint.textContent = defaultHint;
  } else {
    consult.removeAttribute('href');
    consult.setAttribute('aria-disabled', 'true');
    hint.textContent = lines.length ? 'Periksa jumlah slot. Gunakan bilangan bulat mulai dari 1.' : 'Pilih minimal satu layanan untuk membuat ringkasan WhatsApp.';
  }
}

function select(keys: string[]) {
  for (const {check, quantity} of rows) {
    check.checked = keys.includes(check.value);
    quantity.value = '1';
  }
  update();
}

for (const button of presets) button.addEventListener('click', () => select(button.dataset.preset!.split(',')));
builder.querySelector('#team-clear')!.addEventListener('click', () => select([]));
builder.addEventListener('input', update);
window.addEventListener('pageshow', update);
update();

const request = document.querySelector<HTMLFormElement>('#team-request')!;
request.addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(request);
  const message = [
    'Halo CS AMC, saya ingin minta penawaran Paket Tim.',
    'Aplikasi: ' + String(data.get('apps')).trim(),
    'Durasi: ' + data.get('months') + ' bulan',
    'Jumlah pengguna: ' + data.get('users') + ' orang',
    'Bisa bantu cek stok, total biaya dan garansi untuk satu invoice?',
  ].join('\n');
  const url = new URL(request.dataset.contact!);
  url.searchParams.set('text', message);
  window.location.assign(url.href);
});
request.hidden = false;
