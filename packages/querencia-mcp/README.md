# @querencia/mcp — Secret Places of Mexico for AI Agents

Zero-hallucination, curated secret places across Mexico (CDMX, Morelos, Valle de Bravo, Oaxaca, Jalisco/Nayarit, Yucatán & Baja) for **Claude Desktop, Claude Code, Cursor, Antigravity, and Windsurf**.

## Tools Included

| Tool | Free Tier | Querencia Pass (`QUERENCIA_LICENSE_KEY`) |
|---|---|---|
| `search_secret_places` | Search all 22 verified places (full GPS for 12 free spots) | Unlocks exact GPS for all 22+ Secret Drops |
| `get_place_insider_guide` | Full guide for free spots; upgrade prompt for Secret Drops | Full insider notes, crowd-beating hours & permit alerts |
| `build_mexico_route` | Multi-day verified route using free spots | Full secret-drop multi-day routes |
| `create_surprise_reveal_template` | 3-stop preview reveal JSON | 5-stop full secret reveal JSON |
| `check_querencia_pass_status` | Returns checkout link | Confirms active Pass tier |

## Quick Setup (Claude Desktop / Cursor / Antigravity)

Add to your MCP config (`claude_desktop_config.json` or `.cursor/mcp.json`):

```json
{
  "mcpServers": {
    "querencia": {
      "command": "npx",
      "args": ["-y", "@querencia/mcp"],
      "env": {
        "QUERENCIA_LICENSE_KEY": "QRN-PASS-..."
      }
    }
  }
}
```

*(Omit `QUERENCIA_LICENSE_KEY` to run immediately on the Free tier.)*

## Publishing to npm

```bash
cd packages/querencia-mcp
npm test
npm publish --access public
```
