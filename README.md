# Fish Tycoon – Angel Tycoon 🎣

Ein Angel-Incremental-Spiel für Windows (Electron). Du startest mit einer einfachen Angel am Waldteich, heuerst Fischer an, rüstest sie aus und arbeitest dich durch 5 Gebiete bis zum Vulkansee – mit Online-Features, Weltbossen und Prestige.

![Vulkansee](docs/vulkansee.png)

## Features
- **225 Fischarten** in 5 Gebieten (Waldteich, Bergsee, Korallenlagune, Mondsee, Vulkansee), 14 Raritäten bis „Jenseits“, Golden- & Regenbogen-Varianten
- **30 Fischer** mit je 6 Ausrüstungsteilen, Stufen und Verzauberungen (20 Raritäten, Auren)
- **22 Upgrades** in 3 Kategorien, Tränke, Würfel, Materialien
- **Index, 130+ Erfolge, 59 animierte Titel**, tägliche & wöchentliche Aufgaben
- **Prestige** mit dauerhaften Boni
- **Online (Firebase):** Ranglisten (gesamt & wöchentlich), Spielersuche, Welten besuchen, Freunde, Welt-Feed
- **Gemeinschaft:** Wochen-Events mit 5 Zielen, Angelvereine, zeitversetzte Angel-Duelle, unbegrenzter Handel, Köder/Likes/Gästebuch bei Besuchen
- **Weltboss** alle 30 Minuten (Mega-Boss um 13, 19 und 21 Uhr) mit eigener Währung **Abgrundkristalle** und Kristall-Shop

| Weltboss | Handel |
|---|---|
| ![Weltboss](docs/weltboss.png) | ![Handel](docs/handel.png) |

## Starten (Entwicklung)
    npm install
    npm start

## .exe bauen (unter Windows)
    npm run dist        -> dist/AngelTycoon.exe (portable, ohne Installation)
    npm run dist:setup  -> Installer

## Wo ist was?
- game/js/data.js    – ALLE Zahlen fürs Balancing: Fische, Raritäten, Gebiete, Fischer, Angeln, Upgrades, Erfolge
- game/js/core.js    – Spiellogik (Würfeln, Inventar, Käufe, Offline-Fortschritt)
- game/js/render.js  – Grafik (Teich, Figuren, Deko, Fische)
- game/js/game.js    – Hauptschleife, Eingabe, Effekte, Sound, Spezial-Animation
- game/js/ui.js      – Menüs (Fischer, Upgrades, Inventar, Index, Erfolge, Gebiete, Einstellungen)
- game/js/online.js  – Platzhalter für Firebase-Ranglisten

Steuerung: Klick auf Teich / Leertaste = angeln, F11 = Vollbild, Esc = Menü zu, F12 = Konsole
Spielstand: automatisch alle 10 s (localStorage im App-Datenordner)

## Online (Spielersuche, Rangliste, Welten besuchen)
1. https://console.firebase.google.com -> Projekt erstellen (oder das vom Coin Clicker nehmen)
2. Realtime Database -> Datenbank erstellen -> Standort Europa
3. Regeln einfügen und veröffentlichen:
   {
     "rules": {
       "players":   { ".read": true, "$id": { ".write": true },
                      ".indexOn": ["nameLower", "coinsEarned", "totalCaught"] },
       "at_events": { ".read": true, "$week": { "$id": { ".write": true } } },
       "at_season": { ".read": true, "$week": { "$id": { ".write": true } } },
       "at_feed":   { ".read": true, "$key":  { ".write": true } },
       "at_visits": { ".read": true, "$owner": { "$k": { ".write": true } } },
       "at_inbox":  { ".read": true, "$pid": { "$k": { ".write": true } } },
       "at_trades": { ".read": true, "$id": { ".write": "!data.exists() || !newData.exists()", "res": { ".write": "!data.exists()" }, "fin": { ".write": "!data.exists()" } } },
       "at_duels":  { ".read": true, "$id": { ".write": "!data.exists() || !newData.exists()", "b": { ".write": "!data.exists()" }, "fin": { ".write": "!data.exists()" } } },
       "at_crews":  { ".read": true, "$cid": { ".write": true } },
       "at_crewweek": { ".read": true, "$week": { "$cid": { "$pid": { ".write": true } } } },
       "at_boss":   { ".read": true, "$b": { ".write": true } },
       "at_meta":   { "epoch": { ".read": true }, ".write": "newData.child('pw').val() === 'DEIN-ADMIN-PASSWORT'" }
     }
   }
   (Wenn das Projekt auch vom Coin Clicker benutzt wird: dessen Regeln drin lassen und nur ergänzen.)
   at_events = Wochen-Events, at_season = Wochen-Rangliste, at_feed = Welt-Feed, at_visits = Besuche,
   at_inbox = Posteingang, at_trades = Handel, at_duels = Duelle, at_crews/at_crewweek = Angelvereine, at_boss = Weltboss, at_meta = globaler Reset (Admin-Passwort steht NUR in den Regeln, nie im Code)
4. Datenbank-URL kopieren und entweder
   - im Spiel unter Profil -> Spieler suchen eintragen, oder
   - in game/js/online.js bei ONLINE_DEFAULT_URL eintragen und neu bauen (dann müssen Freunde nichts eintragen)
Hinweis: Diese Regeln sind offen (jeder mit der URL kann schreiben) – für ein Spiel unter Freunden ok.
