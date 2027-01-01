import { abfahrtISO, lokal, planURL, verbindungen } from "./bahn-core.js?v=2";

const minute = 60000;

// Die Heimkehrfrist gilt in Berlin. Folgetag nach Kalender statt pauschal +24 h.
export function heimkehrfrist(start, uhrzeit) {
  const tag = lokal(start).slice(0, 10);
  let datum = tag;
  if (uhrzeit <= lokal(start).slice(11, 16)) {
    const d = new Date(tag + "T12:00:00Z");
    d.setUTCDate(d.getUTCDate() + 1);
    datum = d.toISOString().slice(0, 10);
  }
  const frist = abfahrtISO(datum, uhrzeit);
  if (Date.parse(frist) - Date.parse(start) > 1440 * minute)
    throw new Error("Die Rückkehr darf höchstens 24 Stunden nach der Abfahrt liegen.");
  return frist;
}

// Zu jedem Wohnort die spaeteste Abfahrt im gelieferten Ausschnitt.
// Die letzte Ankunft bestimmt den Beginn,
// die erste Heimfahrt das Ende. Das Ergebnis ist keine Verspaetungsprognose.
export function heimwegeVergleichen(reisen, listen, frist, minimum = 0) {
  if (!reisen.length || reisen.length !== listen.length ||
      reisen.some((r) => !r || !Number.isFinite(Date.parse(r.endTime))) ||
      !Number.isFinite(Date.parse(frist)))
    throw new Error("Für den Vergleich fehlen Ankunftszeiten oder die Heimkehrfrist.");
  const ankunft = Math.max(...reisen.map((r) => Date.parse(r.endTime)));
  const bis = Date.parse(frist);
  return [30, 45].map((puffer) => {
    const fahrten = listen.map((liste, i) => {
      if (reisen[i].identisch) return null;
      return liste.filter((f) =>
        Date.parse(f.startTime) >= ankunft &&
        Date.parse(f.endTime) >= Date.parse(f.startTime) &&
        Date.parse(f.endTime) <= bis - puffer * minute,
      ).sort((a, b) =>
        Date.parse(b.startTime) - Date.parse(a.startTime) ||
        Date.parse(a.endTime) - Date.parse(b.endTime) ||
        a.transfers - b.transfers,
      )[0] || null;
    });
    const fehlt = reisen.flatMap((r, i) => !r.identisch && !fahrten[i] ? [i] : []);
    const aktiv = fahrten.filter(Boolean);
    const basis = { puffer, fahrten, fehlt, ankunft };
    if (fehlt.length || !aktiv.length) return basis;
    const ab = Math.min(...aktiv.map((f) => Date.parse(f.startTime)));
    const zusammen = Math.floor((ab - ankunft) / minute);
    const reserve = Math.floor((bis - Math.max(...aktiv.map((f) => Date.parse(f.endTime)))) / minute);
    return { ...basis, ab, zusammen, reserve, rest: zusammen - minimum };
  });
}

// Erster Klick: eine Auskunft mit 30 Minuten Reserve je Rueckweg.
// Zweiter Klick: frueheren Ausschnitt nur fuer noch offene 45er-Verbindungen laden.
export async function pruefeHeimwege({ halt, personen, reisen, opt, frist, vorher,
  pruefeBudget, lade, signal, empfangen = () => null }) {
  const puffer = vorher ? 45 : 30;
  const zeit = new Date(Date.parse(frist) - puffer * minute).toISOString();
  const ankunft = Math.max(...reisen.map((r) => Date.parse(r.endTime)));
  if (Date.parse(zeit) < ankunft)
    throw new Error(`Schon die Ankunft lässt weniger als ${puffer} Minuten bis zur Heimkehrfrist.`);
  const listen = vorher ? vorher.listen.map((v) => [...v]) : personen.map(() => []);
  const abrufe = vorher ? vorher.abrufe.map((v) => [...v]) : personen.map(() => []);
  const urls = personen.flatMap((person, i) => {
    if (reisen[i].identisch || (vorher && !vorher.varianten[1].fehlt.includes(i))) return [];
    return [{ i, url: planURL(halt, person, { ...opt, zeit, arriveBy: true, vergleich: false }) }];
  });
  pruefeBudget(urls.map((x) => x.url));
  for (const { i, url } of urls) {
    signal.throwIfAborted();
    const daten = await lade(url, signal, true);
    signal.throwIfAborted();
    const neu = verbindungen(daten, zeit, opt.umstiege, true);
    const nummern = neu.map((_, n) => listen[i].length + n + 1);
    abrufe[i].push({ zeit: empfangen(url), bis: zeit, nummern });
    listen[i].push(...neu);
  }
  return { listen, abrufe, varianten: heimwegeVergleichen(reisen, listen, frist, opt.aufenthalt) };
}
