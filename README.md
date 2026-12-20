# Umbau-Taktgeber

Web-App für die Umbauten bei einem Theaterstück, für iPhone und iPad.

- Szenen mit ungefährer Dauer anlegen, dazu den Umbau danach: Titel und Aufgaben (eine pro Zeile).
- Im Ablauf läuft ein Countdown. Eine einstellbare Zeit vor Szenenende blinkt der ganze Bildschirm (Standard: Gelb).
- Ein Tipp beendet das Blinken. Dann stehen die Aufgaben groß auf weißem Grund.
- „Umbau erledigt“ startet die nächste Szene, bis zum Ende.

Alles steckt in `index.html`, ohne Build-Schritt. Gespeichert wird im Browser des Geräts (localStorage).

## Auf iPhone/iPad installieren

1. GitHub Pages einschalten: Settings → Pages → „Deploy from a branch“, Branch `main`, Ordner `/ (root)`.
2. Die Seite (`https://<benutzer>.github.io/umbau-taktgeber/`) in Safari öffnen.
3. Teilen → „Zum Home-Bildschirm“.

Während der Vorstellung am besten die automatische Sperre auf „Nie“ stellen.
