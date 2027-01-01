# Physikdemos · 01.01.2027

**Ziel (Vorschlag)**

Beide Experimente sollen auch bei häufiger Bedienung flüssig bleiben und dieselben Messwerte liefern. Die Prüfungen vergleichen Druckfelder, Konturen und aufgezeichnete Ringzustände mit den jeweiligen Referenzwerten.

## Status

- Wellenatelier und Magnetbremse laufen weiterhin als statische Seiten unter ihren bisherigen Unterpfaden.
- Sieben Regressionstests bestehen. Die Browserprüfung deckt Hörpunkt, Ton, Ringauswahl, Zurückspulen und Fortsetzen ab.

## Grenzen

Die Aufzeichnung wächst mit der Versuchsdauer. Die Speichermessung umfasst die Aufzeichnung unter Node.js ohne Browseroberfläche.

## Offene Entscheidungen

Keine.

## Nächster Schritt

Bei Änderungen an T-0001 oder T-0002 mit aktuellem Node.js 22 im Projektverzeichnis prüfen.

```sh
node --test .github/tests/*.test.mjs
```

## Letzte Abschlüsse

- T-0001 · Wellenfeld und Konturen beschleunigt.
- T-0002 · Ringdetails bei der Anzeige berechnet.
<!-- snapshot-ende -->
