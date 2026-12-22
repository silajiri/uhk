/**
 * Ošetří hodnotu pro bezpečné vložení do HTML (text i atributy).
 * Vše, co pochází z databáze nebo od hráčů, musí před vložením přes innerHTML projít touto funkcí.
 */
export function escapeHtml(value) {
  if (value === null || value === undefined) return '';
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}
