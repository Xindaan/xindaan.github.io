# Demos und Atlas

## Doing

## Next

## Backlog

## Done

### T-0007 RainbowLab pro Reglerwechsel beschleunigen

01.01.2027 · Den symmetrischen Beitrag nur einmal je Spaltenpaar berechnen. Die untere Bildhälfte bleibt auf dem Canvas. Ein Farbprofil bleibt bis zur nächsten spektralen Änderung gültig. Alle 36 Bildvergleiche und Höhenangaben stimmen mit der alten Fassung überein. Zwei neue Tests prüfen Randpixel, asymmetrischen Hintergrund und Profilwechsel.

### T-0006 Kugelbahn in Ruhe anhalten

01.01.2027 · Der Bildtakt folgt der Freigabe der Kugel und hält bei Pause, Rücksetzen und Spielende an. Keine Änderungen am DOM in 60 Pausentakten statt 408. Alle 14 verglichenen Zustände und Spuren blieben gleich. 19 Physiktests bestanden. Der öffentliche Build lässt die Originalskizze weiterhin lokal.

### T-0004 Orbit bei Stillstand entlasten

01.01.2027 · Tastatur, Regler, Ebenen und Größenänderungen fordern eine neue Zeichnung an. Ohne Eingabe vor dem Start und nach Pause entfielen alle 45 Zeichnungen in 45 Browserzyklen. Bei Wiedergabe blieben 45 erhalten. Der Diagnosemodus läuft weiter.

### T-0005 Planetensuche und Lichtkurve beschleunigen

01.01.2027 · Ein gemeinsamer Rechenpuffer pro Suche und ein geometrisch begrenztes Transitfenster sparen Arbeit. Die vollständigen Ergebnisse von acht Suchfällen einschließlich unregelmäßiger Messungen, schwacher Signale und Randfälle blieben gleich. Am Zeitzeiger wird nur der überdeckte Streifen gesichert. Gegenprobe mit 64 Canvas-Bildern über beide Demos in zwei Größen. 36 Tests des Planetenjägers und elf von Orbit bestanden, dazu neun im Seitenprojekt.

### T-0003 Regler im Straßenatlas beschleunigen

01.01.2027 · Vier Dateien von Alle Wege übernommen. Der Worker verwendet den letzten Suchbaum bei gleichem Netz und unveränderten Suchparametern bis zu zehn Sekunden nach der letzten Nutzung. Die statischen Dateien sind identisch zum geprüften Quellstand. 78 Tests im öffentlichen Ableger bestanden.

### T-0001 Druckfeld beim Verschieben des Hörpunkts erhalten

01.01.2027 · Das Wellenatelier berechnet das Feld bei Änderungen an Frequenz oder Quellen neu. Die Konturzeichnung überspringt Zellen ohne Schnitt. Der Vergleich über 80 Bilder ergab dieselben Rasterwerte und 328.666 identische Linien. Vier Tests sichern Feldwechsel und Konturen ab.

### T-0002 Aufzeichnung der Magnetbremse verkleinern

01.01.2027 · Die Aufzeichnung behält Zustand und Energien jedes Messpunkts. Die Ringanzeige berechnet die Details beim Anzeigen. Für 30 Sekunden ohne Schwerkraft sank der zusätzlich belegte Speicher unter Node.js 22 von 41,18 auf 5,60 MiB. Drei Tests prüfen den Vergleich mit der direkten Beobachtung, unabhängige Zustände und das Fortsetzen nach dem Zurückspulen.
