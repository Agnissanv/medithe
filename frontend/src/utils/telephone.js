// Un numéro faux = une commande perdue. En Côte d'Ivoire : 10 chiffres (01, 05, 07 mobiles ; 21, 25, 27 fixes).
// Les autres pays saisissent leur indicatif (+221…, 00226…).
export function telephoneValide(saisie) {
  const brut = String(saisie || '').trim();
  if (!/^\+?[0-9()\s.-]+$/.test(brut)) return false;
  let chiffres = brut.replace(/\D/g, '');
  const international = brut.startsWith('+') || chiffres.startsWith('00');
  if (chiffres.startsWith('00')) chiffres = chiffres.slice(2);
  if (/^(\d)\1+$/.test(chiffres)) return false;
  if (chiffres.startsWith('225') && chiffres.length === 13) chiffres = chiffres.slice(3);
  else if (international) return !chiffres.startsWith('225') && chiffres.length >= 10 && chiffres.length <= 15;
  return /^(0[157]|2[157])\d{8}$/.test(chiffres);
}

export const MESSAGE_TELEPHONE = 'Numéro invalide. Exemple : 07 00 00 00 00 (hors Côte d’Ivoire, commencez par + et l’indicatif)';
