/**
 * E-maily hráčů jsou v uzlu /roomEmails, který smí číst jen správce (spoluhráč je vidět nesmí).
 * Pro zobrazení v administraci je doplní k místnostem. Starší místnosti mají e-mail ještě přímo v sobě.
 */
export function mergeRoomEmails(rooms, roomEmails) {
  const merged = {};
  Object.entries(rooms || {}).forEach(([roomId, room]) => {
    const emails = roomEmails?.[roomId] || {};
    const players = { ...(room.players || {}) };
    ['animal1', 'animal2'].forEach((key) => {
      if (emails[key]) players[key] = { ...(players[key] || {}), email: emails[key] };
    });
    merged[roomId] = { ...room, players };
  });
  return merged;
}
