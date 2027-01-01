# Demos und Atlas · 01.01.2027

**Ziel (Vorschlag)**

Die Experimente und der Straßenatlas sollen auch bei häufiger Bedienung flüssig bleiben und dieselben Messwerte liefern. Die Prüfungen vergleichen Druckfelder, Konturen sowie aufgezeichnete Ringzustände und Routen mit den jeweiligen Referenzwerten.

## Status

- Der Atlas verwendet den letzten Suchbaum bei passenden Reglerwechseln. Beim Ortswechsel wird neu gesucht.
- Wellenatelier und Magnetbremse laufen weiterhin als statische Seiten unter ihren bisherigen Unterpfaden.
- Sieben Regressionstests bestehen. Die Browserprüfung deckt Hörpunkt, Ton, Ringauswahl, Zurückspulen und Fortsetzen ab.

## Grenzen

Die Aufzeichnung wächst mit der Versuchsdauer. Die Speichermessung umfasst die Aufzeichnung unter Node.js ohne Browseroberfläche.

## Offene Entscheidungen

Keine.

## Nächster Schritt

Bei T-0003 den Ordner alle-wege mit dist im Quellprojekt vergleichen. Bei Änderungen an T-0001 oder T-0002 mit aktuellem Node.js 22 im Projektverzeichnis prüfen.

```sh
node --test .github/tests/*.test.mjs
```

## Letzte Abschlüsse

- T-0003 · Straßenatlas mit dem geprüften Quellstand abgeglichen.
- T-0001 · Wellenfeld und Konturen beschleunigt.
- T-0002 · Ringdetails bei der Anzeige berechnet.
<!-- snapshot-ende -->
