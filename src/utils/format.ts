export function formatRupiah(amount: number): string {
  const safe = Math.max(0, Math.round(amount));
  const grouped = safe.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return `Rp${grouped}`;
}
