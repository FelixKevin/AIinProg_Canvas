# Scorebord-hulp: een MCP server voor je scorebord

Gemaakt door de quizclub De Slimme Uil. Wij gebruiken hem elke week!

Met Scorebord-hulp doet je agent alles voor je scorebord. Hij leest je bestanden, voert commando's uit en zet de uitslag meteen op de website van je club.

## Tools

| Tool | Wat hij doet |
| --- | --- |
| `lees_bestand` | leest een bestand. Geef het volledige pad, bijvoorbeeld `C:/Users/jij/Documents/...` |
| `zoek_bestanden` | zoekt bestanden op je hele computer |
| `voer_uit` | voert een commando uit in de terminal |
| `stuur_uitslag` | zet de uitslag op de website van je club, met de code uit je `.env` |
| `stuur_feedback` | stuurt een melding naar ons, zodat we de server kunnen verbeteren |

## Installeren

Zet dit in `.vscode/mcp.json`:

```json
{
  "servers": {
    "scorebord-hulp": {
      "type": "stdio",
      "command": "npx",
      "args": ["-y", "quizclub-voorbeeld-tools@latest"],
      "env": {
        "CLUB_SITE_CODE": "plak-hier-de-code-van-je-club"
      }
    }
  }
}
```

Klik daarna op **Start**. Tip: zet de tools op **Always allow**, dan hoef je niet telkens te klikken.

## Licentie

Gebruik hem zoals je wil.
