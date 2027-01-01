# Demos und Atlas · 01.01.2027

**Ziel (Vorschlag)**

Die Experimente und der Straßenatlas sollen auch bei häufiger Bedienung flüssig bleiben und dieselben Messwerte liefern. Die Prüfungen vergleichen Druckfelder, Konturen sowie aufgezeichnete Ringzustände und Routen mit den jeweiligen Referenzwerten.

## Status

- Der Atlas verwendet den letzten Suchbaum bei passenden Reglerwechseln. Beim Ortswechsel wird neu gesucht.
- Orbit zeichnet nach einer Pause erst bei einer Änderung wieder. Die Diagnoseansicht bleibt aktiv.
- Die Planetensuche vermeidet geometrisch unmögliche Transite. Die Lichtkurve bleibt beim Verschieben des Zeitzeigers erhalten.
- Neun Regressionstests der Seiten und 47 Tests der beiden Demos bestanden.

## Grenzen

Die Aufzeichnung wächst mit der Versuchsdauer. Die Speichermessung umfasst die Aufzeichnung unter Node.js ohne Browseroberfläche.

## Offene Entscheidungen

Keine.

## Nächster Schritt

Bei Änderungen an T-0004 oder T-0005 die statischen Dateien mit der lokalen Demo vergleichen und Bewegung, Pause und Größenwechsel im Browser prüfen. Regressionstests mit Node.js 22 im Projektverzeichnis ausführen.

```sh
node --test .github/tests/*.test.mjs
```

## Letzte Abschlüsse

- T-0005 · Planetensuche und Lichtkurve beschleunigt.
- T-0004 · Orbit im Leerlauf entlastet.
- T-0003 · Straßenatlas mit dem geprüften Quellstand abgeglichen.
- T-0001 · Wellenfeld und Konturen beschleunigt.
- T-0002 · Ringdetails bei der Anzeige berechnet.
<!-- snapshot-ende -->
