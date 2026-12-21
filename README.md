# Umbau-Taktgeber

Web-App für die Umbauten bei einem Theaterstück, für iPhone und iPad.

## So funktioniert's

1. Szenen in der richtigen Reihenfolge anlegen, jeweils mit ungefährer Dauer.
2. Nach jeder Szene eintragen, was umgebaut wird: Titel und Aufgaben.
   Jede Aufgabe lässt sich einer oder mehreren Personen zuordnen (Namen antippen).
   Das Team legst du in den Einstellungen unter „Team“ an oder direkt bei einer Aufgabe mit „+ Person“.
   Bei jedem Umbau kannst du unter „Los bei …“ einen Auslöser eintragen: ein Stichwort (letzter Satz) oder ein Ereignis wie Licht, Musik, Vorhang oder Abgang. Er steht in der Vorschau, groß im Blinken und in der Umbau-Ansicht – so weißt du unabhängig von der Uhr, wann es wirklich losgeht.
   Wird während einer Szene umgebaut (offene Verwandlung, Requisite aus der Gasse), trägst du das im Szenen-Blatt unter „Umbau während dieser Szene“ ein: ungefährer Zeitpunkt ab Szenenbeginn, Auslöser, Aufgaben. Kurz vorher blinkt es, nach „Erledigt“ geht es mit der Szene weiter – deren Uhr läuft dabei einfach weiter.
   Ganz oben in der Übersicht gibt es „Vor Beginn“: Handgriffe, die vor Stückbeginn zu erledigen sind (Möbel auf Anfangsposition, Requisiten prüfen …). Nach „Ablauf starten“ erscheint diese Liste zuerst; „Stück beginnt“ startet Szene 1 und die Zeit.
   Unter „Ich bin …“ (Einstellungen oder Menü im Ablauf, beim ersten Start wird gefragt) wählt jedes Gerät seine Person: eigene Aufgaben werden hervorgehoben, fremde abgeschwächt, und der Alarm nennt die erste eigene Aufgabe.
3. „Ablauf starten“, wenn die erste Szene beginnt.
4. Eine einstellbare Zeit vor Szenenende blinkt der ganze Bildschirm (Standard: Gelb).
   Antippen – dann steht in Ruhe da, was zu tun ist.
5. Nach dem Umbau „Umbau fertig“ tippen. Die Zeit der nächsten Szene läuft.

Fehltipps lassen sich über „Rückgängig“ zurücknehmen. Über „Menü“ im Ablauf kann man die Zeit
anhalten, eine Szene neu beginnen lassen, zu einer Szene springen oder die dunkle Ansicht einschalten.

## Vor der Vorstellung

- Gerät laden. Während des Ablaufs bleibt das Display von selbst an – die automatische Sperre muss nicht umgestellt werden.
- Helligkeit herunterdrehen und das Gerät so hinlegen, dass das Blinken nicht in den Saal leuchtet.
- Offene Seitenbühne? In den Einstellungen „Dezent blinken“ einschalten: Dann blinkt nur ein farbiger Rahmen. Ab Szenenende blinkt es ohnehin nicht mehr.
- Nach einem Update in den Einstellungen unter „Daten“ auf „App neu laden“ tippen. Die Versionsnummer steht ganz unten in den Einstellungen.

## Technik

- Alles steckt in `index.html`, ohne Build-Schritt. Gespeichert wird im Browser des Geräts (localStorage).
- `sw.js` sorgt dafür, dass die App auch ohne Netz startet. Bei jeder neuen Fassung die Versionsnummer
  in `index.html` (`VERSION`) und in `sw.js` (`SPEICHER`) erhöhen.
- Schrift: Archivo (`schrift/`, SIL Open Font License, siehe `schrift/OFL.txt`).

## Auf iPhone/iPad installieren

1. GitHub Pages: Settings → Pages → „Deploy from a branch“, Branch `main`, Ordner `/ (root)`.
2. Die Seite in Safari öffnen.
3. Teilen → „Zum Home-Bildschirm“.
