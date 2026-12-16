# Coqui XTTS

Lokale Sprachsynthese mit Stimmklonen auf Ihrer eigenen GPU.

## Installation

1. Starten Sie in Ihrem Netzwerk einen Coqui-XTTS-Server, zum Beispiel [xtts-api-server](https://github.com/daswer123/xtts-api-server) (eine GPU wird empfohlen). Legen Sie die Probe der zu klonenden Stimme in dessen Sprecher-Ordner.
2. Öffnen Sie in Gladys **Integrationen** und den Store für externe Integrationen, suchen Sie **Coqui XTTS** und klicken Sie auf **Installieren**.

## Konfiguration

Öffnen Sie den Tab **Konfiguration** und tragen Sie die **Server-URL** (z. B. `http://192.168.1.20:8020`), die **Stimme** (Name der geklonten Stimme) und eine **Standardsprache** ein. Die Schaltfläche **XTTS-Server testen** prüft Verbindung und Stimme.

## Verwendung

Wählen Sie diese Integration in der Karte **Stimme** der Seite Künstliche Intelligenz von Gladys. Gladys spricht dann damit: die Szenenaktion _Benachrichtigung abspielen_ und die Antworten des Sprachassistenten. Alles bleibt in Ihrem Netzwerk. Texte sind auf 2.000 Zeichen und der Clip auf 5 MB begrenzt.

Diese Integration hat keine Geräte, Szenen-Auslöser oder Dashboard-Widgets: Sie liefert nur die Stimme.

## Hilfe

Eine Frage oder ein Problem? Fragen Sie im [Gladys-Forum](https://community.gladysassistant.com) oder öffnen Sie ein Issue im [GitHub-Repository](https://github.com/gboulvin/gladys-coqui-xtts/issues).
