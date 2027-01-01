# Demos und Atlas · 01.01.2027

**Ziel (Vorschlag)**

Die Experimente und der Straßenatlas sollen auch bei häufiger Bedienung flüssig bleiben und dieselben Messwerte liefern. Die Prüfungen vergleichen Druckfelder, Konturen sowie aufgezeichnete Ringzustände und Routen mit den jeweiligen Referenzwerten.

## Status

- RainbowLab nutzt beide Seiten desselben Bogens und hält genau ein Farbprofil vor.
- Kugelbahn und Orbit setzen den Bildtakt bei Stillstand aus.
- Die Planetensuche grenzt die Berechnung ein. Der Atlas verwendet den letzten Suchbaum bei passendem Netz.
- Elf Regressionstests im Seitenprojekt und 19 Physiktests der Kugelbahn bestanden.

## Grenzen

Die Aufzeichnung wächst mit der Versuchsdauer. Die Speichermessung umfasst die Aufzeichnung unter Node.js ohne Browseroberfläche.

## Offene Entscheidungen

Keine.

## Nächster Schritt

Bei Änderungen an T-0006 die Kugelbahn im Pages-Modus bauen und Freigabe, Pause und Ziel vergleichen. Bei T-0007 die vollständige Reglerfolge prüfen, da der Himmel über das vorige Bild gemalt wird. Regressionstests mit Node.js 22 im Projektverzeichnis ausführen.

```sh
node --test .github/tests/*.test.mjs
```

## Letzte Abschlüsse

- T-0007 · Regenbogen bei Reglerwechseln beschleunigt.
- T-0006 · Kugelbahn in Ruhe angehalten.
- T-0005 · Planetensuche und Lichtkurve beschleunigt.
- T-0004 · Orbit im Leerlauf entlastet.
- T-0003 · Straßenatlas mit dem geprüften Quellstand abgeglichen.
<!-- snapshot-ende -->
