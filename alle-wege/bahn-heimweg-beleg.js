// Nur die fuer die Gegenprobe benoetigten Felder. Niemals rohe Reiseobjekte,
// Namen, Halte, Koordinaten, Routenkennungen oder Dienst-URLs serialisieren.
import { MODI, ZEITZONE } from "./bahn-core.js?v=2";

function iso(t) {
  if (t == null || !Number.isFinite(new Date(t).getTime())) return null;
  return new Date(t).toISOString();
}

function fahrt(f, i) {
  return {
    nr: i + 1,
    ab: iso(f.startTime),
    an: iso(f.endTime),
    umstiege: f.transfers,
    abschnitte: f.legs.map((l) => ({
      verkehr: l.mode === "WALK" || MODI.includes(l.mode) ? l.mode : null,
      ab: iso(l.startTime),
      an: iso(l.endTime),
      planAb: iso(l.scheduledStartTime),
      planAn: iso(l.scheduledEndTime),
      echtzeit: typeof l.realTime === "boolean" ? l.realTime : null,
    })),
  };
}

function wahl(liste, gewaehlt, heim, grenze) {
  if (heim) return { status: "vor Ort", nr: null };
  if (!gewaehlt) return { status: "im Ausschnitt offen", nr: null };
  const verfuegbar = liste.filter((f) =>
    Date.parse(f.startTime) > Date.parse(gewaehlt.startTime) &&
    Date.parse(f.endTime) <= Date.parse(grenze),
  );
  return {
    status: "im Ausschnitt",
    nr: liste.indexOf(gewaehlt) + 1,
    spaetereOptionenBisFrist: verfuegbar.map((f) => liste.indexOf(f) + 1),
  };
}

// Die Nummern verweisen jeweils auf die Liste derselben Person und Richtung.
// spaetereOptionenBisFrist ist keine Zusage bei Ausfall eines Zuges.
export function heimwegBeleg({ stand, hin, reisen, opt, frist, erfasst, kennung }) {
  return {
    schema: "alle-wege-heimfahrt-v1",
    kennung,
    erfasst: iso(erfasst),
    zeitzone: ZEITZONE,
    bedingungen: {
      abfahrtAb: iso(opt.zeit),
      heimkehrBis: iso(frist),
      mindestensMinuten: opt.aufenthalt ?? null,
      maxUmstiege: opt.umstiege,
      umstiegszugabeMinuten: opt.puffer,
      nurRegional: opt.nurRegional,
    },
    hinweis: "Abrufzeit ist die lokale Empfangszeit der gespeicherten Antwort, bei null unbekannt. Nur gültige Angebote des Ausschnitts. Spätere Optionen können dieselben Züge nutzen. Ersatz bei Ausfall und Pünktlichkeit sind unbekannt.",
    wege: hin.map((h, i) => ({
      person: i + 1,
      hin: {
        empfangen: iso(h.zeit),
        angebote: h.liste.map(fahrt),
        gewaehlt: wahl(h.liste, reisen[i], reisen[i].identisch, frist),
      },
      rueck: {
        abrufe: stand.abrufe[i].map((a) => ({
          ankunftBis: iso(a.bis),
          empfangen: iso(a.zeit),
          angebote: a.nummern,
        })),
        angebote: stand.listen[i].map(fahrt),
      },
    })),
    varianten: stand.varianten.map((v) => ({
      reserveMinuten: v.puffer,
      ankunft: iso(v.ankunft),
      aufbruch: iso(v.ab),
      aufenthaltMinuten: v.zusammen ?? null,
      kleinsteReserveMinuten: v.reserve ?? null,
      heimkehrwahrscheinlichkeit: null,
      ersatzBeiAusfall: "unbekannt",
      rueckwege: v.fahrten.map((f, i) => ({
        person: i + 1,
        ...wahl(stand.listen[i], f, reisen[i].identisch, frist),
      })),
    })),
    beobachtung: null,
  };
}

export function heimwegSichern(beleg) {
  const blob = new Blob([JSON.stringify(beleg, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "heimweg-" + beleg.kennung + ".json";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 30000);
}
